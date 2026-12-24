/**
 * Shared map model.
 *
 * Coordinates are GTA meters in the gtadb.org frame: x grows east, y grows
 * north, and (0, 0) is the center of a 32768 m square. Zoom 0 fits that
 * square in 1024 px. Zoom 5 is 1 px per meter. Leaflet's simple CRS uses
 * lat = y and lng = x.
 *
 * Every database entity type has a category. A pin links to a detail page
 * when entitySlug matches an existing record. Adding a place is a new object
 * in src/data/map/placements.ts, or an approved community submission.
 */

import { LAYER_DEFS, MAP_GROUPS, type LayerId, type MapGroupId } from "@/lib/map/layers-core";

export { MAP_GROUPS, type MapGroupId };

export const MAP_WORLD_HALF = 16384;
export const MAP_TILE_SIZE = 256;

/** Flat water color in the yanis tiles. Used to cover the poster legend. */
export const MAP_OCEAN = "#2c66a5";

/**
 * The yanis,17 sheet draws a legend (elevation, credits, frame thumbnails)
 * on the water east of Leonida. Land ends near x = 3300 and the sheet starts
 * near x = 3970. East of this line is not the game map.
 */
export const MAP_POSTER_EAST = 3700;

/** Island plus a margin of water. The east edge stops short of the legend. */
export const MAP_ISLAND_BOUNDS = {
  south: -9100,
  west: -10500,
  north: 10300,
  east: 3450,
} as const;

/**
 * Stay inside the vendored yanis tiles. Zoom 4 coverage is south -9216,
 * west -11264, north 11264. A small inset keeps Leaflet from asking for
 * the missing ocean tiles just outside that box.
 */
export const MAP_TILE_MAX_BOUNDS = {
  south: -9160,
  west: -11200,
  north: 11200,
  east: MAP_POSTER_EAST,
} as const;

/** Lat/lng box passed to the tile layer so it never loads a missing file. */
export const MAP_TILE_LAYER_BOUNDS = {
  south: -9216,
  west: -11264,
  north: 11264,
  east: MAP_POSTER_EAST,
} as const;

const BASE_CATEGORIES = [
  {
    id: "locations",
    group: "places",
    label: "Locations",
    entityType: "location",
    blurb: "Cities, towns, and regions",
  },
  {
    id: "businesses",
    group: "activities",
    label: "Businesses",
    entityType: "business",
    blurb: "Named businesses in the database",
  },
  {
    id: "stores",
    group: "shops",
    label: "Stores",
    entityType: "store",
    blurb: "Shops and services",
  },
  {
    id: "weapons",
    group: "shops",
    label: "Weapons",
    entityType: "weapon",
    blurb: "Where to buy or find a weapon",
  },
  {
    id: "activities",
    group: "activities",
    label: "Activities",
    entityType: "activity",
    blurb: "Things to do",
  },
  {
    id: "vehicles",
    group: "vehicles",
    label: "Vehicles",
    entityType: "vehicle",
    blurb: "Spawns and dealers",
  },
  {
    id: "collectibles",
    group: "collectibles",
    label: "Collectibles",
    entityType: "collectible",
    blurb: "Collectible spots",
  },
  {
    id: "missions",
    group: "places",
    label: "Missions",
    entityType: "mission",
    blurb: "Mission starts and objectives",
  },
  {
    id: "safehouses",
    group: "vehicles",
    label: "Safehouses",
    entityType: "safehouse",
    blurb: "Hideouts and garages",
  },
  {
    id: "properties",
    group: "places",
    label: "Properties",
    entityType: "property",
    blurb: "Ownable places",
  },
  {
    id: "animals",
    group: "activities",
    label: "Animals",
    entityType: "animal",
    blurb: "Where an animal shows up",
  },
  {
    id: "characters",
    group: "places",
    label: "Characters",
    entityType: "character",
    blurb: "Where a character is seen",
  },
] as const;

type BaseCategoryId = (typeof BASE_CATEGORIES)[number]["id"];

export type MapCategoryDef = {
  id: BaseCategoryId | LayerId;
  label: string;
  entityType: (typeof BASE_CATEGORIES)[number]["entityType"] | (typeof LAYER_DEFS)[number]["entityType"];
  blurb: string;
  group: MapGroupId;
  /** Drawn on the canvas from public/maps/layer-pins.json. */
  layer: boolean;
  /** Shown when the map opens. Heavy layers start off. */
  defaultOn: boolean;
};

export const MAP_CATEGORIES: readonly MapCategoryDef[] = [
  ...BASE_CATEGORIES.map((item) => ({
    ...item,
    layer: false,
    defaultOn: item.id === "locations" || item.id === "businesses" || item.id === "stores" || item.id === "safehouses",
  })),
  ...LAYER_DEFS.map((item) => ({
    id: item.id,
    label: item.label,
    entityType: item.entityType,
    blurb: item.blurb,
    group: item.group,
    layer: true,
    defaultOn: item.defaultOn,
  })),
];

export type MapCategoryId = BaseCategoryId | LayerId;
export type MapEntityType = MapCategoryDef["entityType"];

export const LANDMARK_FILTERS = [
  { id: "hotel", label: "Hotels" },
  { id: "residential", label: "Residential" },
  { id: "retail", label: "Retail" },
  { id: "restaurant", label: "Restaurants" },
  { id: "leisure", label: "Leisure" },
  { id: "transportation", label: "Transport" },
  { id: "industrial", label: "Industrial" },
  { id: "natural", label: "Natural" },
  { id: "government", label: "Government" },
  { id: "landmark", label: "Landmarks" },
  { id: "office", label: "Offices" },
  { id: "utilities", label: "Utilities" },
  { id: "enterable", label: "Enterable" },
] as const;

export type LandmarkFilterId = (typeof LANDMARK_FILTERS)[number]["id"];

export const CATEGORY_COLOR: Record<MapCategoryId, string> = {
  ...(Object.fromEntries(LAYER_DEFS.map((item) => [item.id, item.color])) as Record<LayerId, string>),
  locations: "#f472b6",
  businesses: "#34d399",
  stores: "#2dd4bf",
  weapons: "#ff4d3a",
  activities: "#fb7185",
  vehicles: "#22d3ee",
  collectibles: "#d4f542",
  missions: "#f472b6",
  safehouses: "#a78bfa",
  properties: "#34d399",
  animals: "#fb7185",
  characters: "#f472b6",
};

const DETAIL_PATH: Partial<Record<MapEntityType, (slug: string) => string>> = {
  location: (slug) => `/locations/${slug}`,
  business: (slug) => `/businesses/${slug}`,
  store: (slug) => `/stores/${slug}`,
  weapon: (slug) => `/weapons/${slug}`,
  activity: (slug) => `/activities/${slug}`,
  vehicle: (slug) => `/vehicles/${slug}`,
  animal: (slug) => `/animals/${slug}`,
  character: (slug) => `/characters/${slug}`,
  mission: (slug) => `/missions/${slug}`,
  property: (slug) => `/properties/${slug}`,
  safehouse: (slug) => `/properties/${slug}`,
};

const INDEX_PATH: Partial<Record<MapEntityType, string>> = {
  location: "/locations",
  business: "/businesses",
  store: "/stores",
  weapon: "/weapons",
  activity: "/activities",
  vehicle: "/vehicles",
  animal: "/animals",
  character: "/characters",
  collectible: "/collectibles",
  safehouse: "/properties",
  property: "/properties",
  mission: "/missions",
};

export function categoryById(id: string): MapCategoryDef | undefined {
  return MAP_CATEGORIES.find((category) => category.id === id);
}

export function entityTypeForCategory(id: MapCategoryId): MapEntityType {
  return MAP_CATEGORIES.find((category) => category.id === id)!.entityType;
}

export function categoryHasDetailPages(id: MapCategoryId): boolean {
  return Boolean(DETAIL_PATH[entityTypeForCategory(id)]);
}

/** Detail page when a slug exists, otherwise the section page, if one exists. */
export function hrefForEntity(entityType: MapEntityType, entitySlug?: string): string | null {
  if (entitySlug) {
    const detail = DETAIL_PATH[entityType];
    if (detail) return detail(entitySlug);
  }
  return INDEX_PATH[entityType] ?? null;
}

export function mapFocusHref(entityType: MapEntityType, entitySlug: string): string {
  const params = new URLSearchParams({ entity: entityType, slug: entitySlug });
  return `/map?${params.toString()}`;
}

export type PinPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type MapPlacement = {
  id: string;
  category: MapCategoryId;
  entityType: MapEntityType;
  /** Slug from the existing database. Omit when that type has no records yet. */
  entitySlug?: string;
  /** Defaults to the database entry's name. */
  title?: string;
  description?: string;
  role?: string;
  x: number;
  y: number;
  sourceUrl?: string;
  sourceLabel?: string;
  /** Own photo of this exact place. Pins without one keep the text popup. */
  photo?: PinPhoto;
  /** One sentence on how to reach the place. Shown on photo cards. */
  howTo?: string;
  /** YouTube Short, or another short clip, for this place. */
  shortUrl?: string;
};

export type CompanionPin = {
  id: string;
  origin: "curated" | "community";
  category: MapCategoryId;
  entityType: MapEntityType;
  entitySlug?: string;
  title: string;
  description: string;
  role?: string;
  x: number;
  y: number;
  href: string | null;
  sourceUrl?: string;
  sourceLabel?: string;
  photo?: PinPhoto;
  howTo?: string;
  shortUrl?: string;
};

export type LandmarkRecord = {
  id: string;
  name: string;
  x: number;
  y: number;
  tags: string[];
};

export function tileBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_MAP_TILE_BASE?.trim();
  return (configured || "/maps/tiles/6/yanis,17").replace(/\/$/, "");
}

export function tileMaxNativeZoom(): number {
  const parsed = Number(process.env.NEXT_PUBLIC_MAP_TILE_MAX_NATIVE_ZOOM ?? 4);
  if (!Number.isFinite(parsed)) return 4;
  return Math.min(7, Math.max(0, Math.round(parsed)));
}

export function landmarkTitle(name: string): { title: string; area: string } {
  const parts = name
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  const area = parts.length > 0 ? parts[parts.length - 1] : "";
  const head = parts[0];
  const title = head && head !== "?" ? head : parts.length > 1 ? parts[parts.length - 2] : "Landmark";
  return { title, area };
}
