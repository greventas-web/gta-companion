import confirmed from "@/src/data/map/locations.json";
import {
  entityTypeForCategory,
  type MapCategoryId,
  type MapEntityType,
  type MapPlacement,
  type PinPhoto,
} from "@/lib/map/model";

type SeedPosition = {
  x?: number;
  y?: number;
  placement?: string;
  gtadb_landmark_id?: string | null;
};

type SeedPhoto = {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

type SeedPlace = {
  id: string;
  name: string;
  category: string;
  position: SeedPosition | null;
  linked_site_entity_slug: string | null;
  notes?: string;
  photo?: SeedPhoto;
  how_to?: string;
  short_url?: string;
};

/**
 * These places stay on the text popup. A photo field on the row is ignored.
 * southside-vice-city, watson-bay, peacock-bay, la-perle, hamlet.
 */
const NO_PHOTO = new Set([
  "southside-vice-city",
  "watson-bay",
  "peacock-bay",
  "la-perle",
  "hamlet",
]);

const CATEGORY: Record<string, MapCategoryId> = {
  landmark: "locations",
  store: "stores",
  business: "businesses",
  "vehicle-dealer": "vehicles",
  safehouse: "safehouses",
  mission: "missions",
  activity: "activities",
  "weapon-shop": "weapons",
  collectible: "collectibles",
  other: "locations",
};

const SECTION: Record<string, MapEntityType> = {
  locations: "location",
  businesses: "business",
  stores: "store",
  activities: "activity",
  vehicles: "vehicle",
  weapons: "weapon",
  characters: "character",
  animals: "animal",
  properties: "property",
  missions: "mission",
};

/**
 * Confirmed places from the 17 Nov 2026 seed. Only rows with gtadb meters
 * become pins. Names without coordinates stay in locations.json and are not
 * drawn. Unconfirmed rows are not included here.
 */
export function confirmedPlacements(): MapPlacement[] {
  return (confirmed as SeedPlace[]).flatMap((place) => {
    const x = place.position?.x;
    const y = place.position?.y;
    if (typeof x !== "number" || typeof y !== "number") return [];
    const category = CATEGORY[place.category] ?? "locations";
    const link = parseLink(place.linked_site_entity_slug);
    const entityType = link?.entityType ?? entityTypeForCategory(category);
    return [
      {
        id: `confirmed:${place.id}`,
        category,
        entityType,
        entitySlug: link?.entitySlug,
        title: place.name,
        description: describe(place),
        role: isAreaPlacement(place.position?.placement) ? "area" : undefined,
        x,
        y,
        sourceUrl: "https://gtadb.org",
        sourceLabel: "gtadb.org and all contributors",
        ...photoFields(place),
      },
    ];
  });
}

function photoFields(place: SeedPlace): Pick<MapPlacement, "photo" | "howTo" | "shortUrl"> {
  const photo = pinPhoto(place);
  if (!photo) return {};
  return {
    photo,
    howTo: oneLine(place.how_to),
    shortUrl: clipUrl(place.short_url),
  };
}

function pinPhoto(place: SeedPlace): PinPhoto | undefined {
  if (NO_PHOTO.has(place.id)) return undefined;
  const photo = place.photo;
  const src = photo?.src?.trim();
  const alt = photo?.alt?.trim();
  const width = photo?.width;
  const height = photo?.height;
  if (!src || !alt || typeof width !== "number" || typeof height !== "number") return undefined;
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) return undefined;
  return { src, alt, width: Math.round(width), height: Math.round(height) };
}

function oneLine(value?: string): string | undefined {
  const line = value?.replace(/\s+/g, " ").trim();
  return line || undefined;
}

function clipUrl(value?: string): string | undefined {
  const line = value?.trim();
  if (!line) return undefined;
  try {
    const url = new URL(line);
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

function parseLink(path: string | null): { entityType: MapEntityType; entitySlug?: string } | null {
  if (!path) return null;
  const [section, slug] = path.split("/");
  const entityType = SECTION[section];
  if (!entityType) return null;
  if (!slug) return { entityType };
  return { entityType, entitySlug: slug };
}

function isAreaPlacement(placement?: string): boolean {
  return placement === "gtadb-region-centroid" || placement === "area";
}

function describe(place: SeedPlace): string {
  const sentence = place.notes?.split(/(?<=\.)\s/)[0]?.trim() ?? "";
  const safe = /\bfree\b/i.test(sentence) ? "" : sentence;
  const trimmed = safe.length > 240 ? `${safe.slice(0, 237).trim()}…` : safe;
  const kind = isAreaPlacement(place.position?.placement)
    ? "Area pin. The exact building is not published, so this marks the area we have."
    : "Pin from a gtadb.org landmark.";
  return [trimmed, kind].filter(Boolean).join(" ");
}
