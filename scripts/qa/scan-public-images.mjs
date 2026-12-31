import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public");
const EXT = /\.(webp|jpe?g|png|gif|avif)$/i;

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_v") continue;
      out.push(...(await walk(full)));
    } else if (EXT.test(entry.name)) out.push(full);
  }
  return out;
}

function rel(file) {
  return "/" + path.relative(ROOT, file).split(path.sep).join("/");
}

const files = await walk(path.join(ROOT, "images"));
const rows = [];
for (const file of files) {
  try {
    const info = await sharp(file).metadata();
    const { data } = await sharp(file).resize(48, 48, { fit: "inside" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    let sum = 0;
    let n = 0;
    let dark = 0;
    for (let i = 0; i < data.length; i += 3) {
      const y = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      sum += y;
      n++;
      if (y < 40) dark++;
    }
    const st = await stat(file);
    rows.push({
      src: rel(file),
      w: info.width,
      h: info.height,
      bytes: st.size,
      avg: Number((sum / n).toFixed(1)),
      darkShare: Number((dark / n).toFixed(2)),
    });
  } catch (error) {
    rows.push({ src: rel(file), error: String(error) });
  }
}

const dark = rows.filter((r) => r.avg != null && r.avg < 42).sort((a, b) => a.avg - b.avg);
const tiny = rows.filter((r) => r.w && r.w < 400).sort((a, b) => a.w - b.w);
const broken = rows.filter((r) => r.error);
const summary = {
  files: rows.length,
  broken: broken.slice(0, 20),
  darkCount: dark.length,
  darkest: dark.slice(0, 60),
  tinyCount: tiny.length,
  tiny: tiny.slice(0, 40),
};
console.log(JSON.stringify(summary, null, 2));
await (await import("node:fs/promises")).writeFile("/tmp/public-image-scan.json", JSON.stringify({ summary, rows }, null, 2));
