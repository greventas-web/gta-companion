/**
 * Lift underexposed catalog stills so subjects read clearly on cards and heroes.
 * Official Rockstar files are left untouched.
 */
import { readdir, rename, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public");

const DIRS = [
  "images/armory/weapons",
  "images/footage/weapons",
  "images/challenges",
  "images/where-to-find",
];

const EXTRA = [
  "images/collectibles/collectibles-unique-playlists.webp",
  "images/where-to-find/melee-and-explosives.webp",
  "images/where-to-find/fences.webp",
  "images/where-to-find/shooting-ranges.webp",
  "images/footage/vehicles/gunrunner-kamacho-warehouse-garage.webp",
  "images/locations/la-perle-trap-house.webp",
  "images/locations/washington-beach.webp",
  "images/sweep/locations/washington-beach.webp",
  "images/footage/money-methods/kenton-treasure-diving.webp",
];

async function avgLum(file) {
  const { data } = await sharp(file).resize(64, 64, { fit: "inside" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let sum = 0;
  let n = 0;
  for (let i = 0; i < data.length; i += 3) {
    sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    n++;
  }
  return sum / n;
}

function recipe(avg) {
  if (avg < 22) return { brightness: 1.7, saturation: 1.14, contrast: 1.1, lift: 16 };
  if (avg < 32) return { brightness: 1.55, saturation: 1.12, contrast: 1.12, lift: 12 };
  if (avg < 40) return { brightness: 1.32, saturation: 1.1, contrast: 1.1, lift: 6 };
  return { brightness: 1.18, saturation: 1.06, contrast: 1.06, lift: 2 };
}

async function enhance(file) {
  const before = await avgLum(file);
  if (before >= 45) return null;
  const { brightness, saturation, contrast, lift } = recipe(before);
  const tmp = `${file}.bright.tmp.webp`;
  await sharp(file)
    .modulate({ brightness, saturation })
    .linear(contrast, lift)
    .webp({ quality: 86 })
    .toFile(tmp);
  await rename(tmp, file);
  const after = await avgLum(file);
  return { file: path.relative(ROOT, file), before: +before.toFixed(1), after: +after.toFixed(1) };
}

async function webpIn(relDir) {
  const dir = path.join(ROOT, relDir);
  try {
    const names = await readdir(dir);
    return names.filter((name) => name.endsWith(".webp")).map((name) => path.join(dir, name));
  } catch {
    return [];
  }
}

const files = new Set();
for (const dir of DIRS) {
  for (const file of await webpIn(dir)) files.add(file);
}
for (const rel of EXTRA) files.add(path.join(ROOT, rel));

const results = [];
for (const file of files) {
  try {
    const row = await enhance(file);
    if (row) results.push(row);
  } catch (error) {
    await unlink(`${file}.bright.tmp.webp`).catch(() => {});
    throw error;
  }
}

results.sort((a, b) => a.before - b.before);
for (const row of results) {
  console.log(`${row.before} -> ${row.after}  ${row.file}`);
}
console.log(`[brighten] ${results.length} stills updated.`);
