import { weapons } from "@/data/weapons";
import { expansionBatch1WeaponSlugs } from "@/src/data/weapons/expansion-batch1";
import type { Weapon } from "@/types/weapon";

/** Highest-demand guns: starters, the guns players buy first, and the heavy hitters. */
export const FEATURED_WEAPON_SLUGS = [
  "girardi-es9",
  "klose-k17",
  "fortune-son-moreland-850",
  "mason-keen-shortstraw",
  "fairview-kalinga-50",
  "scorpio-akulus",
  "kozlov-kz-59",
  "duke-556",
  "hillinger-heathen",
  "hauners-h-at",
  "vom-feuer-vf5",
  "adb-pd-90",
  "kozlov-kvga-12",
  "girardi-es18",
  "hawk-little-morgan",
  "shrewsbury-hobo",
  "vom-feuer-vf-g1",
  "wortham-w-10",
  "deever-tech-dsg",
  "girardi-verro",
] as const;

function words(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

function peers(weapon: Weapon) {
  return weapons
    .filter((item) => item.category === weapon.category && item.slug !== weapon.slug && item.stats)
    .sort((a, b) => (b.stats?.damage ?? 0) - (a.stats?.damage ?? 0));
}

export function weaponArticle(weapon: Weapon) {
  if (!FEATURED_WEAPON_SLUGS.includes(weapon.slug as (typeof FEATURED_WEAPON_SLUGS)[number])) return null;
  const stats = weapon.stats;
  const same = peers(weapon);
  const harder = same.filter((item) => (item.stats?.damage ?? 0) > (stats?.damage ?? 0)).slice(0, 2);
  const softer = same.filter((item) => (item.stats?.damage ?? 0) < (stats?.damage ?? 0)).slice(-2);
  const priceNote =
    weapon.price && Number(weapon.price.replace(/[^0-9]/g, "")) >= 1050
      ? ` At ${weapon.price}, this sits at or above the $1,050 line. Prices at that level are charged to the BuckMe account, which the mission Buck Me opens. Pocket cash covers guns up to $999.`
      : weapon.price
        ? ` The listed Ammu-Nation price is ${weapon.price}, which is inside the pocket-cash range.`
        : " No Ammu-Nation price is confirmed for this one.";

  const paragraphs = [
    `The ${weapon.name} is a ${weapon.category.toLowerCase()} from ${weapon.manufacturer}. ${weapon.description || "It is in the released game."} ${weapon.caliber ? `The chambering on the card is ${weapon.caliber}.` : "Caliber is still being logged for this page."} ${weapon.fireMode ? `It fires ${weapon.fireMode.toLowerCase()}.` : ""} ${weapon.magazine ? `The magazine holds ${weapon.magazine} rounds.` : "Magazine size is still being logged."}`,
    stats
      ? `The in-game bars, out of 10, are damage ${stats.damage}, accuracy ${stats.accuracy}, handling ${stats.handling} and range ${stats.range}. Damage is how hard each hit is, not how many you can land. Accuracy and handling decide whether those hits arrive when you are moving. Range is the bar for distance, not a meter count. None of these are a timed test. They are the card.`
      : "Full in-game stat bars are still being logged for this weapon. Check the card in your own game rather than borrowing another gun's numbers.",
    `${weapon.howToGet || "Where to buy it is not confirmed beyond the category."}${priceNote} Buy from an Ammu-Nation that stocks the category, and check the expanded shops if a normal counter does not list it.`,
    harder.length
      ? `Inside ${weapon.category}, higher damage on this site includes ${harder.map((item) => `${item.name} (${item.stats?.damage})`).join(" and ")}. ${softer.length ? `Lower damage in the same class includes ${softer.map((item) => `${item.name} (${item.stats?.damage})`).join(" and ")}.` : ""} Pick the ${weapon.name} when its mix of damage ${stats?.damage ?? "still being logged"} and handling ${stats?.handling ?? "still being logged"} matches the fight, not because the name sounds heavier.`
      : `It is at the top of the published ${weapon.category} damage list on this site, or the class has no other agreed damage bars to set beside it. That is a comparison of our cards, not a claim that no other gun in Leonida hits harder.`,
    `Use the ${weapon.name} for the job the bars describe. A high damage bar with a short range is a close fight. A long range bar with modest damage is for opening a shot before they close. A fully automatic fire mode spends the magazine faster than a single shot, so count rounds before you commit. Nothing here is a hidden damage multiplier. If your card in the game shows a different bar, trust the card.`,
    `Compared with the other ${weapon.category.toLowerCase()} entries on this site, read damage first and handling second. A gun that wins on damage and loses on handling is the wrong pick when you are moving. ${weapon.price ? `Pay ${weapon.price} only after Buck Me if the price is $1,050 or more, because that charge hits the bank account rather than the cash in your pocket.` : "Price is still being logged until a shop card confirms it."} The ${weapon.name} does not need a guessed recoil pattern or a made-up meter range. Those are not on the card.`,
  ];
  const faqs = [
    { question: `Where do you get the ${weapon.name}?`, answer: weapon.howToGet || "Check Ammu-Nation and the mission that first puts a gun in your hands." },
    { question: `What are the ${weapon.name} stats?`, answer: stats ? `Damage ${stats.damage}, accuracy ${stats.accuracy}, handling ${stats.handling}, range ${stats.range}, all out of 10.` : "Full in-game bars are still being logged for this weapon." },
    { question: `How much is the ${weapon.name}?`, answer: weapon.price || "Price is still being logged." },
    { question: `What does the ${weapon.name} fire?`, answer: [weapon.caliber, weapon.fireMode, weapon.magazine ? `${weapon.magazine} rounds` : ""].filter(Boolean).join(", ") || "Ammo details are still being logged." },
  ];
  const text = [...paragraphs, ...faqs.flatMap((item) => [item.question, item.answer])].join(" ");
  return { paragraphs, faqs, words: words(text) };
}

export function isIndexableWeaponSlug(slug: string) {
  const weapon = weapons.find((item) => item.slug === slug);
  if (!weapon) return false;
  if (expansionBatch1WeaponSlugs.has(slug) && weapon.description && weapon.image) return true;
  const article = weaponArticle(weapon);
  return Boolean(article && article.words >= 400);
}
