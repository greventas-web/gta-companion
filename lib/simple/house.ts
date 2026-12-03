/**
 * One photo style for cards that do not have gameplay footage or a painted
 * scene: the ocean-drive set used on the homepage, plus a small news pool in
 * the same style. Flat neon icon posters are not used.
 */

const B = "/images/browse";
const H = "/images/house";

export const NEWS_ART = [
  `${H}/news-drive.webp`,
  `${H}/news-festival.webp`,
  `${H}/news-car.webp`,
  `${H}/news-radio.webp`,
] as const;

/** One house image per card kind. Unknown kinds use the ocean drive. */
const KIND_IMAGE: Record<string, string> = {
  location: `${B}/map.webp`,
  area: `${B}/map.webp`,
  landmark: `${B}/map.webp`,
  mission: `${B}/missions.webp`,
  weapon: `${B}/weapons.webp`,
  gunstore: `${B}/ammu-nation.webp`,
  vehicle: `${B}/vehicles.webp`,
  manufacturer: `${B}/vehicles.webp`,
  cheat: `${B}/cheats.webp`,
  collectible: `${B}/collectibles.webp`,
  money: `${B}/make-money.webp`,
  store: `${B}/stores.webp`,
  clothing: `${B}/stores.webp`,
  clothingstore: `${B}/stores.webp`,
  brand: `${B}/stores.webp`,
  business: `${B}/stores.webp`,
  salon: `${B}/stores.webp`,
  tattoo: `${B}/stores.webp`,
  range: `${B}/shooting-ranges.webp`,
  activity: `${B}/shooting-ranges.webp`,
  trophy: `${B}/trophies.webp`,
  challenge: `${B}/trophies.webp`,
  radio: `${B}/radio.webp`,
  phone: `${H}/news-radio.webp`,
  guide: `${B}/where-to-find.webp`,
  mod: `${B}/vehicles.webp`,
  garage: `${B}/where-to-find.webp`,
  property: `${B}/where-to-find.webp`,
  character: `${H}/news-drive.webp`,
  animal: `${B}/collectibles.webp`,
  news: NEWS_ART[0],
};

function seedOf(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return hash;
}

/** Stable house photo for a card kind. News rotates through the news pool. */
export function houseSrc(kind: string | undefined, seed = kind ?? "item"): string {
  if (kind === "news") return NEWS_ART[seedOf(seed) % NEWS_ART.length];
  return KIND_IMAGE[kind ?? ""] ?? NEWS_ART[0];
}

export function isHouseSrc(src?: string): boolean {
  return Boolean(src && (src.startsWith("/images/browse/") || src.startsWith("/images/house/")));
}
