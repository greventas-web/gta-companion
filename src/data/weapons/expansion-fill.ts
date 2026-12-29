import type { Weapon } from "@/types/weapon";

/**
 * Pickup notes, shop prices, and ammo facts for catalog weapons that
 * shipped without a where-to-get line. Prices are listed only when two
 * published catalogs agree and a field guide does not say the item is
 * found rather than sold. No 0–10 bars are invented for melee or throwables.
 */

type WeaponFill = Partial<
  Pick<Weapon, "howToGet" | "getLinks" | "price" | "magazine" | "fireMode" | "caliber" | "ammunition" | "sources">
>;

const catalogPriceSources = [
  { label: "vice.city, GTA 6 weapons", href: "https://vice.city/weapons/" },
  { label: "GTATor, GTA 6 weapons", href: "https://gtator.com/weapons" },
] as const;

const pickupSources = [
  { label: "Open Leonida, GTA 6 weapons", href: "https://openleonida.com/wiki/weapons/" },
] as const;

const fills: Record<string, WeaponFill> = {
  molotov: {
    price: "$75",
    howToGet:
      "Ammu-Nation sells Molotovs for $75. Crates in Kingfishers hideouts, including the Manatee Motel and the Fishing Shacks, also hold them. After the story, throwing 100 molotovs unlocks the Exploding Bottles cheat.",
    sources: [...catalogPriceSources, ...pickupSources],
  },
  "flash-grenade": {
    price: "$150",
    howToGet:
      "Two published catalogs list the Flash Grenade at $150. A free one sits in the trunk of a car during the Chapter 3 mission Car Service. SWAT also throw them.",
    sources: [...catalogPriceSources, ...pickupSources],
  },
  "arras-flasher-flare-gun": {
    magazine: 1,
    fireMode: "Single shot",
    ammunition: "Flare",
    howToGet:
      "Shops do not sell the Arras Flasher. Pick one up from a wooden crate in a Wild Hog Airfield hangar, a Port Gellhorn warehouse, or the yellow box on a barrel in the hangar west of Ambrosia.",
    getLinks: [
      { href: "/map?pin=confirmed:port-gellhorn", label: "Port Gellhorn on the map" },
      { href: "/weapons", label: "All weapons" },
    ],
    sources: [
      ...pickupSources,
      { label: "GTABase, weapon pickups", href: "https://www.gtabase.com/gta-6/map/?feature=weapon-spawn" },
      { label: "Magic Game World, Arras Flasher near Ambrosia", href: "https://www.magicgameworld.com/gta-6-arras-flasher-location-and-the-shovel-rack-in-kyles-hangar-near-ambrosia/" },
    ],
  },
  "coil-shocker": {
    magazine: 1,
    fireMode: "Single shot",
    howToGet:
      "Ammu-Nation does not sell the Coil Shocker. One pickup is on the security-office desk at the Fleeca bank in Peacock Bay. Face the bank, enter the garage on the left, and take the service door. Two guards stand between that door and the desk.",
    getLinks: [
      { href: "/map?pin=confirmed:peacock-bay", label: "Peacock Bay on the map" },
      { href: "/weapons", label: "All weapons" },
    ],
    sources: [
      ...pickupSources,
      { label: "Radar Leonida, stun gun", href: "https://radarleonida.com/en/article/where-to-get-the-stun-gun-in-gta-6/" },
      { label: "Magic Game World, Peacock Bay Fleeca", href: "https://www.magicgameworld.com/gta-6-coil-shocker-location-at-the-peacock-bay-fleeca/" },
    ],
  },
  "arras-bullhead-speargun": {
    magazine: 1,
    fireMode: "Single shot",
    howToGet:
      "The speargun comes with scuba gear on a dive, but that copy does not stay. To keep an Arras Bullhead, meet Drunk Jimmy outside The Cheeky Mutineer in Key Lento between 2 and 4 AM after Buck Me. Decline his first demand, pay the $5, and pick up the speargun he drops.",
    getLinks: [
      { href: "/map?pin=confirmed:leonida-keys", label: "Key Lento on the map" },
      { href: "/guides/diving-and-shipwrecks", label: "Diving and shipwrecks" },
    ],
    sources: [
      ...pickupSources,
      { label: "Game Rant, Arras Bullhead", href: "https://gamerant.com/gta-6-speargun-location-arras-bullhead-drunk-jimmy/" },
      { label: "Dexerto, Jimmy the Drunken Sailor", href: "https://www.dexerto.com/wikis/gta-6/npc-encounters/florida-man-moments/jimmy-the-drunken-sailor/" },
    ],
  },
  basketball: {
    howToGet: "Basketballs are In Hand pickups on courts around Leonida. Shops do not sell them. They are the balls used for the hoop challenge.",
    sources: [...pickupSources],
  },
  "easter-egg": {
    howToGet:
      "An Easter Egg sits in the giant bird nest on top of the Bluegrass antenna mast in south Vice-Dale County. Shops do not sell it.",
    sources: [...pickupSources],
  },
  football: {
    howToGet:
      "Footballs lie on a floodlit stadium field. The mission Dealer's Choice also puts one in your hands. Shops do not sell them.",
    sources: [...pickupSources],
  },
  "gas-can": {
    howToGet:
      "Gas cans sit inside Kitty Litter labs and other work sites. Hold the aim button to pour a fuel trail, then light it. Two catalogs print a $25 figure, but field notes say the can is found rather than sold, so this page leaves the shop price off.",
    getLinks: [{ href: "/collectibles/kitty-litter-labs", label: "Kitty Litter labs" }],
    sources: [...pickupSources, ...catalogPriceSources],
  },
  "mini-football": {
    howToGet: "A Mini Football lies near a dog that plays fetch. Shops do not sell it.",
    sources: [...pickupSources],
  },
  volleyball: {
    howToGet:
      "A volleyball sits on the beach court at Ocean Beach, near the open-air gym on the sand. Shops do not sell it.",
    getLinks: [{ href: "/map?pin=confirmed:ocean-beach", label: "Ocean Beach on the map" }],
    sources: [...pickupSources],
  },
  "wheee-disc": {
    howToGet: "Wheee Discs lie on the sand of the island beach where Cool Dog lives. Shops do not sell them.",
    sources: [...pickupSources],
  },
  "aluminum-bat": {
    howToGet: "The Aluminum Bat is an In Hand pickup, like the wooden bat. Shops do not sell it.",
    sources: [...pickupSources],
  },
  "baseball-bat": {
    howToGet: "Enemies who carry a Baseball Bat drop it. The unique Buntosaurus Bat waits in a batting cage at Dino Golf. Shops do not sell the ordinary bat.",
    sources: [...pickupSources],
  },
  "chefs-knife": {
    howToGet: "The Chef's Knife is a Combat Knife variant found as a world pickup. Ammu-Nation does not list it with the shop knives.",
    sources: [...pickupSources, ...catalogPriceSources],
  },
  cleaver: {
    howToGet: "Look for a Cleaver in a butcher's workshop in Crosstown and on the Kingfishers' island in Wetman Bay.",
    sources: [...pickupSources],
  },
  "club-hammer": {
    howToGet: "The Club Hammer is an In Hand pickup on work sites. Shops do not sell it.",
    sources: [...pickupSources],
  },
  crowbar: {
    howToGet: "The Crowbar is a world pickup. Shops do not sell it.",
    sources: [...pickupSources],
  },
  "fillet-knife": {
    howToGet: "The Fillet Knife is a Combat Knife variant found as a world pickup, often near fishing spots. Shops do not sell it.",
    sources: [...pickupSources, ...catalogPriceSources],
  },
  "golf-club": {
    howToGet: "Golf Clubs sit in golf bags, on a Key Lento porch where you can hit balls, and at mini-golf courses. Shops do not sell them.",
    sources: [...pickupSources],
  },
  hammer: {
    howToGet: "A claw hammer lies on workbenches and in tool storage from Chapter 1. Shops do not sell it.",
    sources: [...pickupSources],
  },
  "hawk-little-knife": {
    howToGet: "The Hawk & Little Knife is a branded melee pickup. Check the weapons catalog and the melee guide for shop knives if you want a blade you can buy.",
    getLinks: [{ href: "/where-to-find/melee-and-explosives", label: "Melee and explosives" }],
  },
  "heavy-duty-blade-machete": {
    howToGet: "The machete is a world pickup. Shops do not sell it.",
    sources: [...pickupSources],
  },
  mallet: {
    howToGet: "The Mallet is an In Hand pickup. Shops do not sell it.",
    sources: [...pickupSources],
  },
  pipe: {
    howToGet: "Pipes are dropped by enemies or left lying around Leonida. Shops do not sell them.",
    sources: [...pickupSources],
  },
  "pipe-wrench": {
    howToGet:
      "A red Pipe Wrench lies on a tool chest in a garage in Gellhorn, Kelly County. The same garage holds a sledgehammer and a spade. Picking it up checks the Wrench class in Progress.",
    getLinks: [{ href: "/map?pin=confirmed:port-gellhorn", label: "Port Gellhorn on the map" }],
    sources: [...pickupSources],
  },
  "pool-cue": {
    howToGet: "A Pool Cue sits on the rack by a bar pool table. Shops do not sell it.",
    sources: [...pickupSources],
  },
  shovel: {
    howToGet: "A Shovel hangs on the hangar wall at McKittrick Farm, among other work sites. Shops do not sell it.",
    sources: [...pickupSources],
  },
  sledgehammer: {
    howToGet: "A Sledgehammer leans in a garage in Gellhorn, and another lies on a building site in Key Lento. Shops do not sell it.",
    sources: [...pickupSources],
  },
  spade: {
    howToGet: "A Spade stands in a garage in Gellhorn, next to a sledgehammer. Shops do not sell it.",
    sources: [...pickupSources],
  },
  "tennis-racket": {
    howToGet: "A Tennis Racket lies on a tennis court between apartment towers in Vice City. Tennis itself cannot be played. Shops do not sell the racket.",
    sources: [...pickupSources],
  },
  "torque-wrench": {
    howToGet: "The Torque Wrench is an In Hand pickup from a mechanic's toolbox. Shops do not sell it.",
    sources: [...pickupSources],
  },
  "vegetable-knife": {
    howToGet: "The Vegetable Knife is a Combat Knife variant found as a world pickup, often in kitchens. Shops do not sell it.",
    sources: [...pickupSources, ...catalogPriceSources],
  },
  wrench: {
    howToGet: "The silver Wrench is an In Hand pickup. The Progress menu's Wrench class uses the red Pipe Wrench picture, but the wheel lists this silver tool under its own name.",
    sources: [...pickupSources],
  },
};

export function applyWeaponFill(catalog: Weapon[]): Weapon[] {
  return catalog.map((weapon) => {
    const fill = fills[weapon.slug];
    if (!fill) return weapon;
    return {
      ...weapon,
      ...fill,
      howToGet: fill.howToGet ?? weapon.howToGet,
      getLinks: fill.getLinks ?? weapon.getLinks,
      sources: [...(weapon.sources ?? []), ...(fill.sources ?? [])].filter(
        (source, index, all) => all.findIndex((item) => item.href === source.href) === index,
      ),
    };
  });
}
