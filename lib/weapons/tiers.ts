import { weapons } from "@/data/weapons";
import type { Weapon } from "@/types/weapon";

export const TIER_CATEGORIES = [
  { id: "rifles", label: "Rifles", match: (weapon: Weapon) => weapon.category === "Assault Rifle" || weapon.category === "Tactical Rifle" },
  { id: "smgs", label: "SMGs", match: (weapon: Weapon) => weapon.category === "SMG" },
  { id: "shotguns", label: "Shotguns", match: (weapon: Weapon) => weapon.category === "Shotgun" },
  { id: "pistols", label: "Pistols", match: (weapon: Weapon) => weapon.category === "Handgun" },
  { id: "snipers", label: "Snipers", match: (weapon: Weapon) => weapon.category === "Sniper Rifle" },
  { id: "heavy", label: "Heavy", match: (weapon: Weapon) => weapon.category === "LMG" || weapon.category === "Launcher" || weapon.category === "Explosives" },
  { id: "melee", label: "Melee", match: (weapon: Weapon) => weapon.category === "Melee" || weapon.category === "Throwable" },
] as const;

export type WeaponTier = "S" | "A" | "B" | "C";

export function weaponScore(weapon: Weapon) {
  const stats = weapon.stats;
  if (!stats) {
    const price = Number((weapon.price ?? "").replace(/[^0-9]/g, ""));
    if (weapon.category === "Explosives") return 6.2;
    if (weapon.type === "Knife" || /knife/i.test(weapon.name)) return 4.6;
    if (price >= 250) return 4.2;
    return 3.6;
  }
  return stats.damage * 0.35 + stats.accuracy * 0.25 + stats.handling * 0.2 + stats.range * 0.2;
}

export function weaponTier(weapon: Weapon): WeaponTier {
  const score = weaponScore(weapon);
  if (weapon.stats && weapon.stats.damage < 3) return "C";
  if (score >= 6.6) return "S";
  if (score >= 5.8) return "A";
  if (score >= 4.8) return "B";
  return "C";
}

export function weaponVerdict(weapon: Weapon) {
  const stats = weapon.stats;
  if (!stats) {
    if (weapon.category === "Melee") return "Close-range tool. Use it for takedowns, not for a gunfight.";
    if (weapon.category === "Explosives" || weapon.category === "Throwable") return "Utility or blast tool. Count charges and watch the radius.";
    return "Catalog entry without a four-bar card. Read the detail page before you buy.";
  }
  if (stats.damage >= 8 && stats.range <= 3) return "Close-range hitter. Devastating in rooms, weak across a street.";
  if (stats.range >= 8) return "Long-shot pick. Open the fight before targets close.";
  if (stats.handling >= 7.5 && stats.damage < 5) return "Fast handler. Better on the move than in a static duel.";
  if (stats.damage >= 6.5) return "Hard hitter for its class. Check handling before you take it into a chase.";
  return "Balanced catalog card. Compare damage and handling with the rest of the class.";
}

export function weaponsInTierCategory(categoryId: (typeof TIER_CATEGORIES)[number]["id"]) {
  const category = TIER_CATEGORIES.find((item) => item.id === categoryId);
  if (!category) return [];
  return weapons.filter(category.match).sort((a, b) => weaponScore(b) - weaponScore(a));
}
