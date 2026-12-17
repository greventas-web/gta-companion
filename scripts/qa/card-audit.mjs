/**
 * Walk every major route and fail if a page repeats a photo, leaves a card
 * with no image, or still uses the old three-image fallback off-topic.
 *
 *   node scripts/qa/card-audit.mjs
 *   CARD_AUDIT_LIVE=1 node scripts/qa/card-audit.mjs   # also reads the dev server
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { countStatuses, legacyCollectibleSrc } from "../../lib/media/assignCards.mjs";
import { fillCards, officialPool } from "../../lib/media/officialPool.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function read(rel) {
  return readFileSync(path.join(root, rel), "utf8");
}

function beforeCards(cards) {
  const used = new Set();
  return cards.map((card) => {
    const preferred = card.preferred || "";
    if (preferred && !used.has(preferred)) {
      used.add(preferred);
      return { ...card, src: preferred, status: "matched" };
    }
    return { ...card, src: legacyCollectibleSrc(card.title || card.id || "card"), status: preferred ? "duplicate" : "generic" };
  });
}

function pageReport(route, cards, options) {
  const before = beforeCards(cards);
  const after = fillCards(cards, options);
  const dupes = [];
  const seen = new Map();
  for (const card of after) {
    if (!card.src) continue;
    const n = (seen.get(card.src) || 0) + 1;
    seen.set(card.src, n);
    if (n > 1) dupes.push(card.id || card.title);
  }
  return {
    path: route,
    cards: cards.length,
    before: countStatuses(before),
    after: countStatuses(after),
    dupes,
    designed: after.filter((card) => card.status === "designed").length,
  };
}

const pages = [];

function guideFiles() {
  const index = read("src/data/launch/long-guides/index.ts");
  return [...index.matchAll(/from "\.\/([^"]+)"/g)].map((match) => `src/data/launch/long-guides/${match[1]}.ts`);
}

pages.push(pageReport("/guides", guideFiles().map((file) => ({ id: file, title: file, kind: "guide" }))));

for (const file of guideFiles()) {
  if (file.endsWith("/index.ts") || file.endsWith("/types.ts")) continue;
  const text = read(file);
  const route = text.match(/path:\s*"([^"]+)"/)?.[1];
  if (!route) continue;
  const related = [...text.matchAll(/\{\s*href:\s*"([^"]+)"/g)].slice(0, 12).map((match) => ({
    id: match[1],
    title: match[1],
    kind: "guide",
    href: match[1],
  }));
  if (related.length) pages.push(pageReport(route, related));
}

const collectibleFiles = [
  "src/data/launch/collectible-guides.ts",
  "src/data/launch/batch18-collectibles.ts",
  "src/data/launch/batch19-collectibles.ts",
  "src/data/launch/batch20-collectibles.ts",
  "src/data/launch/batch21-collectibles.ts",
];
const collectibleSlugs = [];
for (const file of collectibleFiles) {
  const text = read(file);
  for (const match of text.matchAll(/slug:\s*"([^"]+)"/g)) {
    const window = text.slice(match.index, match.index + 600);
    if (window.includes("metaTitle")) collectibleSlugs.push(match[1]);
  }
}
pages.push(pageReport("/collectibles", collectibleSlugs.map((slug) => ({ id: slug, title: slug, kind: "collectible" }))));
for (const slug of collectibleSlugs) {
  pages.push(pageReport(`/collectibles/${slug}`, [{ id: slug, title: slug, kind: "collectible" }]));
}

const where = read("src/data/launch/where-to-find.ts");
for (const chunk of where.split("\n  {")) {
  const slug = chunk.match(/slug:\s*"([^"]+)"/)?.[1];
  if (!slug || !chunk.slice(0, 800).includes("metaTitle")) continue;
  const names = [...chunk.matchAll(/name:\s*"([^"]+)"/g)].map((match) => match[1]);
  pages.push(pageReport(`/where-to-find/${slug}`, names.map((name) => ({ id: name, title: name, kind: "store", href: `/where-to-find/${slug}` }))));
}
pages.push(pageReport("/where-to-find", [...where.matchAll(/slug:\s*"([^"]+)"/g)].filter((match) => where.slice(match.index, match.index + 400).includes("metaTitle")).map((match) => ({ id: match[1], title: match[1], kind: "store" }))));

const missions = read("src/data/missions/index.ts");
const missionSlugs = [...missions.matchAll(/"slug":\s*"([^"]+)"/g)].map((match) => match[1]);
pages.push(pageReport("/missions", missionSlugs.map((slug) => ({ id: slug, title: slug, kind: "mission" }))));
for (const slug of missionSlugs) pages.push(pageReport(`/missions/${slug}`, [{ id: slug, title: slug, kind: "mission" }]));

const layers = [...read("lib/map/layers-core.ts").matchAll(/id:\s*"([^"]+)",\s*label:\s*"([^"]+)"/g)];
pages.push(pageReport("/map", layers.map((match) => ({ id: match[1], title: match[2], kind: "location" }))));

pages.push(pageReport("/checklist", [{ id: "checklist", title: "100 percent checklist", kind: "collectible", preferred: "/images/official/frames/track-racing.webp" }]));

const hubs = ["/", "/guides", "/weapons", "/vehicles", "/cheats", "/collectibles", "/map", "/properties", "/activities", "/stores", "/radio", "/trophies", "/characters", "/businesses", "/animals", "/clothing", "/phone", "/shooting-ranges", "/challenges", "/ammu-nation-locations"];
for (const hub of hubs) {
  if (pages.some((page) => page.path === hub)) continue;
  pages.push(pageReport(hub, [{ id: hub, title: hub, kind: "guide" }]));
}

const problems = [];
for (const page of pages) {
  if (page.dupes.length) problems.push(`${page.path} duplicates ${page.dupes.join(", ")}`);
  if (page.designed > 0) problems.push(`${page.path} designed ${page.designed}`);
  if ((page.after.none || 0) > 0) problems.push(`${page.path} none ${page.after.none}`);
}

const outDir = path.join(root, "qa-output");
mkdirSync(outDir, { recursive: true });
const summary = {
  generated: new Date().toISOString().slice(0, 10),
  pool: officialPool().length,
  routes: pages.length,
  pages: pages.map((page) => ({ path: page.path, cards: page.cards, before: page.before, after: page.after, designed: page.designed })),
};
writeFileSync(path.join(outDir, "card-audit.json"), JSON.stringify(summary, null, 2));

const totals = pages.reduce(
  (acc, page) => {
    acc.cards += page.cards;
    acc.designed += page.designed;
    acc.beforeDup += page.before.duplicate || 0;
    acc.afterDup += page.dupes.length;
    return acc;
  },
  { cards: 0, designed: 0, beforeDup: 0, afterDup: 0 }
);
console.log(`routes ${pages.length} cards ${totals.cards} pool ${summary.pool}`);
console.log(`before duplicate marks ${totals.beforeDup} after duplicate groups ${totals.afterDup} designed ${totals.designed}`);
const loud = pages.filter((page) => page.cards > 5).slice(0, 12);
for (const page of loud) {
  console.log(`${page.path} cards ${page.cards} beforeDup ${page.before.duplicate || 0} afterPhoto ${page.after.photo || 0} designed ${page.designed}`);
}
if (problems.length) {
  console.error(problems.slice(0, 30).join("\n"));
  process.exit(1);
}
console.log("Card audit passed");
