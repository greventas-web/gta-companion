/**
 * Fails when two cards on one audited page share a photo.
 * Designed plates are allowed and counted. Writes qa-output/card-audit.json.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { assignCards, countStatuses, legacyCollectibleSrc } from "../../lib/media/assignCards.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const shots = JSON.parse(readFileSync(path.join(root, "lib/media/topic-shots.json"), "utf8"));

function slugsIn(file) {
  const text = readFileSync(path.join(root, file), "utf8");
  const found = [];
  const re = /slug:\s*"([^"]+)"/g;
  let match;
  while ((match = re.exec(text))) {
    const window = text.slice(match.index, match.index + 500);
    if (window.includes("metaTitle")) found.push(match[1]);
  }
  return found;
}

const guideSlugs = [
  ...slugsIn("src/data/launch/collectible-guides.ts"),
  ...slugsIn("src/data/launch/batch18-collectibles.ts"),
  ...slugsIn("src/data/launch/batch19-collectibles.ts"),
  ...slugsIn("src/data/launch/batch20-collectibles.ts"),
  ...slugsIn("src/data/launch/batch21-collectibles.ts"),
];

const indexCards = guideSlugs.map((slug) => {
  const shot = shots.guides[slug];
  return {
    id: slug,
    title: slug,
    preferred: shot?.src || "",
    fit: shot?.fit || "",
    alt: shot?.alt || "",
  };
});
const indexAfter = assignCards(indexCards);
const indexBefore = guideSlugs.map((slug) => ({ id: slug, title: slug, src: legacyCollectibleSrc(slug), status: "generic" }));

const poolNames = [
  "the-rusty-anchor",
  "skeeters",
  "zoticos",
  "the-thirsty-wolf",
  "jacobs-tavern",
  "delights-cabaret",
  "kowaachobee-cafe-and-bar",
];
const heroSrc = shots.guides["pool-opponents"]?.src || "";
const poolAfter = assignCards(
  poolNames.map((slug) => {
    const shot = shots.items[`pool-opponents/${slug}`];
    const preferred = shot?.src && shot.src !== heroSrc ? shot.src : "";
    return { id: slug, title: slug, preferred, fit: shot?.fit || "" };
  })
);
const poolBefore = poolNames.map((slug) => ({ id: slug, title: slug, src: legacyCollectibleSrc(slug), status: "generic" }));

function missingFiles(cards) {
  return cards
    .map((card) => card.src)
    .filter((src) => src && !existsSync(path.join(root, "public", src)));
}

const pages = [
  {
    path: "/collectibles",
    before: countStatuses(indexBefore),
    after: countStatuses(indexAfter),
    cards: indexAfter.map((card) => ({ id: card.id, status: card.status, src: card.src || "", reason: card.reason || "" })),
  },
  {
    path: "/collectibles/pool-opponents",
    before: countStatuses(poolBefore),
    after: countStatuses(poolAfter),
    hero: heroSrc,
    cards: poolAfter.map((card) => ({ id: card.id, status: card.status, src: card.src || "", reason: card.reason || "" })),
  },
];

const duplicates = pages.flatMap((page) => {
  const seen = new Map();
  const hits = [];
  for (const card of page.cards) {
    if (!card.src) continue;
    const n = (seen.get(card.src) || 0) + 1;
    seen.set(card.src, n);
    if (n > 1) hits.push(`${page.path} ${card.id} ${card.src}`);
  }
  if (page.hero && page.cards.some((card) => card.src === page.hero)) hits.push(`${page.path} hero repeats ${page.hero}`);
  return hits;
});

const gone = [...missingFiles(indexAfter), ...missingFiles(poolAfter), heroSrc && !existsSync(path.join(root, "public", heroSrc)) ? heroSrc : ""].filter(Boolean);

const report = {
  generated: new Date().toISOString().slice(0, 10),
  note: "Before counts simulate the old three-image collectible fallback. After counts are what the pages assign now. Designed means no real still, not a blank box.",
  pages,
  duplicates,
  missingFiles: gone,
};

const outDir = path.join(root, "qa-output");
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "card-audit.json"), JSON.stringify(report, null, 2));

const summary = pages
  .map((page) => `${page.path}\n  before ${JSON.stringify(page.before)}\n  after  ${JSON.stringify(page.after)}`)
  .join("\n");
console.log(summary);
if (duplicates.length || gone.length) {
  console.error("Card audit failed");
  for (const line of duplicates) console.error(" duplicate", line);
  for (const line of gone) console.error(" missing", line);
  process.exit(1);
}
console.log("Card audit passed");
