/**
 * Pins shown when /map first opens. Everything else stays off until the
 * visitor turns a layer on. Ids match CompanionPin.id values.
 */
export const KEY_POINTS = [
  { id: "confirmed:vice-city", label: "Vice City" },
  { id: "confirmed:leonida-keys", label: "Leonida Keys" },
  { id: "confirmed:grassrivers", label: "Grassrivers" },
  { id: "confirmed:port-gellhorn", label: "Port Gellhorn" },
  { id: "confirmed:ambrosia", label: "Ambrosia" },
  { id: "confirmed:mount-kalaga-national-park", label: "Mount Kalaga" },
  { id: "confirmed:ocean-beach", label: "Ocean Beach" },
  { id: "confirmed:vice-city-international-airport", label: "Airport" },
  { id: "confirmed:lake-leonida", label: "Lake Leonida" },
  { id: "confirmed:jasons-place", label: "Jason" },
  { id: "confirmed:starfish-island", label: "Starfish Island" },
  { id: "confirmed:millport", label: "Millport" },
] as const;

export const KEY_POINT_IDS = new Set<string>(KEY_POINTS.map((item) => item.id));

export const KEY_POINT_LABEL: Record<string, string> = Object.fromEntries(
  KEY_POINTS.map((item) => [item.id, item.label])
);

export function isKeyPoint(id: string): boolean {
  return KEY_POINT_IDS.has(id);
}
