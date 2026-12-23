/**
 * Top unique weapon variants from the December 23, 2026 content pack.
 * Unique guns are marked with a yellow gun icon in-world. They cannot be
 * modified, Jason and Lucia share them once picked up, and they are not
 * required for 100% completion.
 */
export const uniqueWeaponNotes = {
  countLabel: "120+ unique weapon variants in Leonida",
  sharedRule:
    "Marked with a yellow gun icon in-world. They cannot be modified, Jason and Lucia share them once picked up, and they are not required for 100% completion.",
} as const;

export const topUniqueWeaponVariants = [
  {
    name: "Fincredible Laird 350",
    baseGun: "Laird 350 Sniper",
    location: "Sold exclusively at Guns Aplenty! in Watson Bay ($2,000)",
    trait: "Range 9.4, ranked #1 unique sniper",
  },
  {
    name: "Black Eagle Import M306 TMR",
    baseGun: "M306 TMR",
    location: "Black Eagle warehouse, Balsero (Lucia only)",
    trait: "Accuracy 9.5",
  },
  {
    name: "Internal Affairs FF-SR",
    baseGun: "FF-SR Sniper",
    location: "Helipad roof of the tallest building on Northside Ave, Washington Beach (post-mission)",
    trait: "Top-tier custom FF-SR",
  },
  {
    name: "Cockroach Xtreme 556",
    baseGun: "Duke 556",
    location: "One-car garage in Sunrise Motel courtyard, Tequesta",
    trait: "Suppressed, 40-round mag",
  },
  {
    name: "Cold War 556",
    baseGun: "Duke 556",
    location: "IAA bunker vehicle bay at Big Pine (President Russo's Bunkers, Chapter 3)",
    trait: "Custom tactical 556",
  },
  {
    name: "Black Eagle Import Kalinga",
    baseGun: "Kalinga .50",
    location: "Office safe inside Black Eagle warehouse, Balsero (code on office PC)",
    trait: "Custom .50 hand cannon",
  },
  {
    name: "Assassin Nipper .38",
    baseGun: "Nipper .38",
    location: "Floor hatch of a wrecked boat at the edge of Permit Keys",
    trait: "Built-in suppressor",
  },
  {
    name: "Mercenary LMG 6",
    baseGun: "Goodwin LMG 6",
    location: "Yellow SCOOP container in north cargo area, Port Vice City (approach by water)",
    trait: "Heavy suppression weapon",
  },
  {
    name: "Couch Potato Mustang .357",
    baseGun: "Mustang .357",
    location: "Hanging couch in a tree off Tanglewood Ln, Port Gellhorn (shoot ropes and sit)",
    trait: "Iconic Leonida secret",
  },
  {
    name: "Pocketblast DSG",
    baseGun: "DSG SMG",
    location: "Earn Gold on every Griffin Shooting Range course, then buy for $2,840 at the range shop",
    trait: "Skill-unlock flex weapon",
  },
] as const;
