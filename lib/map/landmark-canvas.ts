import type { LeafletMouseEvent, Map as LeafletMap } from "leaflet";
import * as L from "leaflet";
import {
  LANDMARK_MARKER_PX,
  landmarkIconSvg,
  type LandmarkIconId,
} from "@/components/map/community/landmark-icons";

export type LandmarkSprite = {
  id: string;
  x: number;
  y: number;
  icon: LandmarkIconId;
  done: boolean;
  title: string;
};

export type LandmarkClusterSprite = {
  x: number;
  y: number;
  count: number;
};

type ScreenPin = { id: string; x: number; y: number; title: string };
type ScreenCluster = { x: number; y: number; r: number; gx: number; gy: number };

/**
 * Draws landmark icons on one canvas. A few thousand DOM markers stall the map;
 * the sprites are the same circle-and-glyph artwork, painted in a single pass.
 */
export function mountLandmarkCanvas(
  map: LeafletMap,
  handlers: {
    allowPick: () => boolean;
    onPin: (id: string) => void;
    onCluster: (x: number, y: number) => void;
  }
) {
  const pane = map.createPane("landmarkPins");
  pane.style.zIndex = "420";
  pane.style.pointerEvents = "none";
  const canvas = document.createElement("canvas");
  canvas.className = "landmark-pin-canvas";
  canvas.style.position = "absolute";
  canvas.style.pointerEvents = "none";
  pane.appendChild(canvas);

  const tip = document.createElement("div");
  tip.className = "companion-pin-tip landmark-pin-tip";
  tip.style.display = "none";
  tip.style.position = "absolute";
  tip.style.zIndex = "700";
  tip.style.pointerEvents = "none";
  map.getContainer().appendChild(tip);

  const images = new Map<string, HTMLImageElement>();
  let pins: LandmarkSprite[] = [];
  let clusters: LandmarkClusterSprite[] = [];
  let screenPins: ScreenPin[] = [];
  let screenClusters: ScreenCluster[] = [];
  let frame = 0;

  function imageFor(icon: LandmarkIconId, done: boolean) {
    const key = `${icon}:${done ? 1 : 0}`;
    const cached = images.get(key);
    if (cached) return cached;
    const image = new Image();
    image.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(landmarkIconSvg(icon, done))}`;
    image.onload = () => schedule();
    images.set(key, image);
    return image;
  }

  function draw() {
    const size = map.getSize();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(size.x * ratio));
    canvas.height = Math.max(1, Math.round(size.y * ratio));
    canvas.style.width = `${size.x}px`;
    canvas.style.height = `${size.y}px`;
    const origin = map.containerPointToLayerPoint([0, 0]);
    L.DomUtil.setPosition(canvas, origin);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, size.x, size.y);

    const nextPins: ScreenPin[] = [];
    const half = LANDMARK_MARKER_PX / 2;
    for (const pin of pins) {
      const point = map.latLngToContainerPoint([pin.y, pin.x]);
      if (point.x < -half || point.y < -half || point.x > size.x + half || point.y > size.y + half) continue;
      const image = imageFor(pin.icon, pin.done);
      if (image.complete && image.naturalWidth > 0) {
        ctx.drawImage(image, point.x - half, point.y - half, LANDMARK_MARKER_PX, LANDMARK_MARKER_PX);
      }
      nextPins.push({ id: pin.id, x: point.x, y: point.y, title: pin.title });
    }

    const nextClusters: ScreenCluster[] = [];
    for (const cluster of clusters) {
      const point = map.latLngToContainerPoint([cluster.y, cluster.x]);
      const radius = Math.min(18, 8 + Math.log2(cluster.count));
      ctx.beginPath();
      ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = "#7c3aed";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 11px ui-sans-serif, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const label = cluster.count > 99 ? "99+" : String(cluster.count);
      ctx.fillText(label, point.x, point.y + 0.5);
      nextClusters.push({ x: point.x, y: point.y, r: radius, gx: cluster.x, gy: cluster.y });
    }
    screenPins = nextPins;
    screenClusters = nextClusters;
  }

  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  }

  function hitCluster(x: number, y: number) {
    for (let index = screenClusters.length - 1; index >= 0; index -= 1) {
      const cluster = screenClusters[index];
      if (Math.hypot(cluster.x - x, cluster.y - y) <= cluster.r + 2) return cluster;
    }
    return null;
  }

  function hitPin(x: number, y: number) {
    const reach = LANDMARK_MARKER_PX / 2 + 2;
    for (let index = screenPins.length - 1; index >= 0; index -= 1) {
      const pin = screenPins[index];
      if (Math.hypot(pin.x - x, pin.y - y) <= reach) return pin;
    }
    return null;
  }

  function onClick(event: LeafletMouseEvent) {
    if (!handlers.allowPick()) return;
    const cluster = hitCluster(event.containerPoint.x, event.containerPoint.y);
    if (cluster) {
      L.DomEvent.stopPropagation(event.originalEvent);
      handlers.onCluster(cluster.gx, cluster.gy);
      return;
    }
    const pin = hitPin(event.containerPoint.x, event.containerPoint.y);
    if (!pin) return;
    L.DomEvent.stopPropagation(event.originalEvent);
    tip.style.display = "none";
    handlers.onPin(pin.id);
  }

  function onMove(event: LeafletMouseEvent) {
    const pin = hitPin(event.containerPoint.x, event.containerPoint.y);
    if (!pin) {
      tip.style.display = "none";
      return;
    }
    tip.textContent = pin.title;
    tip.style.display = "block";
    tip.style.left = `${event.containerPoint.x}px`;
    tip.style.top = `${event.containerPoint.y - LANDMARK_MARKER_PX / 2 - 6}px`;
    tip.style.transform = "translate(-50%, -100%)";
  }

  map.on("move", schedule);
  map.on("zoom", schedule);
  map.on("resize", schedule);
  map.on("click", onClick);
  map.on("mousemove", onMove);

  return {
    set(nextPins: LandmarkSprite[], nextClusters: LandmarkClusterSprite[]) {
      pins = nextPins;
      clusters = nextClusters;
      schedule();
    },
    destroy() {
      cancelAnimationFrame(frame);
      map.off("move", schedule);
      map.off("zoom", schedule);
      map.off("resize", schedule);
      map.off("click", onClick);
      map.off("mousemove", onMove);
      canvas.remove();
      tip.remove();
    },
  };
}
