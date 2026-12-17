/**
 * One photo per card on a page. A repeated or missing still becomes a designed
 * card instead of a second copy of the same picture.
 */

const PAINTED = /\/images\/art\//;

export function assignCards(cards) {
  const used = new Set();
  return cards.map((card) => {
    const preferred = card.preferred && !PAINTED.test(card.preferred) ? card.preferred : "";
    if (preferred && !used.has(preferred)) {
      used.add(preferred);
      return { ...card, src: preferred, status: card.fit === "closest" ? "closest" : "matched" };
    }
    return {
      ...card,
      src: "",
      status: "designed",
      reason: preferred ? "duplicate" : "no-still",
    };
  });
}

/** The old collectible fallback: three photos shared by almost every card. */
const GENERIC = [
  "/images/official/frames/dolphin.webp",
  "/images/official/frames/flamingo.webp",
  "/images/official/frames/hunting.webp",
];

export function legacyCollectibleSrc(title) {
  let h = 0;
  const seed = `collectible:${title}`;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return GENERIC[h % GENERIC.length];
}

export function countStatuses(cards) {
  const counts = { none: 0, duplicate: 0, generic: 0, mismatched: 0, matched: 0, closest: 0, designed: 0, photo: 0 };
  const seen = new Map();
  for (const card of cards) {
    const src = card.src || "";
    if (!src) {
      counts[card.status === "designed" ? "designed" : "none"] += 1;
      continue;
    }
    counts.photo += 1;
    if (GENERIC.includes(src) && card.fit !== "matched" && card.status !== "matched") counts.generic += 1;
    const n = (seen.get(src) || 0) + 1;
    seen.set(src, n);
    if (n > 1) counts.duplicate += 1;
    if (card.status === "closest") counts.closest += 1;
    else if (card.status === "matched") counts.matched += 1;
    else counts[card.status] = (counts[card.status] || 0) + 1;
  }
  return counts;
}
