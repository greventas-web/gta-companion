import { vehicles } from "@/data/vehicles";
import { weapons } from "@/data/weapons";
import { shotsFor } from "@/lib/vehicles/photos";
import type { CompanionPin, PinPhoto } from "@/lib/map/model";
import { topUniqueWeaponVariants } from "@/src/data/weapons/unique-variants";

const PHOTO_SIZE = { width: 1280, height: 720 };

function normalize(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9.]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

type ArtHit = { photo: PinPhoto; href: string; entitySlug: string };

let weaponIndex: { needle: string; hit: ArtHit }[] | null = null;
let vehicleIndex: { needle: string; hit: ArtHit }[] | null = null;

function weaponRows() {
  if (weaponIndex) return weaponIndex;
  const rows: { needle: string; hit: ArtHit }[] = [];
  for (const weapon of weapons) {
    if (!weapon.image) continue;
    const hit: ArtHit = {
      photo: { src: weapon.image, alt: weapon.imageAlt || weapon.name, ...PHOTO_SIZE },
      href: `/weapons/${weapon.slug}`,
      entitySlug: weapon.slug,
    };
    rows.push({ needle: normalize(weapon.name), hit });
    const maker = weapon.manufacturer.trim();
    if (maker && !/^(not named|not shown|unknown)$/i.test(maker)) {
      const short = weapon.name.replace(new RegExp(`^${maker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+`, "i"), "").trim();
      if (short && short !== weapon.name) rows.push({ needle: normalize(short), hit });
    }
  }
  const extras: { alias: string; slug: string }[] = [
    { alias: "Assassin Nipper .38", slug: "scorpio-nipper-38" },
    { alias: "Assassin Nipper", slug: "scorpio-nipper-38" },
    { alias: "Smuggler Gorse 425", slug: "fortune-son-gorse-425" },
    { alias: "Hellspawn Comshot 12", slug: "goodwin-comshot-12" },
    { alias: "Unpacked Comshot 12", slug: "goodwin-comshot-12" },
    { alias: "Black Eagle Import Kalinga .50", slug: "fairview-kalinga-50" },
    { alias: "Black Eagle Import Kalinga", slug: "fairview-kalinga-50" },
    { alias: "Convict Kalinga .50", slug: "fairview-kalinga-50" },
    { alias: "Cruel Huntsman's SM-69", slug: "shrewsbury-sm-69" },
    { alias: "Gun Nut SMS-01", slug: "shrewsbury-sms-01" },
    { alias: "Crabshack VF5", slug: "vom-feuer-vf5" },
    { alias: "Swamp Bait Akulus", slug: "scorpio-akulus" },
    { alias: "Drug Mule KZ-59", slug: "kozlov-kz-59" },
    { alias: "Turnt Nipper .38", slug: "scorpio-nipper-38" },
    { alias: "Hunter's Laird 350", slug: "fortune-son-laird-350" },
    { alias: "Kingfishers W-22", slug: "wortham-w-22" },
    { alias: "Cursed Knife", slug: "combat-knife" },
    { alias: "Island Poacher FF-50", slug: "fairview-ff-50" },
    { alias: "Conspiracist Type 9", slug: "zhang-wu-type-9" },
    { alias: "Mercenary LMG 6", slug: "goodwin-lmg-6" },
  ];
  const bySlug = new Map(weapons.map((weapon) => [weapon.slug, weapon]));
  const byBase = new Map(weapons.map((weapon) => [normalize(weapon.name), weapon]));
  for (const variant of topUniqueWeaponVariants) {
    const base =
      byBase.get(normalize(variant.baseGun)) ??
      weapons.find((weapon) => normalize(weapon.name).includes(normalize(variant.baseGun)));
    if (base) extras.push({ alias: variant.name, slug: base.slug });
  }
  for (const extra of extras) {
    const weapon = bySlug.get(extra.slug);
    if (!weapon?.image) continue;
    rows.push({
      needle: normalize(extra.alias),
      hit: {
        photo: { src: weapon.image, alt: weapon.imageAlt || weapon.name, ...PHOTO_SIZE },
        href: `/weapons/${weapon.slug}`,
        entitySlug: weapon.slug,
      },
    });
  }
  rows.sort((a, b) => b.needle.length - a.needle.length);
  weaponIndex = rows;
  return rows;
}

function vehicleRows() {
  if (vehicleIndex) return vehicleIndex;
  const rows: { needle: string; hit: ArtHit }[] = [];
  for (const vehicle of vehicles) {
    if (vehicle.status !== "Confirmed") continue;
    const shot = shotsFor(vehicle.slug)[0];
    const src = shot?.src || vehicle.image;
    if (!src) continue;
    const hit: ArtHit = {
      photo: { src, alt: shot?.alt || vehicle.name, ...PHOTO_SIZE },
      href: `/vehicles/${vehicle.slug}`,
      entitySlug: vehicle.slug,
    };
    rows.push({ needle: normalize(vehicle.name), hit });
  }
  rows.sort((a, b) => b.needle.length - a.needle.length);
  vehicleIndex = rows;
  return rows;
}

function matchTitle(title: string, rows: { needle: string; hit: ArtHit }[]) {
  const haystack = ` ${normalize(title)} `;
  for (const row of rows) {
    if (row.needle.length < 4) continue;
    if (haystack.includes(` ${row.needle} `)) return row.hit;
  }
  return null;
}

/** Catalog photo and page for a named weapon-find or standout pin. */
export function catalogArtForPin(pin: CompanionPin): ArtHit | null {
  if (pin.category === "weapon-finds") return matchTitle(pin.title, weaponRows());
  if (pin.category === "standouts" || pin.category === "scoop") return matchTitle(pin.title, vehicleRows());
  return null;
}

export function withCatalogArt(pin: CompanionPin): CompanionPin {
  if (pin.photo) return pin;
  const art = catalogArtForPin(pin);
  if (!art) return pin;
  return {
    ...pin,
    photo: art.photo,
    href: art.href,
    entitySlug: pin.entitySlug ?? art.entitySlug,
  };
}
