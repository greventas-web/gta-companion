/**
 * Vendored yanis,17 tiles are cropped to Leonida. Leaflet will request any
 * tile that overlaps the view, including ocean cells that were never copied
 * into public/maps. Those requests 404. This module is the coverage map and
 * a TileLayer that never asks for a missing file.
 */

import * as L from "leaflet";

export type TileRange = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

/** Inclusive tile index ranges present in public/maps/tiles/6/yanis,17. */
export const YANIS_TILE_RANGE: Record<number, TileRange> = {
  0: { minX: 0, maxX: 3, minY: 0, maxY: 3 },
  1: { minX: 1, maxX: 6, minY: 1, maxY: 6 },
  2: { minX: 2, maxX: 12, minY: 2, maxY: 12 },
  3: { minX: 5, maxX: 25, minY: 5, maxY: 24 },
  4: { minX: 10, maxX: 51, minY: 10, maxY: 49 },
};

/**
 * Tightest world coverage shared by every native zoom we ship.
 * Zoom 4 tiles run west -11264, east 10240, south -9216, north 11264.
 */
export const MAP_TILE_COVERAGE = {
  south: -9216,
  west: -11264,
  north: 11264,
  east: 10240,
} as const;

export function yanisTileExists(z: number, x: number, y: number): boolean {
  const range = YANIS_TILE_RANGE[z];
  if (!range) return false;
  return x >= range.minX && x <= range.maxX && y >= range.minY && y <= range.maxY;
}

type TileLayerInternal = L.TileLayer & {
  _getZoomForUrl: () => number;
  _isValidTile: (coords: L.Coords) => boolean;
};

export function createYanisTileLayer(url: string, options: L.TileLayerOptions): L.TileLayer {
  const Layer = L.TileLayer.extend({
    _isValidTile(this: TileLayerInternal, coords: L.Coords) {
      const zoom = typeof this._getZoomForUrl === "function" ? this._getZoomForUrl() : coords.z;
      if (!yanisTileExists(zoom, coords.x, coords.y)) return false;
      const proto = L.TileLayer.prototype as unknown as TileLayerInternal;
      return proto._isValidTile.call(this, coords);
    },
  });
  return new (Layer as unknown as new (url: string, options: L.TileLayerOptions) => L.TileLayer)(url, options);
}
