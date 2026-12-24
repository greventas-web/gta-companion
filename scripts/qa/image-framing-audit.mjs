import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const base = process.env.BASE_URL || "http://127.0.0.1:3000";
const outDir = process.env.QA_OUT || "/tmp/framing-before";
const THRESHOLD = 0.12;

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const routes = [
  "/",
  "/vehicles",
  "/vehicles/grotti-cheetah-1995",
  "/vehicles/pegassi-vitello",
  "/vehicles/albany-buccaneer-65",
  "/vehicles/vapid-dominator",
  "/weapons",
  "/weapons/hawk-little-morgan",
  "/weapons/arras-flasher-flare-gun",
  "/weapons/baseball-bat",
  "/weapons/sledgehammer",
  "/guides",
  "/guides/hidden-cars",
  "/guides/best-early-guns",
  "/guides/combat-and-weapons",
  "/guides/properties-and-garages",
  "/guides/fastest-cars",
  "/properties",
  "/properties/jasons-place",
  "/properties/port-gellhorn-station-garage",
  "/properties/mitchell-auto-center",
  "/partners",
  "/updates",
  "/map",
  "/news",
  "/activities",
  "/activities/jet-skis",
  "/animals",
  "/animals/feral-cat",
  "/vehicles/nagasaki-hung-carbon-rs",
  "/vehicles/canis-gunrunner-kamacho",
  "/vehicles/andrew-nodes-thrax",
  "/vehicles/honeycomb-emerus",
  "/vehicles/bloodbath-phoenix",
  "/vehicles/grotti-carbonizzare",
  "/weapons/girardi-es9",
  "/characters",
  "/characters/jason-duval",
  "/activities/basketball",
  "/phone",
  "/phone/banking-app",
  "/brands",
  "/news/gta-vi-launch-trailer",
  "/map?pin=vehicle:canis-gunrunner-kamacho:spawn",
  "/collectibles",
  "/collectibles/waink-locations",
  "/where-to-find",
  "/where-to-find/garages",
  "/clothing",
  "/clothing/vice-city-style",
  "/radio",
  "/stores",
  "/businesses",
  "/locations",
  "/challenges",
  "/trophies",
  "/media",
  "/guides/photo-studio",
  "/manufacturers/grotti",
  "/app",
  "/girlypop",
  "/gta-6-apps",
  "/community",
];

function fileSafe(route) {
  const clean = route.replace(/^\//, "").replaceAll("/", "__").replaceAll("?", "_").replaceAll(":", "-").replaceAll("=", "-");
  return (route === "/" ? "home" : clean) + ".png";
}

async function waitForImages(page) {
  await page.evaluate(async () => {
    const pending = [...document.images].filter((img) => !img.complete);
    await Promise.race([
      Promise.all(
        pending.map(
          (img) =>
            new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
            }),
        ),
      ),
      new Promise((resolve) => setTimeout(resolve, 5000)),
    ]);
  });
}

async function scrollPage(page) {
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    const height = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += Math.max(500, window.innerHeight * 0.9)) {
      window.scrollTo(0, y);
      await delay(60);
    }
    window.scrollTo(0, 0);
    await delay(80);
  });
}

async function inspectImages(page) {
  return page.evaluate((threshold) => {
    const issues = [];
    const images = [...document.images];
    for (const img of images) {
      const style = getComputedStyle(img);
      if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) continue;
      const rect = img.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) continue;

      const src = img.currentSrc || img.src;
      const naturalW = img.naturalWidth;
      const naturalH = img.naturalHeight;
      const objectFit = style.objectFit;
      const objectPosition = style.objectPosition;

      if (img.complete && naturalW === 0 && !src.startsWith("data:")) {
        issues.push({
          type: "broken",
          src: src.replace(location.origin, ""),
          alt: img.alt,
          rendered: { w: Math.round(rect.width), h: Math.round(rect.height) },
        });
        continue;
      }
      if (!naturalW || !naturalH) continue;

      const naturalRatio = naturalW / naturalH;
      const renderedRatio = rect.width / rect.height;
      const mismatch = Math.abs(naturalRatio - renderedRatio) / naturalRatio;
      const clips = objectFit === "cover" || objectFit === "none";

      if (clips && mismatch > threshold) {
        issues.push({
          type: "crop",
          src: src.replace(location.origin, ""),
          alt: img.alt,
          objectFit,
          objectPosition,
          natural: `${naturalW}x${naturalH}`,
          naturalRatio: Number(naturalRatio.toFixed(3)),
          rendered: `${Math.round(rect.width)}x${Math.round(rect.height)}`,
          renderedRatio: Number(renderedRatio.toFixed(3)),
          mismatchPct: Number((mismatch * 100).toFixed(1)),
          className: String(img.className).slice(0, 180),
        });
      }
    }
    return {
      imageCount: images.length,
      issues,
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 2,
    };
  }, THRESHOLD);
}

async function openMapPhoto(page) {
  const buttons = page.locator("button");
  const count = await buttons.count();
  for (let i = 0; i < Math.min(count, 40); i++) {
    const label = ((await buttons.nth(i).innerText().catch(() => "")) || "").trim();
    if (/vice city|jason|garage|stunt/i.test(label)) {
      try {
        await buttons.nth(i).click({ timeout: 1000 });
        await page.waitForTimeout(400);
        if (await page.locator("article img").count()) return true;
      } catch {
        // continue
      }
    }
  }
  const map = page.locator(".leaflet-container").first();
  try {
    const box = await map.boundingBox();
    if (box) {
      await page.mouse.click(box.x + box.width * 0.55, box.y + box.height * 0.48);
      await page.waitForTimeout(600);
    }
  } catch {
    // ignore
  }
  return (await page.locator("article img").count()) > 0;
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch();
  const report = { base, threshold: THRESHOLD, pages: [] };

  for (const viewport of viewports) {
    const dir = path.join(outDir, viewport.name);
    await mkdir(dir, { recursive: true });
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });
    await context.addCookies([
      {
        name: "gta_consent",
        value: "v1:0:0",
        url: base,
      },
    ]);
    const page = await context.newPage();

    for (const route of routes) {
      const url = `${base}${route}`;
      let status = 0;
      try {
        const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 120000 });
        status = response?.status() ?? 0;
        await page.waitForTimeout(350);
        const notNow = page.getByRole("button", { name: /not now/i });
        if (await notNow.count()) await notNow.click({ timeout: 1000 }).catch(() => {});
        await scrollPage(page);
        await waitForImages(page);
      } catch (error) {
        report.pages.push({ route, viewport: viewport.name, error: String(error) });
        console.log(`FAIL ${viewport.name} ${route} ${error}`);
        continue;
      }

      if (route === "/map" || route.startsWith("/map?")) {
        await openMapPhoto(page);
        await waitForImages(page);
      }

      const info = await inspectImages(page);
      await page.screenshot({ path: path.join(dir, fileSafe(route)), fullPage: false });

      if (["/vehicles", "/weapons", "/guides", "/properties", "/"].includes(route)) {
        await page.evaluate(() => window.scrollTo(0, Math.min(900, document.body.scrollHeight / 3)));
        await page.waitForTimeout(200);
        await page.screenshot({
          path: path.join(dir, fileSafe(route).replace(".png", "__cards.png")),
          fullPage: false,
        });
        await page.evaluate(() => window.scrollTo(0, 0));
      }

      if (route === "/") {
        try {
          const notNow = page.getByRole("button", { name: /not now/i });
          if (await notNow.count()) await notNow.click({ timeout: 1000 }).catch(() => {});
          await page.getByRole("button", { name: /open search/i }).click({ timeout: 3000 });
          await page.getByRole("searchbox", { name: /search gta companion/i }).fill("cheetah");
          await page.waitForTimeout(500);
          await waitForImages(page);
          const searchInfo = await inspectImages(page);
          info.imageCount += searchInfo.imageCount;
          info.issues.push(...searchInfo.issues);
          info.overflowX = info.overflowX || searchInfo.overflowX;
          await page.screenshot({ path: path.join(dir, "home__search.png"), fullPage: false });
          await page.keyboard.press("Escape").catch(() => {});
        } catch {
          // Search overlay is optional for the crop scan; listing pages still cover catalog cards.
        }
      }

      report.pages.push({
        route,
        viewport: viewport.name,
        status,
        ...info,
      });
      const crops = info.issues.filter((i) => i.type === "crop").length;
      const broken = info.issues.filter((i) => i.type === "broken").length;
      console.log(`${viewport.name} ${route} images=${info.imageCount} crops=${crops} broken=${broken}`);
    }
    await context.close();
  }

  await browser.close();
  await writeFile(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));

  const crops = [];
  const broken = [];
  for (const page of report.pages) {
    for (const issue of page.issues || []) {
      const row = { viewport: page.viewport, route: page.route, ...issue };
      if (issue.type === "crop") crops.push(row);
      if (issue.type === "broken") broken.push(row);
    }
  }
  const byRoute = {};
  for (const crop of crops) {
    const key = `${crop.viewport} ${crop.route}`;
    byRoute[key] = (byRoute[key] || 0) + 1;
  }
  const worst = [...crops].sort((a, b) => (b.mismatchPct || 0) - (a.mismatchPct || 0)).slice(0, 50);
  console.log(
    JSON.stringify(
      {
        pages: report.pages.length,
        cropCount: crops.length,
        brokenCount: broken.length,
        byRoute,
        worst,
        broken: broken.slice(0, 25),
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
