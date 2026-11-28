import { activities } from "@/data/activities";
import { animals } from "@/data/animals";
import { brands } from "@/data/brands";
import { businesses } from "@/data/businesses";
import { characters } from "@/data/characters";
import { clothing } from "@/data/clothing";
import { locations } from "@/data/locations";
import { manufacturers } from "@/data/manufacturers";
import { stores } from "@/data/stores";
import { weapons } from "@/data/weapons";
import { properties } from "@/data/properties";
import { cheatList } from "@/src/data/launch/cheat-list";
import { challenges } from "@/src/data/launch/challenges";
import { stationPages } from "@/lib/simple/radio";
import { extras } from "@/src/data/launch/expansion";
import { ammuNationStores, vehicleCounts } from "@/src/data/launch/launch-facts";

export type Hub = {
  href: string;
  title: string;
  /**
   * Our own footage still, a different one per tile. No official Rockstar art
   * (batch 5, Nov 28 2026); tiles without a fitting still use designed art.
   */
  image?: string;
  /** Count or short meta line under the title. */
  line: string;
  /** Icon kind for SimpleCard. */
  kind: string;
};

const F = "/images/footage";

/**
 * Every hub tile on the site, in order of usefulness. The homepage shows all of
 * them once; other hub pages pick from this list so a destination always has
 * the same title, photo and meta line.
 */
export const hubs = {
  map: { href: "/map", title: "Map", image: `${F}/locations/watson-bay.webp`, line: "Find anything in Leonida", kind: "location" },
  missions: { href: "/missions", title: "Missions", image: `${F}/guides/take-cover.webp`, line: "Tick off every story mission", kind: "mission" },
  weapons: { href: "/weapons", title: "Weapons", image: `${F}/weapons/fortune-son-moreland-850.webp`, line: `${weapons.length} in the game`, kind: "weapon" },
  vehicles: { href: "/vehicles", title: "Vehicles", image: `${F}/vehicles/grotti-carbonizzare.webp`, line: `${vehicleCounts.total} in the game`, kind: "vehicle" },
  cheats: { href: "/cheats", title: "Cheats", line: `${cheatList.length} cheats and codes`, kind: "cheat" },
  collectibles: { href: "/collectibles", title: "Collectibles", line: "Cards, flamingos, stunts", kind: "collectible" },
  money: { href: "/guides/make-money-fast", title: "Make money", image: `${F}/money-methods/sell-cars-to-moses.webp`, line: "Fastest cash by chapter", kind: "money" },
  whereToFind: { href: "/where-to-find", title: "Where to find", image: `${F}/hair-salons/pearl-house-hair-salon.webp`, line: "Shops, garages, barbers", kind: "store" },
  stores: { href: "/stores", title: "Stores", image: `${F}/places/sarenas-bargain-store.webp`, line: `${stores.length + extras.stores.length} in the game`, kind: "store" },
  shootingRanges: { href: "/shooting-ranges", title: "Shooting ranges", line: "12 courses, 42 golds", kind: "range" },
  challenges: { href: "/challenges", title: "Challenges", image: `${F}/phone/fitness-app.webp`, line: `All ${challenges.length} challenges`, kind: "trophy" },
  properties: { href: "/properties", title: "Garages", image: `${F}/properties/jasons-place.webp`, line: `${properties.length} garages and hideouts`, kind: "garage" },
  fences: { href: "/where-to-find/fences", title: "Fences", image: `${F}/jewelry-stores-and-pawn-shops/joyeria-empenos.webp`, line: "Where to sell stolen goods", kind: "money" },
  radio: { href: "/radio", title: "Radio", line: `${stationPages.length} stations`, kind: "radio" },
  trophies: { href: "/trophies", title: "Trophies", line: "Tick off every trophy", kind: "trophy" },
  locations: { href: "/locations", title: "Locations", image: `${F}/locations/key-lento.webp`, line: `${locations.length + extras.locations.length} in the game`, kind: "location" },
  characters: { href: "/characters", title: "Characters", image: `${F}/characters/kenton-rees.webp`, line: `${characters.length + extras.characters.length} in the game`, kind: "character" },
  businesses: { href: "/businesses", title: "Businesses", image: `${F}/businesses/the-rusty-anchor.webp`, line: `${businesses.length + extras.businesses.length} in the game`, kind: "business" },
  manufacturers: { href: "/manufacturers", title: "Manufacturers", image: `${F}/manufacturers/karin.webp`, line: `${manufacturers.length} in the game`, kind: "vehicle" },
  ammuNation: { href: "/ammu-nation-locations", title: "Ammu-Nation", image: `${F}/brands/ammu-nation.webp`, line: `All ${ammuNationStores.length} gun stores`, kind: "gunstore" },
  clothing: { href: "/clothing", title: "Clothing", line: `${clothing.length + extras.clothing.length} in the game`, kind: "clothing" },
  animals: { href: "/animals", title: "Animals", image: `${F}/animals/american-alligator.webp`, line: `${animals.length + extras.animals.length} in the game`, kind: "animal" },
  activities: { href: "/activities", title: "Activities", image: `${F}/activities/treasure-diving.webp`, line: `${activities.length + extras.activities.length} in the game`, kind: "activity" },
  brands: { href: "/brands", title: "Brands", image: `${F}/brands/eris.webp`, line: `${brands.length + extras.brands.length} in the game`, kind: "brand" },
} satisfies Record<string, Hub>;

export type HubKey = keyof typeof hubs;

/**
 * Homepage order: each destination exactly once. Hubs whose detail pages are
 * still thin (manufacturers, brands, animals, activities, businesses,
 * characters, clothing) are left off the homepage until they get real text.
 */
export const homeHubs: Hub[] = (
  [
    "map", "cheats", "fences", "ammuNation", "whereToFind", "collectibles", "missions", "money", "vehicles", "weapons",
    "shootingRanges", "trophies", "radio", "stores",
  ] as HubKey[]
).map((key) => hubs[key]);

export function pickHubs(keys: HubKey[]): Hub[] {
  return keys.map((key) => hubs[key]);
}
