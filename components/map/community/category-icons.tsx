import { CATEGORY_COLOR, type MapCategoryId } from "@/lib/map/model";
import type { LayerId } from "@/lib/map/layers-core";

/**
 * Original geometric marks for map layers. Drawn for this site.
 * Each glyph is a 24×24 SVG fragment using currentColor.
 */
const stroke =
  'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';

const LAYER_GLYPH: Record<LayerId, string> = {
  "stunt-jumps": `<path ${stroke} d="M3 19h18M3 19 15 9.6V19"/><path ${stroke} d="M17.5 8.4c1.2-2.4 2.6-3.6 4-3.9"/>`,
  "under-bridges": `<path ${stroke} d="M3 8.6h18M5 8.6V19M19 8.6V19M5 15c3.6-4.6 10.4-4.6 14 0"/>`,
  "knife-flights": `<path ${stroke} d="M5 4v16M19 4v16M8.5 12h7M13.4 9.6 15.8 12l-2.4 2.4"/>`,
  "base-jumps": `<path ${stroke} d="M3.8 11a8.2 7 0 0 1 16.4 0z"/><path ${stroke} d="m6.4 11 5.6 8.4 5.6-8.4"/>`,
  cards: `<rect x="6.2" y="3.4" width="11.6" height="17.2" rx="2" ${stroke}/><path ${stroke} d="M9.4 8.6h5.2M9.4 12h5.2"/>`,
  flamingos: `<path ${stroke} d="M9 21v-6.2M9 14.8c0-4.2 7.4-2.2 7.4-6.8A3.4 3.4 0 0 0 13 4.6h-1.6M16.4 8h2.8"/>`,
  "street-art": `<path ${stroke} d="M12 3.4a8.6 8.6 0 1 0 0 17.2c1.9 0 2.1-1.4 1.4-2.4-.8-1.2 0-2.8 1.7-2.8h1.9a3.6 3.6 0 0 0 3.6-3.6C20.6 7 17 3.4 12 3.4z"/><circle cx="8.2" cy="11" r="1.1" fill="currentColor"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor"/>`,
  murals: `<rect x="3.6" y="5" width="16.8" height="12.4" rx="1.4" ${stroke}/><path ${stroke} d="m3.8 16 5-5 4 4 3-3 4.4 4.4M8.5 20.4h7"/>`,
  waink: `<path ${stroke} d="M4 8.4V4.6h3.8M16.2 4.6H20v3.8M20 15.6v3.8h-3.8M7.8 19.4H4v-3.8"/><circle cx="12" cy="12" r="3" ${stroke}/>`,
  meteorites: `<circle cx="15.2" cy="8.8" r="4.4" ${stroke}/><path ${stroke} d="M12 12 4 20M9 11.6l-4.6 1.6M12.4 15 11 19.6"/>`,
  doubloons: `<circle cx="12" cy="12" r="8.4" ${stroke}/><path ${stroke} d="M12 7.2v9.6M9.4 10h3.6a1.6 1.6 0 0 1 0 3.2H9.4"/>`,
  magazines: `<path ${stroke} d="M5 4.4h10a3 3 0 0 1 3 3v12.2H8a3 3 0 0 1-3-3zM8 4.4v15.2"/>`,
  watches: `<circle cx="12" cy="12" r="4.8" ${stroke}/><path ${stroke} d="M12 9.6V12l1.8 1.2M9.6 7.4l.6-3.4h3.6l.6 3.4M9.6 16.6l.6 3.4h3.6l.6-3.4"/>`,
  treasures: `<path ${stroke} d="M4 10.4a8 5.2 0 0 1 16 0V19H4zM4 13.6h16M12 12.4v3.2"/>`,
  underwater: `<path ${stroke} d="M3 9.6c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15.6c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><circle cx="12" cy="5" r="1" fill="currentColor"/>`,
  safes: `<rect x="4" y="4.4" width="16" height="15" rx="2" ${stroke}/><circle cx="12" cy="12" r="3" ${stroke}/><path ${stroke} d="M12 8.6v1M12 14.4v1M8.6 12h1M14.4 12h1"/>`,
  "gang-ops": `<path ${stroke} d="M12 3.8 21 19.6H3z"/><path ${stroke} d="M12 10v4.6M12 17.2v.1"/>`,
  standouts: `<path ${stroke} d="M3.4 16 5.8 11.4h9.4L18 16v3.4H3.4z"/><circle cx="7.4" cy="19.4" r="1.4" fill="currentColor"/><circle cx="14.2" cy="19.4" r="1.4" fill="currentColor"/><path ${stroke} d="M18 3.6v4M16 5.6h4"/>`,
  "car-meets": `<path ${stroke} d="M3 16.2 4.8 12.6h5.2l1.8 3.6v2.6H3zM12.2 16.2l1.8-3.6h5.2l1.8 3.6v2.6h-8.8z"/>`,
  "rare-animals": `<circle cx="7.4" cy="15.2" r="3.4" ${stroke}/><circle cx="16.6" cy="15.2" r="3.4" ${stroke}/><path ${stroke} d="m7.8 11.8 1.4-6.6h2.4v7M16.2 11.8l-1.4-6.6h-2.4v7"/>`,
  hoops: `<path ${stroke} d="M5 3.8h14v7H5z"/><ellipse cx="12" cy="14.4" rx="4.6" ry="1.8" ${stroke}/><path ${stroke} d="m7.6 14.8 1.4 5.4M16.4 14.8 15 20.2M12 16.2v4"/>`,
  "drone-races": `<rect x="9.4" y="9.4" width="5.2" height="5.2" rx="1.2" ${stroke}/><path ${stroke} d="m9.8 9.8-3.6-3.6M14.2 9.8l3.6-3.6M9.8 14.2l-3.6 3.6M14.2 14.2l3.6 3.6"/><circle cx="5.2" cy="5.2" r="1.8" ${stroke}/><circle cx="18.8" cy="5.2" r="1.8" ${stroke}/><circle cx="5.2" cy="18.8" r="1.8" ${stroke}/><circle cx="18.8" cy="18.8" r="1.8" ${stroke}/>`,
  fishing: `<path ${stroke} d="M3 12c3-5.2 9-6 13-2.2l4.4-3v10.4l-4.4-3C12 18.2 6 17.2 3 12z"/><circle cx="8.2" cy="11.2" r="1" fill="currentColor"/>`,
  ranges: `<circle cx="12" cy="12" r="8.2" ${stroke}/><circle cx="12" cy="12" r="4" ${stroke}/><circle cx="12" cy="12" r="1" fill="currentColor"/>`,
  meditation: `<path ${stroke} d="M12 4.6c2.2 2.6 2.2 6 0 8.4-2.2-2.4-2.2-5.8 0-8.4zM4.6 9c3.2 0 5.6 2 6.6 5.2M19.4 9c-3.2 0-5.6 2-6.6 5.2M4 17.6c3.2 2.6 13 2.6 16 0"/>`,
  races: `<path ${stroke} d="M6 3.6v17M6 5h12.4l-2.4 3.6 2.4 3.6H6"/><path ${stroke} d="M10.4 5v7.2M14.4 5v7.2"/>`,
  leisure: `<circle cx="12" cy="8" r="3.4" ${stroke}/><path ${stroke} d="M12 11.4v5.2M7 20.2h10M9 16.6h6"/>`,
  "gun-stores": `<path ${stroke} d="M3 8.6h14.4v3.8h-6.2l-.8 5.4H6.6l1-5.4H3zM17.4 8.6H21"/>`,
  "pawn-shops": `<circle cx="12" cy="6.4" r="2.6" ${stroke}/><circle cx="6.4" cy="16.4" r="2.6" ${stroke}/><circle cx="17.6" cy="16.4" r="2.6" ${stroke}/><path ${stroke} d="m10.8 8.8-3.2 4.9M13.2 8.8l3.2 4.9"/>`,
  jewelry: `<path ${stroke} d="M7 4.2h10l4 5L12 20 3 9.2zM3 9.2h18M9.6 4.2 8.2 9.2 12 20l3.8-10.8-1.4-5"/>`,
  convenience: `<path ${stroke} d="m4 9.2 1.6-4.6h12.8L20 9.2zM5.6 9.2v10.4h12.8V9.2M10 19.6v-5h4v5"/>`,
  clothing: `<path ${stroke} d="M8.6 4 4 7l2 3.6 2-1V20h8V9.6l2 1L20 7l-4.6-3a3.5 3.5 0 0 1-6.8 0z"/>`,
  barbers: `<circle cx="7" cy="17" r="2.6" ${stroke}/><circle cx="17" cy="17" r="2.6" ${stroke}/><path ${stroke} d="M8.8 15 17 4.4M15.2 15 7 4.4"/>`,
  "car-services": `<path ${stroke} d="M14.6 4.4a4.6 4.6 0 0 0-4.3 6.2L4 16.9 7.1 20l6.3-6.3a4.6 4.6 0 0 0 6.2-4.3l-3 3-2.5-.6-.6-2.5z"/>`,
  "food-drink": `<circle cx="14.4" cy="13.6" r="4.6" ${stroke}/><path ${stroke} d="M6 3.8v16.4M4.4 3.8v4.6a1.6 1.6 0 0 0 3.2 0V3.8"/>`,
  scoop: `<path ${stroke} d="M4 8h16v9.5H4z"/><path ${stroke} d="M4 12h16M8 8V6.2h8V8"/><path ${stroke} d="M9 14.2h2.2"/>`,
  packages: `<path ${stroke} d="M4 8.2 12 4.4l8 3.8v8.2L12 20.2 4 16.4z"/><path ${stroke} d="M12 11.8v8.2M4 8.2l8 3.6 8-3.6"/>`,
  loot: `<rect x="5" y="7" width="14" height="11" rx="1.4" ${stroke}/><path ${stroke} d="M8 7V5.6a4 4 0 0 1 8 0V7M12 11.2v3"/>`,
  kitty: `<path ${stroke} d="M7 14.5c0-3 2.2-5.2 5-5.2s5 2.2 5 5.2V19H7z"/><path ${stroke} d="M8.2 9.2 6.4 5.6M15.8 9.2 17.6 5.6"/><circle cx="10" cy="13.2" r=".8" fill="currentColor"/><circle cx="14" cy="13.2" r=".8" fill="currentColor"/>`,
  bottles: `<path ${stroke} d="M10 3.5h4v3l1.6 2.2v10.2a2 2 0 0 1-2 2h-3.2a2 2 0 0 1-2-2V8.7L10 6.5z"/><path ${stroke} d="M9.2 13.5h5.6"/>`,
  "weapon-finds": `<path ${stroke} d="M3 9h13.2v3.2H8.6L7.6 17H5.2l1.2-4.8H3zM16.2 9H21"/>`,
  "car-parts": `<circle cx="8" cy="16" r="3" ${stroke}/><circle cx="17" cy="16" r="3" ${stroke}/><path ${stroke} d="M11 16h3M4.5 16H5M19 16h.5M8 13l2-4h5l2 4"/>`,
  banks: `<path ${stroke} d="M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M3 18h18M12 4 20 10H4z"/>`,
  payday: `<rect x="4" y="6" width="16" height="12" rx="1.6" ${stroke}/><path ${stroke} d="M4 10h16M8 14h3"/>`,
  eggs: `<path ${stroke} d="M12 4c3.2 2.4 5 5.4 5 8.6a5 5 0 0 1-10 0C7 9.4 8.8 6.4 12 4z"/>`,
  "book-swaps": `<path ${stroke} d="M5 5h6.2A2.8 2.8 0 0 1 14 7.8V19H7.2A2.2 2.2 0 0 0 5 21zM19 5h-6.2A2.8 2.8 0 0 0 10 7.8V19h6.8A2.2 2.2 0 0 1 19 21z"/>`,
  playlists: `<circle cx="8" cy="16" r="2.4" ${stroke}/><circle cx="16" cy="14" r="2.4" ${stroke}/><path ${stroke} d="M10.4 16V6.5l8-2V14"/>`,
  "tow-atms": `<rect x="7" y="3.5" width="10" height="14" rx="1.4" ${stroke}/><path ${stroke} d="M9 7h6M10 17.5v3M14 17.5v3M8 20.5h8"/>`,
  "hunting": `<path ${stroke} d="M12 20v-7M12 13 7 8V4M12 13l5-5V4M9.5 10.5 5 10M14.5 10.5 19 10"/>`,
  "smash-grabs": `<path ${stroke} d="M12 3v6l-3 3 3 2-1 6M12 9l4 2-2 3M5 19h14"/>`,
  "fences": `<path ${stroke} d="M5 20V8l2-3 2 3v12M11 20V8l2-3 2 3v12M3 12h18M3 16h18"/>`,
  "hideouts": `<path ${stroke} d="M3.2 11.4 12 4.2l8.8 7.2V20H3.2zM10 14h4"/>`,
  "random-events": `<circle cx="12" cy="12" r="8.2" ${stroke}/><path ${stroke} d="M12 7.6v5.4M12 16.4v.1"/>`,
  "atms": `<rect x="5" y="4" width="14" height="16" rx="1.6" ${stroke}/><path ${stroke} d="M8 8h8M12 11v6M10 12.6c0-1.4 4-1.4 4 0s-4 1.4-4 2.8"/>`,
  "transport": `<rect x="5" y="4" width="14" height="13" rx="2" ${stroke}/><path ${stroke} d="M5 11h14M8 20l1.6-3M16 20l-1.6-3"/>`,
  "emergency": `<path ${stroke} d="M9.4 4h5.2v5.4H20v5.2h-5.4V20H9.4v-5.4H4V9.4h5.4z"/>`,
  "electronics": `<rect x="4" y="5" width="16" height="11" rx="1.6" ${stroke}/><path ${stroke} d="M9 20h6M12 16v4"/>`,
};

export const CATEGORY_GLYPH: Record<MapCategoryId, string> = {
  ...LAYER_GLYPH,
  locations: `<path ${stroke} d="M4 19.5V11l3.2-3.2V19.5M7.2 19.5V7.6L12.5 4v15.5M12.5 19.5V10l4.2 2.1v7.4M16.7 19.5V13H21v6.5"/>`,
  businesses: `<path ${stroke} d="M3.5 10h17l-2.1 3.2H5.6L3.5 10z"/><path ${stroke} d="M6 13.2V20h12v-6.8"/><path ${stroke} d="M11 20v-3.4h2V20"/>`,
  stores: `<path ${stroke} d="M7 9.2h10V20H7z"/><path ${stroke} d="M9.4 9.2V7.6a2.6 2.6 0 0 1 5.2 0v1.6"/>`,
  weapons: `<circle cx="12" cy="12" r="3.15" ${stroke}/><path ${stroke} d="M12 2.8v4.3M12 16.9V21.2M2.8 12h4.3M16.9 12h4.3"/>`,
  activities: `<path ${stroke} d="M7 3.2v17.6"/><path ${stroke} d="M7 4.8h10.4L14.6 8.6 17.4 12.4H7"/>`,
  vehicles: `<path ${stroke} d="M3.6 15.2 6 10.6h9.2l2.8 4.6v3.2H3.6z"/><circle cx="7.6" cy="18.6" r="1.7" fill="currentColor"/><circle cx="15.6" cy="18.6" r="1.7" fill="currentColor"/>`,
  collectibles: `<path ${stroke} d="M12 2.2 20.2 9.2 12 21.8 3.8 9.2z"/><path ${stroke} d="M3.8 9.2h16.4"/><path ${stroke} d="m12 2.2-3 7 3 12.6 3-12.6z"/>`,
  missions: `<path fill="currentColor" d="M12 2.6 20.2 13.4h-4.4V21H8.2v-7.6H3.8z"/>`,
  safehouses: `<path ${stroke} d="M3.2 11.4 12 4.2l8.8 7.2V20H3.2z"/><path ${stroke} d="M10.2 20v-4.6h3.6V20"/><circle cx="16.4" cy="12.8" r="1.15" fill="currentColor"/>`,
  properties: `<circle cx="8.2" cy="10" r="3.3" ${stroke}/><path ${stroke} d="M11.3 10H21M16.6 10v2.8M20 10v2.1"/>`,
  animals: `<ellipse cx="12" cy="15.2" rx="4.3" ry="3.3" fill="currentColor"/><circle cx="6.8" cy="8.4" r="1.75" fill="currentColor"/><circle cx="12" cy="6.3" r="1.75" fill="currentColor"/><circle cx="17.2" cy="8.4" r="1.75" fill="currentColor"/>`,
  characters: `<circle cx="12" cy="7.6" r="3.2" ${stroke}/><path ${stroke} d="M5.2 19.6c.7-3.8 3.2-5.6 6.8-5.6s6.1 1.8 6.8 5.6"/>`,
};

export function CategoryMark({ id }: { id: MapCategoryId }) {
  return (
    <span
      className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[#160818]"
      style={{ backgroundColor: CATEGORY_COLOR[id] }}
    >
      <svg
        viewBox="0 0 24 24"
        width="12"
        height="12"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: CATEGORY_GLYPH[id] }}
      />
    </span>
  );
}

/** Colored category marker. Large enough to read when the whole island is on screen. */
export const PIN_MARKER_PX = 42;

/** Screen-space marker markup. Grey and faded in CSS when the pin is done. */
export function pinMarkerHtml(id: MapCategoryId, done: boolean): string {
  const color = done ? "#a1a1aa" : CATEGORY_COLOR[id];
  const ring = done ? "#f4f4f5" : "#ffffff";
  return `<span class="companion-pin${done ? " is-done" : ""}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="${PIN_MARKER_PX}" height="${PIN_MARKER_PX}" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="${color}" stroke="${ring}" stroke-width="3"/><g transform="translate(20 20) scale(0.92) translate(-12 -12)" color="#160818">${CATEGORY_GLYPH[id]}</g></svg></span>`;
}

/** Bare SVG for the canvas sprites. Same artwork as the DOM marker, at any size. */
export function pinMarkerSvg(id: MapCategoryId, done: boolean, size: number): string {
  const color = done ? "#a1a1aa" : CATEGORY_COLOR[id];
  const ring = done ? "#f4f4f5" : "#ffffff";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="${size}" height="${size}"><circle cx="20" cy="20" r="16" fill="${color}" stroke="${ring}" stroke-width="3"/><g transform="translate(20 20) scale(0.92) translate(-12 -12)" color="#160818">${CATEGORY_GLYPH[id]}</g></svg>`;
}
