const TITLE_SUFFIX = " | GTA Companion";
const TITLE_MAX = 60;
const DESC_MIN = 120;
const DESC_MAX = 155;

function collapse(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

function withStop(text: string) {
  const clean = collapse(text).replace(/[.…]+$/g, "").trim();
  if (!clean) return "";
  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
}

function cutAtWord(text: string, max: number) {
  if (text.length <= max) return text;
  const window = text.slice(0, max);
  const space = window.lastIndexOf(" ");
  const cut = (space >= Math.min(40, max - 10) ? window.slice(0, space) : window).trim();
  return cut.replace(/[,:;–—-]+$/g, "").trim();
}

function finishDescription(text: string) {
  let next = collapse(text);
  if (next.length > DESC_MAX) next = cutAtWord(next, DESC_MAX);
  next = withStop(next);
  if (next.length > DESC_MAX) next = withStop(cutAtWord(next, DESC_MAX - 1));
  return next;
}

function sentences(text: string) {
  return collapse(text)
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/** Keep the rendered document title at 60 characters or fewer. */
export function fitSeoTitle(title: string): string | { absolute: string } {
  const clean = collapse(title);
  if (!clean) return "GTA Companion";
  if (`${clean}${TITLE_SUFFIX}`.length <= TITLE_MAX) return clean;
  if (clean.length <= TITLE_MAX) return { absolute: clean };
  return { absolute: cutAtWord(clean, TITLE_MAX) };
}

export function seoTitleText(title: string) {
  const fitted = fitSeoTitle(title);
  return typeof fitted === "string" ? fitted : fitted.absolute;
}

function padDescription(text: string, title?: string) {
  const pads = [
    "See locations, stats, and how it works in GTA 6.",
    "Unofficial fan guide from GTA Companion.",
    title ? `${collapse(title)}.` : "",
    "Unofficial GTA 6 companion.",
  ].filter(Boolean);
  let next = withStop(text);
  for (const pad of pads) {
    if (next.length >= DESC_MIN) break;
    if (next.toLowerCase().includes(pad.slice(0, 18).toLowerCase())) continue;
    const candidate = collapse(`${next} ${pad}`);
    if (candidate.length <= DESC_MAX) next = candidate;
  }
  return next;
}

/**
 * Crisp 120–155 character meta description. Prefers complete sentences,
 * then a comma or word boundary, and never leaves a trailing ellipsis.
 */
export function fitSeoDescription(description: string, title?: string) {
  let text = withStop(description);
  if (!text) text = withStop(title || "Unofficial GTA 6 fan guide");

  if (text.length > DESC_MAX) {
    let kept = "";
    for (const sentence of sentences(text)) {
      const next = kept ? `${kept} ${sentence}` : sentence;
      if (next.length > DESC_MAX) break;
      kept = next;
    }
    if (kept.length >= DESC_MIN) return kept;
    text = kept || text;
  }

  if (text.length < DESC_MIN) text = padDescription(text, title);
  if (text.length <= DESC_MAX) return finishDescription(text);

  const window = text.slice(0, DESC_MAX + 1);
  const comma = window.lastIndexOf(", ");
  if (comma >= 80) {
    const clipped = finishDescription(text.slice(0, comma));
    return clipped.length >= DESC_MIN ? clipped : padDescription(clipped, title);
  }

  const clipped = finishDescription(cutAtWord(text, DESC_MAX));
  return clipped.length >= DESC_MIN ? clipped : padDescription(clipped, title);
}
