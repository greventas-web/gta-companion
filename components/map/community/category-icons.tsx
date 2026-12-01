import { CATEGORY_COLOR, type MapCategoryId } from "@/lib/map/model";

/**
 * Original geometric marks for map layers. Drawn for this site.
 * Each glyph is a 24×24 SVG fragment using currentColor.
 */
const stroke =
  'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';

export const CATEGORY_GLYPH: Record<MapCategoryId, string> = {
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
