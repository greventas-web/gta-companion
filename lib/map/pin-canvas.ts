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
 *    pins in view plus an overscan margin;
 *  - pins stay as category icons unless they overlap on screen. Overlapping
 *    pins of the same icon collapse into that icon plus a tiny count pill.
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
  /** When false, the pin stays drawn even if neighbours overlap. */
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
/** Cluster only when badges heavily overlap, as a fraction of drawn pin size. */
const OVERLAP_RATIO = 0.45;
/**
 * Opening island views stay unclustered so category icons are visible.
 * Clustering only starts if the view is zoomed out past that opening frame.
 */
const CLUSTER_UNTIL_ZOOM = 0.2;

function pinDrawScale(zoom: number) {
  if (zoom >= 3) return 1;
  if (zoom <= 0.8) return 0.7;
  return 0.7 + ((zoom - 0.8) / 2.2) * 0.3;
}

type Bucket = {
  sx: number;
  sy: number;
  n: number;
  first: number;
  sprite: string;
  done: boolean;
};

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
  let selectedId: string | null = null;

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

  function drawCountPill(ctx: CanvasRenderingContext2D, cx: number, cy: number, n: number, size: number) {
    const label = n > 99 ? "99+" : String(n);
    ctx.font = "700 9px ui-sans-serif, system-ui, sans-serif";
    const tw = ctx.measureText(label).width;
    const pillW = Math.max(14, tw + 7);
    const pillH = 13;
    const px = cx + size / 2 - 5;
    const py = cy - size / 2 + 5;
    ctx.beginPath();
    const radius = 6.5;
    ctx.moveTo(px - pillW / 2 + radius, py - pillH / 2);
    ctx.arcTo(px + pillW / 2, py - pillH / 2, px + pillW / 2, py + pillH / 2, radius);
    ctx.arcTo(px + pillW / 2, py + pillH / 2, px - pillW / 2, py + pillH / 2, radius);
    ctx.arcTo(px - pillW / 2, py + pillH / 2, px - pillW / 2, py - pillH / 2, radius);
    ctx.arcTo(px - pillW / 2, py - pillH / 2, px + pillW / 2, py - pillH / 2, radius);
    ctx.closePath();
    ctx.fillStyle = "#0b0712";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, px, py + 0.4);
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
    const margin = 36;
    const xMin = (-margin - ox) / k;
    const xMax = (w + margin - ox) / k;
    const yMax = (oy + margin) / k;
    const yMin = (oy - h - margin) / k;

    const clustering = paintZoom < CLUSTER_UNTIL_ZOOM;
    const drawScale = pinDrawScale(paintZoom);
    const overlapPx = Math.max(14, 32 * drawScale * OVERLAP_RATIO);
    const groups = new Map<string, { i: number; px: number; py: number }[]>();
    const singles: number[] = [];

    for (let i = 0; i < pins.length; i += 1) {
      const x = xs[i];
      const y = ys[i];
      if (x < xMin || x > xMax || y < yMin || y > yMax) continue;
      const pin = pins[i];
      const px = k * x + ox;
      const py = -k * y + oy;
      if (!clustering || pin.cluster === false) {
        singles.push(i);
        continue;
      }
      const key = `${pin.sprite}:${pin.done ? 1 : 0}`;
      const list = groups.get(key);
      if (list) list.push({ i, px, py });
      else groups.set(key, [{ i, px, py }]);
    }

    const nextScreen: Screen[] = [];
    const nextClusters: ClusterHit[] = [];
    const clusters: Bucket[] = [];

    for (const items of groups.values()) {
      const used = new Uint8Array(items.length);
      for (let a = 0; a < items.length; a += 1) {
        if (used[a]) continue;
        used[a] = 1;
        let sx = items[a].px;
        let sy = items[a].py;
        let n = 1;
        for (let b = a + 1; b < items.length; b += 1) {
          if (used[b]) continue;
          if (Math.hypot(items[b].px - items[a].px, items[b].py - items[a].py) > overlapPx) continue;
          used[b] = 1;
          sx += items[b].px;
          sy += items[b].py;
          n += 1;
        }
        if (n === 1) singles.push(items[a].i);
        else {
          const pin = pins[items[a].i];
          clusters.push({ sx, sy, n, first: items[a].i, sprite: pin.sprite, done: pin.done });
        }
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

    const drawOrder = singles.slice().sort((a, b) => {
      const pinA = pins[a];
      const pinB = pins[b];
      const rank = (pin: CanvasPin) => (pin.group === "landmark" ? 0 : pin.group === "layer" ? 1 : 2);
      return rank(pinA) - rank(pinB);
    });

    for (const i of drawOrder) {
      const pin = pins[i];
      const sprite = handlers.spriteFor(pin.sprite, pin.done);
      const px = k * xs[i] + ox;
      const py = -k * ys[i] + oy;
      const selected = pin.id === selectedId;
      if (sprite) {
        const drawSize = (selected ? sprite.size + 4 : sprite.size) * drawScale;
        const half = drawSize / 2;
        if (selected) {
          ctx.beginPath();
          ctx.arc(px, py, half + 3, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255,255,255,0.95)";
          ctx.lineWidth = 2.4;
          ctx.stroke();
        }
        ctx.drawImage(sprite.canvas, px - half, py - half, drawSize, drawSize);
      }
      nextScreen.push({
        x: px + originX,
        y: py + originY,
        r: Math.max(18, ((sprite?.size ?? 32) * drawScale) / 2 + 4),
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
        const gap = ((sprite?.size ?? 32) * drawScale) / 2 + 6;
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

    for (const cluster of clusters) {
      const cx = cluster.sx / cluster.n;
      const cy = cluster.sy / cluster.n;
      const sprite = handlers.spriteFor(cluster.sprite, cluster.done);
      const drawSize = (sprite?.size ?? 32) * drawScale;
      if (sprite) {
        ctx.drawImage(sprite.canvas, cx - drawSize / 2, cy - drawSize / 2, drawSize, drawSize);
      } else {
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fillStyle = "#0b0712";
        ctx.fill();
        ctx.strokeStyle = "#f472b6";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      drawCountPill(ctx, cx, cy, cluster.n, drawSize);
      nextClusters.push({
        x: cx + originX,
        y: cy + originY,
        r: drawSize / 2 + 6,
        gx: (cx - ox) / k,
        gy: (oy - cy) / k,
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
    setSelected(id: string | null) {
      selectedId = id;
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
