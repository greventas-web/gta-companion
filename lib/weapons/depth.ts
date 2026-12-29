import { weapons } from "@/data/weapons";
import { shopNotes } from "@/src/data/weapons/shop-notes";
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

function classNoun(weapon: Weapon) {
  if (weapon.category === "SMG" || weapon.category === "LMG") return weapon.category;
  if (weapon.category === "Handgun") return "pistol";
  return weapon.category.toLowerCase();
}

function handlingNote(weapon: Weapon) {
  const stats = weapon.stats;
  if (!stats) {
    if (weapon.category === "Melee") {
      return `The ${weapon.name} is a close-range tool. It does not print damage, accuracy, handling, or range bars on this site, so judge it by reach, swing speed, and whether a stealth takedown is available. Keep a firearm for anyone who is already shooting.`;
    }
    if (weapon.category === "Explosives" || weapon.category === "Throwable") {
      return `The ${weapon.name} is used at throwing or placement range, not as a rifle. Count remaining charges, watch the blast radius, and do not throw toward your own cover. Stat bars for this item are not on the catalog card.`;
    }
    return `The ${weapon.name} does not have a full four-bar card on this site yet. Use the category, the listed price, and the shop note rather than borrowing another weapon's numbers.`;
  }
  const close = stats.range <= 3.2;
  const long = stats.range >= 7;
  const spray = /fully automatic|burst/i.test(weapon.fireMode ?? "");
  const punch = stats.damage >= 7;
  const nimble = stats.handling >= 7;
  const bits = [
    close
      ? `Range ${stats.range} keeps the ${weapon.name} in close fights. Open with it in rooms, alleys, and vehicle interiors rather than across a street.`
      : long
        ? `Range ${stats.range} is the long-shot bar. Use it to start a fight before targets close, then switch if they reach cover beside you.`
        : `Range ${stats.range} sits in the middle of the catalog. It covers street fights without pretending to be a sniper.`,
    punch
      ? `Damage ${stats.damage} is high for the catalog. Each hit matters, so a missed shot costs more than it would on a weaker gun.`
      : `Damage ${stats.damage} is modest next to shotguns and launchers. You win with placement and follow-up shots, not with one trigger pull.`,
    nimble
      ? `Handling ${stats.handling} stays usable while you move. That is the bar that decides drive-bys and fights where you cannot plant your feet.`
      : `Handling ${stats.handling} asks for a steadier stance. Stop, aim, and fire rather than spraying while sprinting.`,
    spray
      ? `The fire mode is ${weapon.fireMode?.toLowerCase()}. Burst or automatic fire empties the magazine faster than a single shot, so count rounds before you commit.`
      : `The fire mode is ${(weapon.fireMode ?? "the listed action").toLowerCase()}. Place each shot, then reset the sight picture.`,
  ];
  return bits.join(" ");
}

function acquireNote(weapon: Weapon) {
  const shop = shopNotes[weapon.slug];
  const priceNote =
    weapon.price && Number(weapon.price.replace(/[^0-9]/g, "")) >= 1050
      ? ` At ${weapon.price}, this sits at or above the $1,050 line. Prices at that level are charged to the BuckMe account, which the mission Buck Me opens. Pocket cash covers guns up to $999.`
      : weapon.price
        ? ` The listed shop price is ${weapon.price}, which is inside the pocket-cash range.`
        : " No shop price is confirmed for this one.";
  const where = weapon.howToGet || "Where to buy it is listed with the category shops.";
  return `${where}${priceNote}${shop ? ` Shop note: ${shop}` : ""} Buy from an Ammu-Nation or the named counter that stocks the category, and check the expanded shops if a normal counter does not list it.`;
}

export function weaponArticle(weapon: Weapon) {
  const stats = weapon.stats;
  const same = peers(weapon);
  const harder = same.filter((item) => (item.stats?.damage ?? 0) > (stats?.damage ?? 0)).slice(0, 2);
  const softer = same.filter((item) => (item.stats?.damage ?? 0) < (stats?.damage ?? 0)).slice(-2);
  const maker = weapon.manufacturer && !/^(not named|not shown|unknown)$/i.test(weapon.manufacturer)
    ? weapon.manufacturer
    : "an unnamed maker";

  const paragraphs = [
    `The ${weapon.name} is a ${classNoun(weapon)} from ${maker}. ${weapon.description || "It is in the released game."} ${weapon.caliber ? `The chambering on the card is ${weapon.caliber}.` : weapon.category === "Melee" || weapon.category === "Throwable" || weapon.category === "Explosives" ? "This item is not a chambered firearm." : "Caliber is listed when the shop card prints it."} ${weapon.fireMode ? `It fires ${weapon.fireMode.toLowerCase()}.` : ""} ${weapon.magazine ? `The magazine or tube holds ${weapon.magazine} rounds.` : weapon.category === "Melee" ? "There is no magazine to reload." : ""}`.replace(/\s+/g, " ").trim(),
    stats
      ? `The in-game bars, out of 10, are damage ${stats.damage}, accuracy ${stats.accuracy}, handling ${stats.handling} and range ${stats.range}. Damage is how hard each hit is, not how many you can land. Accuracy and handling decide whether those hits arrive when you are moving. Range is the bar for distance, not a meter count. None of these are a timed test. They are the card.`
      : `This page does not invent damage, accuracy, handling, or range bars for the ${weapon.name}. If your own weapon wheel shows a card, trust that card. Until then, use the category, price, and where-to-get note already checked for this item.`,
    acquireNote(weapon),
    harder.length
      ? `Inside ${weapon.category}, higher damage on this site includes ${harder.map((item) => `${item.name} (${item.stats?.damage})`).join(" and ")}. ${softer.length ? `Lower damage in the same class includes ${softer.map((item) => `${item.name} (${item.stats?.damage})`).join(" and ")}.` : ""} Pick the ${weapon.name} when its mix of damage ${stats?.damage ?? "on the card"} and handling ${stats?.handling ?? "in the hand"} matches the fight, not because the name sounds heavier.`
      : same.length
        ? `It is at the top of the published ${weapon.category} damage list on this site, or the class has no other agreed damage bars to set beside it. That is a comparison of our cards, not a claim that no other gun in Leonida hits harder.`
        : `Other ${weapon.category.toLowerCase()} entries on this site may not share a four-bar card. Compare the ${weapon.name} by role: reach, noise, and whether you can carry it beside a rifle.`,
    handlingNote(weapon),
    `Compared with the other ${weapon.category.toLowerCase()} entries on this site, read damage first and handling second when bars exist. A gun that wins on damage and loses on handling is the wrong pick when you are moving. The ${weapon.name} does not need a guessed recoil pattern or a made-up meter range. Those are not on the card.`,
    `Use the ${weapon.name} for the job the category describes. A close weapon is for rooms and takedowns. A long weapon is for opening a shot. Carry a sidearm if this is your only gun, because a reload or a thrown item leaves a gap. After a fight, restock at Ammu-Nation rather than hoping a dropped weapon matches the card on this page. If a later patch changes a bar, the in-game card wins over this write-up.`,
    `Related pages: the weapons catalog groups every confirmed gun, melee tool, and throwable; the tier list ranks the same catalog by class; the compare tool puts two or three cards side by side. Open those pages when you are choosing a loadout rather than reading one gun in isolation. The ${weapon.name} stays on this page with the facts already checked: name, class, maker when named, picture, price when listed, and bars when the card prints them.`,
  ];
  const faqs = [
    { question: `Where do you get the ${weapon.name}?`, answer: weapon.howToGet || "Check Ammu-Nation and the mission that first puts a gun in your hands." },
    { question: `What are the ${weapon.name} stats?`, answer: stats ? `Damage ${stats.damage}, accuracy ${stats.accuracy}, handling ${stats.handling}, range ${stats.range}, all out of 10.` : "This item does not print a four-bar card on this site. Use the category and the shop note." },
    { question: `How much is the ${weapon.name}?`, answer: weapon.price || "No shop price is listed on this page." },
    { question: `What does the ${weapon.name} fire?`, answer: [weapon.caliber, weapon.fireMode, weapon.magazine ? `${weapon.magazine} rounds` : ""].filter(Boolean).join(", ") || "This is not a chambered firearm, or ammo details are not on the card." },
    { question: `When should you carry the ${weapon.name}?`, answer: handlingNote(weapon) },
  ];
  const text = [...paragraphs, ...faqs.flatMap((item) => [item.question, item.answer])].join(" ");
  return { paragraphs, faqs, words: words(text) };
}

export function isIndexableWeaponSlug(slug: string) {
  const weapon = weapons.find((item) => item.slug === slug);
  if (!weapon) return false;
  const article = weaponArticle(weapon);
  return Boolean(article && article.words >= 400);
}
