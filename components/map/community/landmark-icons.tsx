import { LANDMARK_FILTERS, type LandmarkFilterId } from "@/lib/map/model";

/**
 * Original geometric marks for gtadb landmark types. Drawn for this site.
 * Same circle-and-glyph marker as the category pins, one shape per type.
 */
const stroke =
  'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';

export type LandmarkIconId = LandmarkFilterId | "place";

/** Specific types win over Enterable when a landmark has several tags. */
const TYPE_PRIORITY: LandmarkFilterId[] = [
  "hotel",
  "restaurant",
  "retail",
  "office",
  "residential",
  "leisure",
  "transportation",
  "industrial",
  "natural",
  "government",
  "utilities",
  "landmark",
  "enterable",
];

export const LANDMARK_COLOR: Record<LandmarkIconId, string> = {
  hotel: "#fb7185",
  residential: "#c084fc",
  retail: "#f0abfc",
  restaurant: "#fb923c",
  leisure: "#22d3ee",
  transportation: "#38bdf8",
  industrial: "#fbbf24",
  natural: "#4ade80",
  government: "#818cf8",
  landmark: "#e879f9",
  office: "#5eead4",
  utilities: "#facc15",
  enterable: "#34d399",
  place: "#a78bfa",
};

export const LANDMARK_GLYPH: Record<LandmarkIconId, string> = {
  hotel: `<path ${stroke} d="M4 16.2V19M20 16.2V19M4 16.2h16M4 16.2V12a2 2 0 0 1 2-2h4v6.2M12 10h6a2 2 0 0 1 2 2v4.2"/><circle cx="8" cy="8.2" r="1.5" fill="currentColor"/>`,
  residential: `<path ${stroke} d="M4 11.4 12 4.2l8 7.2V20H4z"/><path ${stroke} d="M10 20v-5h4v5"/>`,
  retail: `<path ${stroke} d="M6.2 9h11.6l-1 11H7.2z"/><path ${stroke} d="M9 9V7.2a3 3 0 0 1 6 0V9"/>`,
  restaurant: `<circle cx="14" cy="13.5" r="4.6" ${stroke}/><path ${stroke} d="M6 3.8v16.4M4.4 3.8v4.6a1.6 1.6 0 0 0 3.2 0V3.8"/>`,
  leisure: `<circle cx="12" cy="12" r="3" ${stroke}/><path ${stroke} d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M6.2 6.2l1.6 1.6M16.2 16.2l1.6 1.6M17.8 6.2 16.2 7.8M7.8 16.2 6.2 17.8"/>`,
  transportation: `<path ${stroke} d="M6 5.5h12V16H6z"/><path ${stroke} d="M6 11h12"/><circle cx="8.6" cy="18.2" r="1.45" fill="currentColor"/><circle cx="15.4" cy="18.2" r="1.45" fill="currentColor"/>`,
  industrial: `<path ${stroke} d="M3.2 20V10.2l4.2 3V10.2l4.2 3V7.6l4.4 3.2h4.8V20z"/>`,
  natural: `<path ${stroke} d="M3 19.2 9.2 7.2l3.4 5.2L16.2 8l4.8 11.2z"/>`,
  government: `<path ${stroke} d="M4 19.2h16M5.4 19.2V9.4M9.6 19.2V9.4M14.4 19.2V9.4M18.6 19.2V9.4M3.2 9.4h17.6L12 4z"/>`,
  landmark: `<path fill="currentColor" d="M12 3 14.6 9h6.2l-5 3.8 1.9 6L12 15.4 6.3 18.8 8.2 12.8 3.2 9h6.2z"/>`,
  office: `<path ${stroke} d="M5 4.2h14V20H5z"/><path ${stroke} d="M12 4.2V20M5 12h14"/>`,
  utilities: `<path fill="currentColor" d="M13.2 2.4 5.2 13.2h5.2L9 21.6 18.8 10.2h-5.4z"/>`,
  enterable: `<path ${stroke} d="M7 4h10v16H7z"/><circle cx="14.6" cy="12.2" r="1.05" fill="currentColor"/>`,
  place: `<circle cx="12" cy="12" r="3.2" fill="currentColor"/>`,
};

export const LANDMARK_MARKER_PX = 28;

export function landmarkLabel(id: LandmarkIconId): string {
  if (id === "place") return "Place";
  return LANDMARK_FILTERS.find((item) => item.id === id)?.label ?? "Landmark";
}

/** Icon for a landmark given the layers that are on. Null when it should be hidden. */
export function landmarkIconFor(tags: string[], enabled: readonly LandmarkFilterId[]): LandmarkIconId | null {
  const on = new Set(enabled);
  for (const id of TYPE_PRIORITY) {
    if (tags.includes(id) && on.has(id)) return id;
  }
  const known = TYPE_PRIORITY.some((id) => tags.includes(id));
  if (!known && enabled.length === LANDMARK_FILTERS.length) return "place";
  return null;
}

export function landmarkTrackId(id: string): string {
  return `landmark:${id}`;
}

export function landmarkIconSvg(id: LandmarkIconId, done: boolean): string {
  const rim = done ? "#a1a1aa" : LANDMARK_COLOR[id];
  const fill = done ? "#3f3f46" : "#0b0712";
  const ink = done ? "#e4e4e7" : "#ffffff";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${LANDMARK_MARKER_PX}" height="${LANDMARK_MARKER_PX}"><defs><filter id="lmShadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.4" stdDeviation="1.35" flood-color="#000" flood-opacity="0.55"/></filter></defs><circle cx="24" cy="24" r="17.4" fill="${fill}" stroke="${rim}" stroke-width="2.5" filter="url(#lmShadow)"/><g transform="translate(24 24) scale(0.74) translate(-12 -12)" color="${ink}">${LANDMARK_GLYPH[id]}</g></svg>`;
}

export function LandmarkMark({ id }: { id: LandmarkIconId }) {
  const color = LANDMARK_COLOR[id];
  return (
    <span
      className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0b0712] text-white"
      style={{ boxShadow: `0 0 0 1.5px ${color}, 0 2px 6px rgba(0,0,0,0.45)` }}
    >
      <svg
        viewBox="0 0 24 24"
        width="13"
        height="13"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: LANDMARK_GLYPH[id] }}
      />
    </span>
  );
}
