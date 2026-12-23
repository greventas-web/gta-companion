import type { LeafletMouseEvent, Map as LeafletMap } from "leaflet";
import * as L from "leaflet";

/**
 * One canvas for every pin on the map (hand-placed pins, bulk layers and
 * gtadb landmarks).
 *
 * Why a canvas: thousands of DOM markers and per-event React work made zooming
 * stutter, and a plain canvas that only repainted after the zoom ended left
 * the pins behind while the tiles animated. This layer follows the same
 * approach as Leaflet's own canvas renderer:
 *
 *  - the canvas lives in a map pane, so panning moves it with the tiles on
 *    the compositor, with no script running per frame;
 *  - it carries Leaflet's zoom-animation class and gets the same CSS
 *    transform the tiles get on `zoomanim`, so the pins scale and move in
 *    step with the map during the animation, and on `zoom` for pinch zoom;
 *  - it repaints once on `moveend` (after a pan or zoom settles), for the
 *    pins in view plus an overscan margin, and clusters crowded pins by
 *    screen cell so zoomed-out views stay readable and cheap.
 */

export type PinGroup = "landmark" | "layer" | "core";

export type CanvasPin = {
  id: string;
  group: PinGroup;
  x: number;
  y: number;
  /** Sprite key. Pins with the same key and done flag share one bitmap. */
  sprite: string;
  done: boolean;
  title: string;
  /** Draw the title beside the pin. Used for the opening Key Points. */
  label?: boolean;
  /** When false, the pin stays drawn even if neighbours cluster. */
  cluster?: boolean;
};

export type PinSprite = { canvas: HTMLCanvasElement | HTMLImageElement; size: number } | null;

export type PinCanvasHandlers = {
  /** Bitmap for a pin. Return null while it is still loading. */
  spriteFor: (key: string, done: boolean) => PinSprite;
  allowPick: () => boolean;
  onPin: (id: string, group: PinGroup) => void;
  onCluster: (x: number, y: number) => void;
};

type Screen = { x: number; y: number; r: number; id: string; title: string; group: PinGroup };
type ClusterHit = { x: number; y: number; r: number; gx: number; gy: number };

/** Overscan around the viewport, as a fraction of its size, on each side. */
const PADDING = 0.4;
/** Screen cell for grouping crowded pins. */
const CLUSTER_CELL_PX = 52;
/** Pins stop grouping once the map is at least this zoomed in. */
const CLUSTER_UNTIL_ZOOM = 3.6;

const CLUSTER_COLOR: Record<PinGroup, string> = {
  landmark: "#7c3aed",
  layer: "#c026d3",
  core: "#db2777",
};

type Bucket = { sx: number; sy: number; n: number; first: number };

export function mountPinCanvas(map: LeafletMap, handlers: PinCanvasHandlers) {
  const pane = map.createPane("pinCanvas");
  pane.style.zIndex = "420";
  pane.style.pointerEvents = "none";
  const canvas = document.createElement("canvas");
  canvas.className = "pin-canvas leaflet-zoom-animated";
  canvas.style.position = "absolute";
  canvas.style.left = "0";
  canvas.style.top = "0";
  canvas.style.pointerEvents = "none";
  pane.appendChild(canvas);

  const tip = document.createElement("div");
  tip.className = "companion-pin-tip landmark-pin-tip";
  tip.style.display = "none";
  tip.style.position = "absolute";
  tip.style.zIndex = "700";
  tip.style.pointerEvents = "none";
  map.getContainer().appendChild(tip);

  let pins: CanvasPin[] = [];
  let xs = new Float64Array(0);
  let ys = new Float64Array(0);
  let screen: Screen[] = [];
  let clusterHits: ClusterHit[] = [];
  let frame = 0;
  let hoverFrame = 0;
  let lastMouse: { x: number; y: number } | null = null;

  // State of the last paint, used to place the zoom transform.
  let paintZoom = 0;
  let paintCenter: L.LatLng | null = null;
  let originX = 0; // layer point of the canvas top-left
  let originY = 0;

  const mapInternals = map as unknown as {
    _getNewPixelOrigin(center: L.LatLng, zoom: number): L.Point;
  };

  function updateTransform(center: L.LatLng, zoom: number) {
    if (!paintCenter) return;
    const scale = map.getZoomScale(zoom, paintZoom);
    const size = map.getSize();
    const viewHalf = size.multiplyBy(0.5 + PADDING);
    const currentCenterPoint = map.project(paintCenter, zoom);
    const topLeftOffset = viewHalf
      .multiplyBy(-scale)
      .add(currentCenterPoint)
      .subtract(mapInternals._getNewPixelOrigin(center, zoom));
    L.DomUtil.setTransform(canvas, topLeftOffset, scale);
  }

  function onAnimZoom(event: L.ZoomAnimEvent) {
    updateTransform(event.center, event.zoom);
  }

  function onZoom() {
    updateTransform(map.getCenter(), map.getZoom());
  }

  function paint() {
    frame = 0;
    const size = map.getSize();
    if (size.x < 2 || size.y < 2) return;
    // The map has no view until the page frames it. Try again on the next move.
    try {
      map.getCenter();
    } catch {
      return;
    }
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const min = map.containerPointToLayerPoint(size.multiplyBy(-PADDING)).round();
    const w = Math.round(size.x * (1 + PADDING * 2));
    const h = Math.round(size.y * (1 + PADDING * 2));
    const pw = Math.round(w * ratio);
    const ph = Math.round(h * ratio);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    }
    L.DomUtil.setPosition(canvas, min);
    originX = min.x;
    originY = min.y;
    paintZoom = map.getZoom();
    paintCenter = map.getCenter();

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // canvas px = k * x + ox ; canvas py = -k * y + oy
    const k = Math.pow(2, paintZoom) / 32;
    const pixelOrigin = map.getPixelOrigin();
    const ox = 512 * Math.pow(2, paintZoom) - pixelOrigin.x - min.x;
    const oy = 512 * Math.pow(2, paintZoom) - pixelOrigin.y - min.y;
    const margin = 30;
    const xMin = (-margin - ox) / k;
    const xMax = (w + margin - ox) / k;
    const yMax = (oy + margin) / k;
    const yMin = (oy - h - margin) / k;

    const clustering = paintZoom < CLUSTER_UNTIL_ZOOM;
    const cell = CLUSTER_CELL_PX;

    const buckets: Map<number, Bucket>[] = [new Map(), new Map(), new Map()]; // landmark, layer, core
    const single: number[][] = [[], [], []]; // draw order lists: landmark, layer, core
    const stride = 100000;
    const groupIndex = (group: PinGroup) => (group === "landmark" ? 0 : group === "layer" ? 1 : 2);

    for (let i = 0; i < pins.length; i += 1) {
      const x = xs[i];
      const y = ys[i];
      if (x < xMin || x > xMax || y < yMin || y > yMax) continue;
      const pin = pins[i];
      const group = pin.group;
      const px = k * x + ox;
      const py = -k * y + oy;
      const index = groupIndex(group);
      if (!clustering || pin.cluster === false) {
        single[index].push(i);
        continue;
      }
      const key = Math.floor(px / cell) * stride + Math.floor(py / cell);
      const map2 = buckets[index];
      const bucket = map2.get(key);
      if (bucket) {
        bucket.sx += px;
        bucket.sy += py;
        bucket.n += 1;
      } else {
        map2.set(key, { sx: px, sy: py, n: 1, first: i });
      }
    }

    const nextScreen: Screen[] = [];
    const nextClusters: ClusterHit[] = [];
    const bubbles: { cx: number; cy: number; n: number; group: PinGroup }[] = [];

    // A bucket with a single pin is drawn as that pin; larger ones become a bubble.
    for (let index = 0; index < buckets.length; index += 1) {
      const group = index === 0 ? "landmark" : index === 1 ? "layer" : "core";
      for (const bucket of buckets[index].values()) {
        if (bucket.n === 1) single[index].push(bucket.first);
        else bubbles.push({ cx: bucket.sx / bucket.n, cy: bucket.sy / bucket.n, n: bucket.n, group });
      }
    }

    const labelBoxes: { x: number; y: number; w: number; h: number }[] = [];
    const overlaps = (box: { x: number; y: number; w: number; h: number }) =>
      labelBoxes.some(
        (other) =>
          box.x < other.x + other.w &&
          box.x + box.w > other.x &&
          box.y < other.y + other.h &&
          box.y + box.h > other.y
      );

    for (const order of single) {
      for (const i of order) {
        const pin = pins[i];
        const sprite = handlers.spriteFor(pin.sprite, pin.done);
        const px = k * xs[i] + ox;
        const py = -k * ys[i] + oy;
        if (sprite) {
          const half = sprite.size / 2;
          ctx.drawImage(sprite.canvas, px - half, py - half, sprite.size, sprite.size);
        }
        nextScreen.push({
          x: px + originX,
          y: py + originY,
          r: (sprite?.size ?? 22) / 2 + 2,
          id: pin.id,
          title: pin.title,
          group: pin.group,
        });
        if (pin.label) {
          const text = pin.title.length > 22 ? `${pin.title.slice(0, 20)}…` : pin.title;
          ctx.font = "700 11px ui-sans-serif, system-ui, sans-serif";
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          const tw = ctx.measureText(text).width;
          const pillW = tw + 12;
          const pillH = 18;
          const gap = (sprite?.size ?? 22) / 2 + 6;
          const candidates = [
            { x: px + gap, y: py - pillH / 2 },
            { x: px - gap - pillW, y: py - pillH / 2 },
            { x: px - pillW / 2, y: py - gap - pillH },
            { x: px - pillW / 2, y: py + gap },
          ];
          const visPadX = (w * PADDING) / (1 + PADDING * 2);
          const visPadY = (h * PADDING) / (1 + PADDING * 2);
          const visRight = w - visPadX;
          const visBottom = h - visPadY;
          const placed = candidates.find((candidate) => {
            const box = { ...candidate, w: pillW, h: pillH };
            if (box.x < visPadX + 4 || box.y < visPadY + 4 || box.x + box.w > visRight - 4 || box.y + box.h > visBottom - 4) {
              return false;
            }
            return !overlaps(box);
          });
          if (placed) {
            labelBoxes.push({ x: placed.x, y: placed.y, w: pillW, h: pillH });
            const lx = placed.x;
            const ly = placed.y + pillH / 2;
            ctx.fillStyle = "rgba(12, 7, 20, 0.88)";
            ctx.beginPath();
            const radius = 9;
            ctx.moveTo(lx + radius, ly - pillH / 2);
            ctx.arcTo(lx + pillW, ly - pillH / 2, lx + pillW, ly + pillH / 2, radius);
            ctx.arcTo(lx + pillW, ly + pillH / 2, lx, ly + pillH / 2, radius);
            ctx.arcTo(lx, ly + pillH / 2, lx, ly - pillH / 2, radius);
            ctx.arcTo(lx, ly - pillH / 2, lx + pillW, ly - pillH / 2, radius);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = "rgba(244, 114, 182, 0.55)";
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.fillStyle = "#ffffff";
            ctx.fillText(text, lx + 6, ly + 0.5);
          }
        }
      }
    }

    ctx.font = "700 12px ui-sans-serif, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    for (const bubble of bubbles) {
      const radius = Math.min(22, 11 + Math.log2(bubble.n) * 1.8);
      ctx.beginPath();
      ctx.arc(bubble.cx, bubble.cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = CLUSTER_COLOR[bubble.group];
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.fillText(bubble.n > 99 ? "99+" : String(bubble.n), bubble.cx, bubble.cy + 0.5);
      nextClusters.push({
        x: bubble.cx + originX,
        y: bubble.cy + originY,
        r: radius + 2,
        gx: (bubble.cx - ox) / k,
        gy: (oy - bubble.cy) / k,
      });
    }

    screen = nextScreen;
    clusterHits = nextClusters;
    if (lastMouse) updateHover(lastMouse.x, lastMouse.y);
  }

  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(paint);
  }

  function hitCluster(x: number, y: number) {
    for (let i = clusterHits.length - 1; i >= 0; i -= 1) {
      const c = clusterHits[i];
      if (Math.hypot(c.x - x, c.y - y) <= c.r) return c;
    }
    return null;
  }

  function hitPin(x: number, y: number) {
    for (let i = screen.length - 1; i >= 0; i -= 1) {
      const p = screen[i];
      if (Math.abs(p.x - x) <= p.r && Math.abs(p.y - y) <= p.r && Math.hypot(p.x - x, p.y - y) <= p.r) return p;
    }
    return null;
  }

  function onClick(event: LeafletMouseEvent) {
    if (!handlers.allowPick()) return;
    const point = map.latLngToLayerPoint(event.latlng);
    const cluster = hitCluster(point.x, point.y);
    if (cluster) {
      L.DomEvent.stopPropagation(event.originalEvent);
      handlers.onCluster(cluster.gx, cluster.gy);
      return;
    }
    const pin = hitPin(point.x, point.y);
    if (!pin) return;
    L.DomEvent.stopPropagation(event.originalEvent);
    tip.style.display = "none";
    handlers.onPin(pin.id, pin.group);
  }

  function updateHover(containerX: number, containerY: number) {
    const lp = map.containerPointToLayerPoint([containerX, containerY]);
    const pin = hitPin(lp.x, lp.y);
    if (!pin) {
      tip.style.display = "none";
      return;
    }
    tip.textContent = pin.title;
    tip.style.display = "block";
    tip.style.left = `${containerX}px`;
    tip.style.top = `${containerY - pin.r - 6}px`;
    tip.style.transform = "translate(-50%, -100%)";
  }

  function onMove(event: LeafletMouseEvent) {
    lastMouse = { x: event.containerPoint.x, y: event.containerPoint.y };
    if (hoverFrame) return;
    hoverFrame = requestAnimationFrame(() => {
      hoverFrame = 0;
      if (lastMouse) updateHover(lastMouse.x, lastMouse.y);
    });
  }

  function onMouseOut() {
    lastMouse = null;
    tip.style.display = "none";
  }

  function hideTip() {
    tip.style.display = "none";
  }

  map.on("moveend", schedule);
  map.on("resize", schedule);
  map.on("zoomanim", onAnimZoom as L.LeafletEventHandlerFn);
  map.on("zoom", onZoom);
  map.on("movestart zoomstart", hideTip);
  map.on("click", onClick);
  map.on("mousemove", onMove);
  map.on("mouseout", onMouseOut);

  return {
    set(next: CanvasPin[]) {
      pins = next;
      xs = new Float64Array(next.length);
      ys = new Float64Array(next.length);
      for (let i = 0; i < next.length; i += 1) {
        xs[i] = next[i].x;
        ys[i] = next[i].y;
      }
      schedule();
    },
    repaint: schedule,
    destroy() {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(hoverFrame);
      map.off("moveend", schedule);
      map.off("resize", schedule);
      map.off("zoomanim", onAnimZoom as L.LeafletEventHandlerFn);
      map.off("zoom", onZoom);
      map.off("movestart zoomstart", hideTip);
      map.off("click", onClick);
      map.off("mousemove", onMove);
      map.off("mouseout", onMouseOut);
      canvas.remove();
      tip.remove();
    },
  };
}
