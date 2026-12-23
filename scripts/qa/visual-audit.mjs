import { chromium } from "playwright";
import { mkdir, writeFile, readdir } from "node:fs/promises";
import path from "node:path";

const base = process.env.BASE_URL || "http://127.0.0.1:3000";
const outDir = process.env.QA_OUT || "/tmp/qa-before";
const widths = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const staticRoutes = [
  "/",
  "/about",
  "/activities",
  "/ammu-nation-locations",
  "/animals",
  "/app",
  "/brands",
  "/businesses",
  "/challenges",
  "/characters",
  "/cheats",
  "/checklist",
  "/clothing",
  "/collectibles",
  "/community",
  "/community/admin",
  "/contact",
  "/cookies",
  "/dashboard",
  "/delete-account",
  "/editorial",
  "/faq",
  "/fastest-cars",
  "/favorites",
  "/girlypop",
  "/gta-6-apps",
  "/guides",
  "/how-long-is-gta-6",
  "/image-credits",
  "/launch",
  "/locations",
  "/login",
  "/manufacturers",
  "/map",
  "/map/admin",
  "/map-locations",
  "/media",
  "/missions",
  "/news",
  "/partners",
  "/phone",
  "/privacy",
  "/pro",
  "/profile",
  "/properties",
  "/radio",
  "/refunds",
  "/register",
  "/search",
  "/settings",
  "/shooting-ranges",
  "/stores",
  "/terms",
  "/timeline",
  "/trophies",
  "/updates",
  "/vehicles",
  "/wanted-system",
  "/weapons",
  "/where-to-find",
];

const detailRoutes = [
  "/characters/jason-duval",
  "/characters/lucia-caminos",
  "/locations/vice-city",
  "/locations/leonida-keys",
  "/weapons/hawk-little-morgan",
  "/weapons/girardi-es9",
  "/news/gta-vi-christmas-update-snow-key-lento-house",
  "/news/gta-vi-update-1-003-001",
  "/activities/basketball",
  "/animals/american-alligator",
  "/phone/camera",
  "/properties/jasons-place",
  "/trophies/vice-got-a-price",
  "/where-to-find/clothing-stores",
  "/where-to-find/clothing-stores/vice-city",
  "/collectibles/knife-flights",
  "/missions/lab-fees",
  "/vehicles/grotti-cheetah-1995",
  "/brands/ammu-nation",
  "/businesses/fleeca",
  "/stores/ammu-nation",
  "/clothing/jason-default",
  "/manufacturers/grotti",
  "/challenges/story",
  "/ammu-nation-locations/vice-city",
  "/map-locations/vice-city",
  "/fastest-cars/grotti-cheetah-1995",
  "/community/p/missing",
  "/community/u/missing",
  "/this-page-does-not-exist",
];

async function guideRoutes() {
  const dir = "/agent/repos/gta-companion/src/data/launch/long-guides";
  const files = await readdir(dir);
  const slugs = new Set();
  const { readFile } = await import("node:fs/promises");
  for (const file of files) {
    if (!file.endsWith(".ts")) continue;
    const text = await readFile(path.join(dir, file), "utf8");
    for (const match of text.matchAll(/slug:\s*"([^"]+)"/g)) slugs.add(match[1]);
  }
  return [...slugs].sort().map((slug) => `/guides/${slug}`);
}

function fileName(route) {
  return (route === "/" ? "home" : route.replace(/^\//, "").replaceAll("/", "__")) + ".png";
}

async function inspect(page) {
  return page.evaluate(() => {
    const images = [...document.images].map((img) => ({
      src: img.currentSrc || img.src,
      alt: img.alt,
      w: img.naturalWidth,
      h: img.naturalHeight,
      complete: img.complete,
    }));
    const broken = images.filter((img) => img.complete && img.w === 0 && !img.src.includes("data:"));
    const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
    const lastUpdated = [...document.querySelectorAll("time, p, span")]
      .map((el) => el.textContent || "")
      .filter((text) => /Last updated/i.test(text))
      .slice(0, 4);
    const hero = document.querySelector("header img, section img");
    const heroInfo = hero
      ? {
          src: hero.currentSrc || hero.src,
          objectPosition: getComputedStyle(hero).objectPosition,
          objectFit: getComputedStyle(hero).objectFit,
          box: hero.getBoundingClientRect(),
        }
      : null;
    const h1 = document.querySelector("h1")?.textContent?.trim() || "";
    return {
      title: document.title,
      h1,
      overflow,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      broken,
      imageCount: images.length,
      lastUpdated,
      hero: heroInfo
        ? {
            src: heroInfo.src,
            objectPosition: heroInfo.objectPosition,
            objectFit: heroInfo.objectFit,
            width: Math.round(heroInfo.box.width),
            height: Math.round(heroInfo.box.height),
          }
        : null,
    };
  });
}

async function main() {
  const guides = await guideRoutes();
  const routes = [...new Set([...staticRoutes, ...guides, ...detailRoutes])];
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch();
  const report = { base, routes: routes.length, pages: [] };

  for (const viewport of widths) {
    const dir = path.join(outDir, viewport.name);
    await mkdir(dir, { recursive: true });
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    for (const [index, route] of routes.entries()) {
      errors.length = 0;
      const url = `${base}${route}`;
      let status = 0;
      try {
        const response = await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
        status = response?.status() ?? 0;
      } catch (error) {
        report.pages.push({ route, viewport: viewport.name, error: String(error) });
        continue;
      }
      await page.waitForTimeout(250);
      await page.evaluate(async () => {
        const pending = [...document.images].filter((img) => !img.complete);
        await Promise.race([
          Promise.all(pending.map((img) => new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          }))),
          new Promise((resolve) => setTimeout(resolve, 2500)),
        ]);
      });
      const info = await inspect(page);
      const shot = path.join(dir, fileName(route));
      await page.screenshot({ path: shot, fullPage: false });
      report.pages.push({
        route,
        viewport: viewport.name,
        status,
        screenshot: shot,
        consoleErrors: [...errors].slice(0, 8),
        ...info,
      });
      if (index % 20 === 0) console.log(`${viewport.name} ${index + 1}/${routes.length} ${route}`);
    }
    await context.close();
  }

  await browser.close();
  await writeFile(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));
  const issues = report.pages.filter((page) =>
    page.error ||
    (page.status && page.status >= 400 && !["/this-page-does-not-exist", "/community/p/missing", "/community/u/missing", "/fastest-cars/grotti-cheetah-1995", "/map-locations/vice-city", "/clothing/jason-default", "/challenges/story", "/phone/camera", "/properties/jasons-place", "/stores/ammu-nation", "/businesses/fleeca", "/brands/ammu-nation", "/missions/lab-fees", "/collectibles/knife-flights", "/where-to-find/clothing-stores/vice-city", "/activities/basketball"].includes(page.route)) ||
    page.overflow ||
    (page.broken && page.broken.length) ||
    (page.consoleErrors && page.consoleErrors.length)
  );
  console.log(JSON.stringify({
    routes: routes.length,
    pages: report.pages.length,
    issues: issues.length,
    overflow: report.pages.filter((p) => p.overflow).map((p) => `${p.viewport} ${p.route}`),
    broken: report.pages.filter((p) => p.broken?.length).map((p) => `${p.viewport} ${p.route} ${p.broken.map((b) => b.src).join(",")}`),
    stale: [...new Set(report.pages.flatMap((p) => (p.lastUpdated || []).map((t) => `${p.route}: ${t.trim()}`)))].filter((t) => /November|December 1,|December 2,|December 3,|December 8,/.test(t)).slice(0, 80),
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
