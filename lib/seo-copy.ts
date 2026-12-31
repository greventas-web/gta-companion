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
  const subject = collapse(title || "This GTA 6 page");
  const pads = [
    `${subject} in Grand Theft Auto VI.`,
    "Locations, stats, and how it works on this unofficial fan guide.",
    "GTA Companion is not affiliated with Rockstar Games.",
  ];
  let next = withStop(text);
  for (const pad of pads) {
    if (next.length >= DESC_MIN) break;
    if (next.toLowerCase().includes(pad.slice(0, 18).toLowerCase())) continue;
    next = collapse(`${next} ${pad}`);
  }
  if (next.length < DESC_MIN) {
    next = collapse(`${next} Unofficial GTA 6 companion.`);
  }
  return next;
}

/**
 * Crisp 120–155 character meta description. Cuts on a sentence or word
 * boundary and never leaves a trailing ellipsis or a mid-word fragment.
 */
export function fitSeoDescription(description: string, title?: string) {
  let text = withStop(description);
  if (!text) text = withStop(title || "Unofficial GTA 6 fan guide");
  if (text.length < DESC_MIN) text = padDescription(text, title);
  if (text.length <= DESC_MAX) return finishDescription(text);

  const window = text.slice(0, DESC_MAX + 1);
  const sentenceEnd = Math.max(window.lastIndexOf(". "), window.lastIndexOf("! "), window.lastIndexOf("? "));
  if (sentenceEnd >= DESC_MIN - 1) {
    return text.slice(0, sentenceEnd + 1).trim();
  }

  const comma = window.lastIndexOf(", ");
  if (comma >= DESC_MIN - 1) {
    return finishDescription(text.slice(0, comma));
  }

  return finishDescription(cutAtWord(text, DESC_MAX));
}
