import type { LandmarkRecord } from "@/lib/map/model";

export type LandmarkBucket = {
  x: number;
  y: number;
  items: LandmarkRecord[];
};

/**
 * Meters per cell. 0 means draw each landmark on its own.
 * The map opens near zoom 1 on a desktop and near zoom 0.2 on a phone.
 * Clustering there hid the icons, so each landmark stays its own marker
 * until the visitor zooms out past the opening view.
 */
export function landmarkCellMeters(zoom: number): number {
  // Opening view is held at zoom 0.25 or closer. Cluster only if the
  // visitor zooms out past that.
  if (zoom >= 0.25) return 0;
  return 3200;
}

/**
 * Bucket gtadb landmarks into a coarse grid while zoomed out so the basemap
 * stays readable. A cell with one landmark stays on that landmark.
 */
export function clusterLandmarks(items: LandmarkRecord[], zoom: number): LandmarkBucket[] {
  const cell = landmarkCellMeters(zoom);
  if (cell === 0) {
    return items.map((item) => ({ x: item.x, y: item.y, items: [item] }));
  }
  const buckets = new Map<string, { sx: number; sy: number; items: LandmarkRecord[] }>();
  for (const item of items) {
    const key = `${Math.floor(item.x / cell)}:${Math.floor(item.y / cell)}`;
    const bucket = buckets.get(key);
    if (bucket) {
      bucket.items.push(item);
      bucket.sx += item.x;
      bucket.sy += item.y;
    } else {
      buckets.set(key, { sx: item.x, sy: item.y, items: [item] });
    }
  }
  const out: LandmarkBucket[] = [];
  for (const bucket of buckets.values()) {
    const count = bucket.items.length;
    out.push({
      x: count === 1 ? bucket.items[0].x : bucket.sx / count,
      y: count === 1 ? bucket.items[0].y : bucket.sy / count,
      items: bucket.items,
    });
  }
  return out;
}
