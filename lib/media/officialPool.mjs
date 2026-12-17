/**
 * Official Rockstar stills for card photos.
 * One page never reuses a file. A designed plate is only used when the pool is empty.
 */
import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const officialRoot = path.join(root, "public/images/official");

const GENERIC = new Set([
  "/images/official/frames/dolphin.webp",
  "/images/official/frames/flamingo.webp",
  "/images/official/frames/hunting.webp",
]);

const TAG_RULES = [
  [/vice-city|vice_city/, "vice"],
  [/leonida-keys|key-lento|keys/, "keys"],
  [/port-gellhorn|gellhorn/, "gellhorn"],
  [/grassriver/, "grass"],
  [/ambrosia/, "ambrosia"],
  [/kalaga|mount-kalaga/, "kalaga"],
  [/jason/, "jason"],
  [/lucia/, "lucia"],
  [/vehicle|cheetah|dominator|stanier|squalo|enduro|buggy/, "vehicle"],
  [/weapon|pistol|gun|girardi|klose/, "weapon"],
  [/flamingo/, "flamingo"],
  [/golf/, "golf"],
  [/fish|dolphin|boat|scuba|squalo/, "water"],
  [/radio/, "radio"],
  [/hunt/, "hunt"],
  [/gym|workout/, "gym"],
  [/parachut/, "air"],
  [/people|character/, "person"],
  [/place|location|screenshot/, "place"],
];

const CARD_RULES = [
  [/vice/, "vice"],
  [/key|lento/, "keys"],
  [/gellhorn/, "gellhorn"],
  [/grass|swamp|alligator|bait/, "grass"],
  [/ambrosia/, "ambrosia"],
  [/kalaga|hunt|bret|animal/, "kalaga"],
  [/jason/, "jason"],
  [/lucia/, "lucia"],
  [/car|vehicle|race|stunt|bike|garage|mod/, "vehicle"],
  [/gun|weapon|ammu|shoot|pistol/, "weapon"],
  [/flamingo/, "flamingo"],
  [/golf/, "golf"],
  [/fish|dive|boat|water|scuba|jet/, "water"],
  [/radio|playlist|music|headphone/, "radio"],
  [/mission|story|chapter|stranger/, "person"],
  [/shop|store|cloth|barber|food|gas|cafe|bar\b|salon|tattoo/, "place"],
];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const abs = path.join(dir, name);
    if (statSync(abs).isDirectory()) {
      if (name === "thumbs") continue;
      walk(abs, out);
    } else if (/\.(webp|jpg|png)$/i.test(name) && !/placeholder|-(1280|640)\./.test(name) && !/icon-|logo/i.test(name)) {
      out.push(abs);
    }
  }
  return out;
}

function tagsFor(src) {
  const tags = new Set();
  for (const [re, tag] of TAG_RULES) if (re.test(src)) tags.add(tag);
  if (src.includes("/frames/") || src.includes("/activities/")) tags.add("activity");
  if (!tags.has("place") && src.includes("/media/screenshots-places")) tags.add("place");
  return tags;
}

function altFor(src) {
  const base = src.split("/").pop().replace(/\.(webp|jpg|png)$/i, "").replace(/[-_]+/g, " ");
  return `${base}. Image: Rockstar Games`;
}

let poolCache;
export function officialPool() {
  if (poolCache) return poolCache;
  poolCache = walk(officialRoot).map((abs) => {
    const src = abs.slice(path.join(root, "public").length);
    return { src, tags: tagsFor(src), alt: altFor(src) };
  });
  return poolCache;
}

function cardTags(card) {
  const text = `${card.title || ""} ${card.kind || ""} ${card.id || ""} ${card.href || ""}`.toLowerCase();
  const tags = new Set();
  for (const [re, tag] of CARD_RULES) if (re.test(text)) tags.add(tag);
  if (card.kind === "mission" || card.kind === "character") tags.add("person");
  if (card.kind === "vehicle") tags.add("vehicle");
  if (card.kind === "weapon" || card.kind === "gunstore") tags.add("weapon");
  if (card.kind === "radio") tags.add("radio");
  if (card.kind === "animal") tags.add("kalaga");
  if (!tags.size) tags.add("place");
  return tags;
}

function genericOk(src, tags) {
  if (!GENERIC.has(src)) return true;
  if (src.endsWith("flamingo.webp")) return tags.has("flamingo");
  if (src.endsWith("hunting.webp")) return tags.has("hunt") || tags.has("kalaga");
  if (src.endsWith("dolphin.webp")) return tags.has("water");
  return false;
}

export function fillCards(cards, options = {}) {
  const pool = officialPool();
  const used = new Set(options.reserved || []);
  return cards.map((card) => {
    const preferred = card.preferred && !/\/images\/art\//.test(card.preferred) ? card.preferred : "";
    if (preferred && !used.has(preferred)) {
      used.add(preferred);
      return {
        ...card,
        src: preferred,
        status: card.fit === "closest" ? "closest" : "matched",
        alt: card.imageAlt || card.alt || altFor(preferred),
      };
    }
    const want = cardTags(card);
    let best = null;
    let bestScore = 0;
    for (const photo of pool) {
      if (used.has(photo.src) || !genericOk(photo.src, want)) continue;
      let score = 0;
      for (const tag of want) if (photo.tags.has(tag)) score += 2;
      if (score > bestScore || (score === bestScore && score > 0 && best && photo.src < best.src)) {
        bestScore = score;
        best = photo;
      }
    }
    if (!best) {
      best = pool.find((photo) => !used.has(photo.src) && genericOk(photo.src, want));
      bestScore = best ? 1 : 0;
    }
    if (!best) {
      return { ...card, src: "", status: "designed", reason: "exhausted", alt: card.title || "" };
    }
    used.add(best.src);
    const topical = bestScore >= 2;
    return {
      ...card,
      src: best.src,
      status: preferred ? "closest" : topical ? "closest" : "closest",
      alt: best.alt,
      reason: preferred ? "duplicate-preferred" : topical ? "topic" : "pool",
    };
  });
}

export { GENERIC };
