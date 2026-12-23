/**
 * Real in-game stills for cards that do not have their own photo.
 * Official Rockstar files and our gameplay only. No painted scenes.
 */

const PLACES = [
  "/images/official/media/screenshots-places-vice-city-vice-city-05.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-08.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-12.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-16.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-20.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-24.webp",
  "/images/official/media/screenshots-places-ambrosia-ambrosia-02.webp",
  "/images/official/media/screenshots-places-grassrivers-grassrivers-03.webp",
  "/images/official/media/screenshots-places-leonida-keys-leonida-keys-04.webp",
  "/images/official/media/screenshots-places-port-gellhorn-port-gellhorn-02.webp",
  "/images/official/media/screenshots-places-mount-kalaga-national-park-mount-kalaga-national-park-03.webp",
  "/images/official/locations/grassrivers.webp",
  "/images/official/locations/port-gellhorn.webp",
];

const VEHICLES = [
  "/images/official/vehicles/grotti-cheetah-1995-02-2560.webp",
  "/images/official/vehicles/grotti-cheetah-1995-03-2560.webp",
  "/images/official/vehicles/shitzu-squalo-01-2560.webp",
  "/images/official/vehicles/vapid-dominator-buggy-01-2560.webp",
  "/images/official/vehicles/dinka-enduro-01-2560.webp",
  "/images/official/vehicles/vapid-stanier-1955-01-2560.webp",
  "/images/footage/vehicles/benefactor-schafter-v12.webp",
  "/images/footage/manufacturers/bravado-bison-1800.webp",
];

const PEOPLE = [
  "/images/official/media/screenshots-people-jason-duval-jason-duval-06.webp",
  "/images/official/media/screenshots-people-lucia-caminos-lucia-caminos-06.webp",
  "/images/official/media/screenshots-people-jason-and-lucia-jason-and-lucia-04.webp",
  "/images/official/characters/cal-hampton.webp",
  "/images/official/characters/boobie-ike.webp",
];

const ACTION = [
  "/images/official/frames/shooting-range.webp",
  "/images/official/frames/hunting.webp",
  "/images/official/frames/track-racing.webp",
  "/images/official/frames/parachuting.webp",
  "/images/official/frames/store-robbery.webp",
  "/images/official/frames/jewelry-robbery.webp",
  "/images/official/activities/basketball.webp",
  "/images/official/frames/mini-golf.webp",
];

const BY_KIND: Record<string, string[]> = {
  vehicle: VEHICLES,
  manufacturer: VEHICLES,
  location: PLACES,
  area: PLACES,
  landmark: PLACES,
  mission: PEOPLE,
  character: PEOPLE,
  weapon: ["/images/official/weapons/girardi-es9.webp", "/images/official/weapons/klose-k17.webp", "/images/official/editions/ultimate_edition_weapon_variants_01.webp"],
  gunstore: ["/images/official/frames/shooting-range.webp", "/images/footage/brands/ammu-nation.webp"],
  activity: ACTION,
  range: ACTION,
  collectible: ["/images/official/frames/flamingo.webp", "/images/official/frames/hunting.webp", "/images/official/frames/dolphin.webp"],
  animal: ["/images/official/frames/wildcat.webp", "/images/official/frames/dolphin.webp", "/images/official/frames/pelican.webp", "/images/official/animals/american-alligator.webp"],
  money: ["/images/official/frames/jewelry-robbery.webp", "/images/official/frames/store-robbery.webp"],
  store: ["/images/official/frames/store-robbery.webp", "/images/official/media/screenshots-places-vice-city-vice-city-09.webp"],
  business: ["/images/footage/businesses/the-rusty-anchor.webp", "/images/official/frames/store-robbery.webp"],
  guide: PLACES,
  news: PLACES,
};

function hash(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h;
}

/** A real still for a card that has no photo of its own. Stable for a title. */
export function photoForCard(title: string, kind?: string) {
  const pool = (kind && BY_KIND[kind]) || PLACES;
  return pool[hash(`${kind ?? ""}:${title}`) % pool.length];
}
