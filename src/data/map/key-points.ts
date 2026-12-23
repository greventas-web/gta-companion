/**
 * Pins drawn when /map first opens. Each id is a confirmed placement already
 * on this map. The list stays short so the island is readable before anyone
 * turns a denser layer on.
 */
export const KEY_POINT_IDS = [
  "confirmed:vice-city",
  "confirmed:leonida-keys",
  "confirmed:grassrivers",
  "confirmed:port-gellhorn",
  "confirmed:ambrosia",
  "confirmed:mount-kalaga-national-park",
  "confirmed:ocean-beach",
  "confirmed:hamlet",
  "confirmed:jasons-place",
  "confirmed:vice-city-international-airport",
  "confirmed:starfish-island",
  "confirmed:rialto-islands",
  "confirmed:christmas-house",
  "confirmed:millport",
] as const;

export const KEY_POINT_ID_SET: ReadonlySet<string> = new Set(KEY_POINT_IDS);

export function isKeyPointId(id: string): boolean {
  return KEY_POINT_ID_SET.has(id);
}
