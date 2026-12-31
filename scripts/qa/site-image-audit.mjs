import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const base = process.env.BASE_URL || "http://127.0.0.1:3000";
const outDir = process.env.QA_OUT || "/tmp/image-audit-before";

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const routes = [
  "/",
  "/vehicles",
  "/vehicles/cellerica-shamal",
  "/vehicles/dinka-flipside-enduro",
  "/vehicles/mosaic-dibnah",
  "/vehicles/maibatsu-blue-drake-penumbra",
  "/vehicles/interstate-ambulance",
  "/vehicles/hvy-bulldozer",
  "/vehicles/buckingham-cargobob",
  "/vehicles/vapid-murica-dominator",
  "/vehicles/dinka-donk-verus",
  "/vehicles/maibatsu-boomazoom",
  "/vehicles/gilded-dubsta",
  "/vehicles/ghosts-exposed-parkland",
  "/vehicles/vapid-stanier-g2-taxi",
  "/vehicles/pfister-comet-s2",
  "/vehicles/pegassi-vitello",
  "/vehicles/karin-contender",
  "/vehicles/vapid-shifter",
  "/weapons",
  "/weapons/hawk-little-morgan",
  "/weapons/vom-feuer-vf5",
  "/weapons/mason-keen-longshot",
  "/weapons/kozlov-kz-59",
  "/weapons/wortham-w-22",
  "/weapons/fairview-ff-sr",
  "/weapons/goodwin-lmg-6",
  "/weapons/hillinger-boomer",
  "/weapons/sticky-bomb",
  "/weapons/arras-bullhead-speargun",
  "/weapons/aluminum-bat",
  "/guides",
  "/guides/hidden-cars",
  "/guides/best-early-guns",
  "/guides/combat-and-weapons",
  "/guides/beginners-guide",
  "/guides/fastest-cars",
  "/collectibles",
  "/collectibles/card-sets",
  "/collectibles/stunt-jumps",
  "/collectibles/luxury-watches",
  "/collectibles/underwater-discoveries",
  "/collectibles/classic-car-parts",
  "/locations",
  "/locations/vice-city",
  "/characters",
  "/characters/jason-duval",
  "/characters/lucia-caminos",
  "/map",
  "/map?pin=vehicle:canis-gunrunner-kamacho:spawn",
  "/partners",
  "/updates",
  "/pro",
];

function fileSafe(route) {
  const clean = route.replace(/^\//, "").replaceAll("/", "__").replaceAll("?", "_").replaceAll(":", "-").replaceAll("=", "-");
  return (route === "/" ? "home" : clean) + ".png";
}

async function waitForImages(page) {
  await page.evaluate(async () => {
    const decodeOne = async (img) => {
      if (!img.complete) {
        await new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        });
      }
      if (img.decode) {
        try {
          await img.decode();
        } catch {}
      }
    };
    await Promise.race([
      Promise.all([...document.images].map(decodeOne)),
      new Promise((resolve) => setTimeout(resolve, 12000)),
    ]);
  });
}

async function scrollPage(page) {
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    const height = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    for (let y = 0; y < Math.min(height, 6000); y += Math.max(500, window.innerHeight * 0.9)) {
      window.scrollTo(0, y);
      await delay(50);
    }
    window.scrollTo(0, 0);
    await delay(80);
  });
}

async function inspect(page) {
  return page.evaluate(async () => {
    const issues = [];
    const images = [...document.images];
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    function luminanceOf(img) {
      if (!ctx || !img.naturalWidth || !img.naturalHeight) return null;
      const w = 48;
      const h = Math.max(1, Math.round((img.naturalHeight / img.naturalWidth) * 48));
      canvas.width = w;
      canvas.height = h;
      try {
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        let sum = 0;
        let n = 0;
        let dark = 0;
        for (let i = 0; i < data.length; i += 4) {
          const y = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
          sum += y;
          n++;
          if (y < 40) dark++;
        }
        return { avg: sum / n, darkShare: dark / n };
      } catch {
        return null;
      }
    }

    for (const img of images) {
      const style = getComputedStyle(img);
      if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) continue;
      const rect = img.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) continue;
      const src = (img.currentSrc || img.src).replace(location.origin, "");
      const naturalW = img.naturalWidth;
      const naturalH = img.naturalHeight;
      const objectFit = style.objectFit;
      const objectPosition = style.objectPosition;
      const filter = style.filter;
      const opacity = Number(style.opacity);

      if (img.complete && naturalW === 0 && !src.startsWith("data:")) {
        issues.push({ type: "broken", src, alt: img.alt, rendered: { w: Math.round(rect.width), h: Math.round(rect.height) } });
        continue;
      }
      if (!naturalW || !naturalH) continue;

      const naturalRatio = naturalW / naturalH;
      const renderedRatio = rect.width / rect.height;
      const mismatch = Math.abs(naturalRatio - renderedRatio) / naturalRatio;
      const clips = objectFit === "cover" || objectFit === "none";
      const stretched = objectFit === "fill" && mismatch > 0.08;
      const lum = luminanceOf(img);
      const isHero = rect.width > window.innerWidth * 0.55 && rect.height > 160;
      const isCard = rect.width >= 120 && rect.height >= 70;

      if (clips && mismatch > 0.18) {
        issues.push({
          type: "crop",
          src,
          alt: img.alt,
          objectFit,
          objectPosition,
          natural: `${naturalW}x${naturalH}`,
          rendered: `${Math.round(rect.width)}x${Math.round(rect.height)}`,
          mismatchPct: Number((mismatch * 100).toFixed(1)),
        });
      }
      if (stretched) {
        issues.push({ type: "stretched", src, alt: img.alt, objectFit, mismatchPct: Number((mismatch * 100).toFixed(1)) });
      }
      if (naturalW < 320 && rect.width > 180) {
        issues.push({ type: "lowres", src, alt: img.alt, natural: `${naturalW}x${naturalH}`, renderedW: Math.round(rect.width) });
      }
      if (lum && (isHero || isCard) && lum.avg < 48) {
        issues.push({
          type: "dark",
          src,
          alt: img.alt,
          avg: Number(lum.avg.toFixed(1)),
          darkShare: Number(lum.darkShare.toFixed(2)),
          hero: isHero,
          rendered: `${Math.round(rect.width)}x${Math.round(rect.height)}`,
        });
      }
      if (filter && filter !== "none" && /brightness\((0?\.\d+|0)\)/.test(filter)) {
        issues.push({ type: "dim-filter", src, filter });
      }
      if (opacity < 0.85 && opacity > 0) {
        issues.push({ type: "low-opacity", src, opacity });
      }
    }

    const overlays = [...document.querySelectorAll("div, span")].filter((el) => {
      const s = getComputedStyle(el);
      if (s.position !== "absolute" && s.position !== "fixed") return false;
      const r = el.getBoundingClientRect();
      if (r.width < window.innerWidth * 0.4 || r.height < 80) return false;
      const bg = s.backgroundImage + " " + s.backgroundColor;
      return /rgba?\(|gradient/.test(bg) && (Number(s.opacity) > 0.15);
    }).slice(0, 12).map((el) => {
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        className: String(el.className).slice(0, 160),
        bg: (s.backgroundImage || s.backgroundColor).slice(0, 180),
        opacity: s.opacity,
        box: { w: Math.round(r.width), h: Math.round(r.height) },
      };
    });

    const overflowX = document.documentElement.scrollWidth > window.innerWidth + 2;
    const overlapping = [];
    const headings = [...document.querySelectorAll("h1, h2, h3")];
    for (const h of headings) {
      const hr = h.getBoundingClientRect();
      if (hr.width < 8) continue;
      for (const img of images) {
        const ir = img.getBoundingClientRect();
        if (ir.width < 40) continue;
        const overlap = !(hr.right < ir.left || hr.left > ir.right || hr.bottom < ir.top || hr.top > ir.bottom);
        if (overlap && hr.top < ir.bottom && hr.bottom > ir.top) {
          const area = Math.max(0, Math.min(hr.right, ir.right) - Math.max(hr.left, ir.left)) *
            Math.max(0, Math.min(hr.bottom, ir.bottom) - Math.max(hr.top, ir.top));
          if (area > 400) overlapping.push({ text: (h.textContent || "").slice(0, 60), src: (img.currentSrc || img.src).replace(location.origin, "") });
        }
      }
    }

    return {
      imageCount: images.length,
      issues,
      overlays,
      overflowX,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overlapping: overlapping.slice(0, 8),
      h1: document.querySelector("h1")?.textContent?.trim() || "",
      partnersNav: [...document.querySelectorAll("a")].some((a) => /partners/i.test(a.textContent || "") && a.getAttribute("href") === "/partners"),
    };
  });
}

async function openMapPhoto(page) {
  const pinButtons = page.locator("button, [role='button']");
  const count = await pinButtons.count();
  for (let i = 0; i < Math.min(count, 50); i++) {
    const label = ((await pinButtons.nth(i).innerText().catch(() => "")) || "").trim();
    if (/vice city|jason|garage|stunt|watch|scoop/i.test(label)) {
      try {
        await pinButtons.nth(i).click({ timeout: 800 });
        await page.waitForTimeout(400);
        if (await page.locator("article img").count()) return true;
      } catch {}
    }
  }
  const map = page.locator(".leaflet-container, canvas, [class*='map']").first();
  try {
    const box = await map.boundingBox();
    if (box) {
      await page.mouse.click(box.x + box.width * 0.55, box.y + box.height * 0.48);
      await page.waitForTimeout(700);
    }
  } catch {}
  const markers = page.locator(".leaflet-marker-icon, [data-pin], button[aria-label*='pin' i]");
  const mcount = await markers.count();
  for (let i = 0; i < Math.min(mcount, 12); i++) {
    try {
      await markers.nth(i).click({ timeout: 800, force: true });
      await page.waitForTimeout(400);
      if (await page.locator("article img").count()) return true;
    } catch {}
  }
  return (await page.locator("article img").count()) > 0;
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch();
  const report = { base, pages: [] };

  for (const viewport of viewports) {
    const dir = path.join(outDir, viewport.name);
    await mkdir(dir, { recursive: true });
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });
    await context.addCookies([{ name: "gta_consent", value: "v1:0:0", url: base }]);
    const page = await context.newPage();
    const failed = [];
    page.on("response", (res) => {
      const url = res.url();
      if (res.status() >= 400 && /\.(webp|png|jpe?g|gif|avif|svg)(\?|$)/i.test(url)) {
        failed.push({ status: res.status(), url: url.replace(base, "") });
      }
    });

    for (const route of routes) {
      failed.length = 0;
      const url = `${base}${route}`;
      let status = 0;
      try {
        const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
        status = response?.status() ?? 0;
        await page.waitForTimeout(400);
        const notNow = page.getByRole("button", { name: /not now/i });
        if (await notNow.count()) await notNow.click({ timeout: 1000 }).catch(() => {});
        await scrollPage(page);
        await waitForImages(page);
      } catch (error) {
        report.pages.push({ route, viewport: viewport.name, error: String(error) });
        console.log(`FAIL ${viewport.name} ${route} ${error}`);
        continue;
      }

      let mapCard = false;
      if (route === "/map" || route.startsWith("/map?")) {
        mapCard = await openMapPhoto(page);
        await waitForImages(page);
        await page.screenshot({ path: path.join(dir, fileSafe(route).replace(".png", "__popup.png")), fullPage: false });
      }

      const info = await inspect(page);
      await page.screenshot({ path: path.join(dir, fileSafe(route)), fullPage: false });

      if (["/", "/vehicles", "/weapons", "/guides", "/collectibles", "/characters", "/locations"].includes(route)) {
        await page.evaluate(() => window.scrollTo(0, Math.min(980, document.body.scrollHeight / 3)));
        await page.waitForTimeout(180);
        await page.screenshot({ path: path.join(dir, fileSafe(route).replace(".png", "__cards.png")), fullPage: false });
        await page.evaluate(() => window.scrollTo(0, 0));
      }

      report.pages.push({
        route,
        viewport: viewport.name,
        status,
        mapCard,
        failedImages: [...failed],
        ...info,
      });
      const crops = info.issues.filter((i) => i.type === "crop").length;
      const broken = info.issues.filter((i) => i.type === "broken").length;
      const dark = info.issues.filter((i) => i.type === "dark").length;
      console.log(`${viewport.name} ${route} status=${status} images=${info.imageCount} crops=${crops} broken=${broken} dark=${dark} overflow=${info.overflowX} mapCard=${mapCard}`);
    }
    await context.close();
  }

  await browser.close();
  await writeFile(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));

  const all = [];
  for (const page of report.pages) {
    for (const issue of page.issues || []) all.push({ viewport: page.viewport, route: page.route, ...issue });
  }
  const summary = {
    pages: report.pages.length,
    errors: report.pages.filter((p) => p.error).map((p) => `${p.viewport} ${p.route}: ${p.error}`),
    badStatus: report.pages.filter((p) => p.status && p.status >= 400).map((p) => `${p.viewport} ${p.route} ${p.status}`),
    overflow: report.pages.filter((p) => p.overflowX).map((p) => `${p.viewport} ${p.route}`),
    broken: all.filter((i) => i.type === "broken"),
    dark: all.filter((i) => i.type === "dark").sort((a, b) => a.avg - b.avg).slice(0, 80),
    crop: all.filter((i) => i.type === "crop").sort((a, b) => b.mismatchPct - a.mismatchPct).slice(0, 80),
    lowres: all.filter((i) => i.type === "lowres").slice(0, 40),
    stretched: all.filter((i) => i.type === "stretched").slice(0, 40),
    overlap: report.pages.filter((p) => p.overlapping?.length).map((p) => ({ route: p.route, viewport: p.viewport, overlapping: p.overlapping })),
    failedImages: [...new Set(report.pages.flatMap((p) => (p.failedImages || []).map((f) => `${f.status} ${f.url}`)))],
    mapCards: report.pages.filter((p) => p.route.startsWith("/map")).map((p) => `${p.viewport} ${p.route} card=${p.mapCard}`),
    partnersNavMissing: report.pages.filter((p) => p.partnersNav === false).map((p) => `${p.viewport} ${p.route}`),
    counts: {
      broken: all.filter((i) => i.type === "broken").length,
      dark: all.filter((i) => i.type === "dark").length,
      crop: all.filter((i) => i.type === "crop").length,
      lowres: all.filter((i) => i.type === "lowres").length,
      stretched: all.filter((i) => i.type === "stretched").length,
    },
  };
  await writeFile(path.join(outDir, "summary.json"), JSON.stringify(summary, null, 2));
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
