import { businesses } from "@/data/businesses";
import { locations } from "@/data/locations";
import { properties } from "@/data/properties";
import { stores } from "@/data/stores";
import { vehicles } from "@/data/vehicles";
import { weapons } from "@/data/weapons";
import { locationPhoto } from "@/lib/images/locationPhotos";
import { shotsFor } from "@/lib/vehicles/photos";
import { extraPages } from "@/src/data/launch/expansion";
import { topUniqueWeaponVariants } from "@/src/data/weapons/unique-variants";

export type GuideItemCard = {
  href: string;
  title: string;
  image: string;
  imageAlt: string;
  line?: string;
  kind: "weapon" | "vehicle" | "location" | "business" | "store" | "property";
};

type CatalogItem = GuideItemCard & { aliases: string[] };

const SKIP_ALIASES = new Set(["vice city", "leonida", "leonida keys", "gta 6", "gta vi"]);

function normalize(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9.]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function usableAlias(alias: string) {
  const value = normalize(alias);
  if (!value || SKIP_ALIASES.has(value)) return false;
  if (value.length >= 5) return true;
  return /[0-9-]/.test(value) && value.length >= 4;
}

function shortWeaponName(name: string, manufacturer: string) {
  const maker = manufacturer.trim();
  if (!maker || /^(not named|not shown|unknown)$/i.test(maker)) return name;
  const stripped = name.replace(new RegExp(`^${maker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+`, "i"), "").trim();
  return stripped && stripped !== name ? stripped : name;
}

function vehicleShortAlias(name: string, manufacturer: string) {
  const maker = manufacturer.trim();
  if (!maker) return "";
  const stripped = name.replace(new RegExp(`^${maker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+`, "i"), "").trim();
  if (!stripped || stripped === name) return "";
  // Short model names like "Maverick" also appear as ordinary words in guides.
  if (stripped.length >= 10 || /[0-9-]/.test(stripped)) return stripped;
  if (stripped.length >= 5) {
    const needle = stripped.toLowerCase();
    const hits = vehicles.filter((vehicle) => vehicle.status === "Confirmed" && vehicle.name.toLowerCase().includes(needle));
    if (hits.length === 1) return stripped;
  }
  return "";
}

function vehicleGuideAliases(slug: string): string[] {
  const extras: Record<string, string[]> = {
    "spiderweb-coquette": ["Invetero Spiderweb Coquette", "Spiderweb Coquette"],
    "applesauce-bobcat": ["Declasse Applesauce Bobcat", "Applesauce Bobcat"],
    "declasse-vamos-74": ["Declasse Vamos", "Vamos"],
    "vanessas-growler": ["Vanessa's Pfister Growler", "Vanessa's Growler", "Pfister Growler"],
    "cheetah-1010": ["1010 Cheetah", "Cheetah 1010"],
    "maibatsu-penumbra-ff-97": ["Maibatsu '97 Penumbra FF", "Penumbra FF", "'97 Penumbra FF"],
    "pegassi-infernus-96": ["Pegassi Infernus", "Infernus"],
    "lustrous-toros": ["Pegassi Lustrous Toros", "Lustrous Toros"],
    "gold-rush-tempesta": ["Pegassi Gold Rush Tempesta", "Gold Rush Tempesta"],
    "gold-rope-infernus": ["Pegassi Gold Rope Infernus", "Gold Rope Infernus"],
    "gilded-dubsta": ["Benefactor Gilded Dubsta", "Gilded Dubsta"],
    "schyster-deviant-72": ["'72 Deviant", "Deviant"],
    "sirius-transgressor-67": ["'67 Transgressor", "Transgressor"],
    "reynolds-kit-car": ["Reynolds Kit Car"],
    "revival-kit-car": ["Revival Kit Car"],
    "canis-gunrunner-kamacho": ["Gunrunner Kamacho", "Kamacho"],
    "truffade-thrax": ["Truffade Thrax", "Thrax"],
    "progen-emerus": ["Progen Emerus", "Emerus"],
    "pegassi-vitello": ["Pegassi Vitello", "Vitello"],
    "pfister-comet-s2": ["Pfister Comet S2", "Comet S2"],
    "bravado-gauntlet-hellfire": ["Bravado Gauntlet Hellfire", "Gauntlet Hellfire", "Hellfire"],
    "andrew-nodes-thrax": ["Andrew Node's Thrax", "Andrew Nodes Thrax"],
    "pegassi-zorrusso": ["Granforma Zorrusso", "Pegassi Zorrusso", "Zorrusso"],
  };
  return extras[slug] ?? [];
}

function uniqueAliases(): { alias: string; slug: string }[] {
  const byBase = new Map(weapons.map((weapon) => [normalize(weapon.name), weapon.slug]));
  const extras: { alias: string; slug: string }[] = [
    { alias: "Assassin Nipper .38", slug: "scorpio-nipper-38" },
    { alias: "Assassin Nipper", slug: "scorpio-nipper-38" },
    { alias: "Smuggler Gorse 425", slug: "fortune-son-gorse-425" },
    { alias: "Hellspawn Comshot 12", slug: "goodwin-comshot-12" },
    { alias: "Hellspawn shotgun", slug: "goodwin-comshot-12" },
    { alias: "Black Eagle Import Kalinga", slug: "fairview-kalinga-50" },
    { alias: "Black Eagle Kalinga", slug: "fairview-kalinga-50" },
    { alias: "Conspiracist", slug: "zhang-wu-type-9" },
    { alias: "Mediator", slug: "hawk-little-mediator" },
    { alias: "Moreland 850", slug: "fortune-son-moreland-850" },
    { alias: "Gorse 425", slug: "fortune-son-gorse-425" },
    { alias: "SM-69", slug: "shrewsbury-sm-69" },
    { alias: "H-AT", slug: "hauners-h-at" },
    { alias: "Comshot 12", slug: "goodwin-comshot-12" },
    { alias: "W-14", slug: "wortham-w-14" },
    { alias: "FF-SR", slug: "fairview-ff-sr" },
    { alias: "FF-50", slug: "fairview-ff-50" },
    { alias: "Unpacked Comshot 12", slug: "goodwin-comshot-12" },
    { alias: "Gun Nut SMS-01", slug: "shrewsbury-sms-01" },
    { alias: "Cruel Huntsman's SM-69", slug: "shrewsbury-sm-69" },
    { alias: "Cruel Huntsman SM-69", slug: "shrewsbury-sm-69" },
    { alias: "Swamp Bait Akulus", slug: "scorpio-akulus" },
    { alias: "Drug Mule KZ-59", slug: "kozlov-kz-59" },
    { alias: "Turnt Nipper .38", slug: "scorpio-nipper-38" },
    { alias: "Convict Kalinga .50", slug: "fairview-kalinga-50" },
    { alias: "Hunter's Laird 350", slug: "fortune-son-laird-350" },
    { alias: "Kingfishers W-22", slug: "wortham-w-22" },
    { alias: "Donnie's Hawk & Little .38", slug: "hawk-little-38" },
    { alias: "Cursed Knife", slug: "combat-knife" },
    { alias: "Island Poacher FF-50", slug: "fairview-ff-50" },
    { alias: "Crabshack VF5", slug: "vom-feuer-vf5" },
    { alias: "Shrewsbury SM-69", slug: "shrewsbury-sm-69" },
  ];

  for (const variant of topUniqueWeaponVariants) {
    const base =
      byBase.get(normalize(variant.baseGun)) ??
      weapons.find((weapon) => normalize(weapon.name).includes(normalize(variant.baseGun)))?.slug;
    if (base) extras.push({ alias: variant.name, slug: base });
  }
  return extras;
}

function catalog(): CatalogItem[] {
  const items: CatalogItem[] = [];

  for (const weapon of weapons) {
    if (!weapon.image) continue;
    const aliases = [weapon.name, shortWeaponName(weapon.name, weapon.manufacturer)];
    items.push({
      href: `/weapons/${weapon.slug}`,
      title: weapon.name,
      image: weapon.image,
      imageAlt: weapon.imageAlt || weapon.name,
      line: [weapon.category, weapon.price].filter(Boolean).join(" · "),
      kind: "weapon",
      aliases,
    });
  }

  const weaponBySlug = new Map(items.filter((item) => item.kind === "weapon").map((item) => [item.href, item]));
  for (const extra of uniqueAliases()) {
    const item = weaponBySlug.get(`/weapons/${extra.slug}`);
    if (item) item.aliases.push(extra.alias);
  }

  for (const vehicle of vehicles) {
    if (vehicle.status !== "Confirmed") continue;
    const shot = shotsFor(vehicle.slug)[0];
    const image = shot?.src || vehicle.image;
    if (!image) continue;
    items.push({
      href: `/vehicles/${vehicle.slug}`,
      title: vehicle.name,
      image,
      imageAlt: shot?.alt || vehicle.name,
      line: vehicle.category,
      kind: "vehicle",
      aliases: [vehicle.name, vehicleShortAlias(vehicle.name, vehicle.manufacturer), ...vehicleGuideAliases(vehicle.slug)].filter(Boolean) as string[],
    });
  }

  for (const location of locations) {
    const photo = locationPhoto(location.slug);
    const image = photo?.src || location.image;
    if (!image) continue;
    items.push({
      href: `/locations/${location.slug}`,
      title: location.name,
      image,
      imageAlt: photo?.alt || location.name,
      line: location.type,
      kind: "location",
      aliases: [location.name],
    });
  }

  for (const extra of extraPages("locations")) {
    const photo = locationPhoto(extra.slug);
    const image = extra.image || photo?.src;
    if (!image) continue;
    items.push({
      href: `/locations/${extra.slug}`,
      title: extra.name,
      image,
      imageAlt: extra.imageAlt || photo?.alt || extra.name,
      line: extra.meta || extra.group,
      kind: "location",
      aliases: [extra.name],
    });
  }

  for (const business of businesses) {
    if (!business.image) continue;
    items.push({
      href: `/businesses/${business.slug}`,
      title: business.name,
      image: business.image,
      imageAlt: business.imageAlt || business.name,
      line: business.category,
      kind: "business",
      aliases: [business.name],
    });
  }

  for (const extra of extraPages("businesses")) {
    if (!extra.image) continue;
    items.push({
      href: `/businesses/${extra.slug}`,
      title: extra.name,
      image: extra.image,
      imageAlt: extra.imageAlt || extra.name,
      line: extra.meta || extra.group,
      kind: "business",
      aliases: [extra.name],
    });
  }

  for (const store of stores) {
    if (!store.image) continue;
    items.push({
      href: `/stores/${store.slug}`,
      title: store.name,
      image: store.image,
      imageAlt: store.imageAlt || store.name,
      line: store.typeLabel,
      kind: "store",
      aliases: [store.name],
    });
  }

  for (const property of properties) {
    if (!property.image) continue;
    items.push({
      href: `/properties/${property.slug}`,
      title: property.name,
      image: property.image,
      imageAlt: property.imageAlt || property.name,
      line: property.type,
      kind: "property",
      aliases: [property.name],
    });
  }

  return items;
}

let cached: { alias: string; item: CatalogItem }[] | null = null;

function aliasIndex() {
  if (cached) return cached;
  const seen = new Set<string>();
  const rows: { alias: string; item: CatalogItem }[] = [];
  for (const item of catalog()) {
    for (const raw of item.aliases) {
      if (!usableAlias(raw)) continue;
      const alias = normalize(raw);
      const key = `${item.href}|${alias}`;
      if (seen.has(key)) continue;
      seen.add(key);
      rows.push({ alias, item });
    }
  }
  rows.sort((a, b) => b.alias.length - a.alias.length);
  cached = rows;
  return rows;
}

function sectionText(parts: Array<string | undefined>) {
  return normalize(parts.filter(Boolean).join(" \n "));
}

export function cardsForGuideText(text: string, limit = 18): GuideItemCard[] {
  const haystack = ` ${sectionText([text])} `;
  if (haystack.trim().length === 0) return [];

  const found: { index: number; item: CatalogItem }[] = [];
  const used = new Set<string>();
  const usedTitles = new Set<string>();

  for (const row of aliasIndex()) {
    const titleKey = normalize(row.item.title);
    if (used.has(row.item.href) || usedTitles.has(titleKey)) continue;
    const needle = ` ${row.alias} `;
    const index = haystack.indexOf(needle);
    if (index === -1) continue;
    used.add(row.item.href);
    usedTitles.add(titleKey);
    found.push({ index, item: row.item });
  }

  return found
    .sort((a, b) => a.index - b.index)
    .slice(0, limit)
    .map(({ item }) => ({
      href: item.href,
      title: item.title,
      image: item.image,
      imageAlt: item.imageAlt,
      line: item.line,
      kind: item.kind,
    }));
}

export function cardsForGuideSection(section: {
  heading: string;
  paragraphs: string[];
  steps?: string[];
  bullets?: string[];
  table?: { rows: string[][] };
}) {
  return cardsForGuideText(
    [
      section.heading,
      ...section.paragraphs,
      ...(section.steps ?? []),
      ...(section.bullets ?? []),
      ...(section.table?.rows.flat() ?? []),
    ].join("\n"),
  );
}
