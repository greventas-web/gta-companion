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
import { confirmedVehicles } from "@/data/vehicles";
import { ammuNationStores } from "@/src/data/launch/launch-facts";

export type Hub = {
  href: string;
  title: string;
  /** A real in-game still. Official Rockstar files are credited on the page. */
  image?: string;
  /** What the photo actually shows. */
  imageAlt?: string;
  /** Count or short meta line under the title. */
  line: string;
  /** Icon kind for SimpleCard. */
  kind: string;
};

const F = "/images/footage";
const O = "/images/official";

/**
 * Every hub tile on the site, in order of usefulness. The homepage shows all of
 * them once; other hub pages pick from this list so a destination always has
 * the same title, photo and meta line.
 */
export const hubs = {
  map: { href: "/map", title: "Map", image: `${O}/locations/vice-city-2560.webp`, imageAlt: "The Vice City sign. Image: Rockstar Games", line: "Find anything in Leonida", kind: "location" },
  missions: { href: "/missions", title: "Missions", image: `${O}/media/screenshots-people-jason-duval-jason-duval-01.webp`, imageAlt: "Jason Duval. Image: Rockstar Games", line: "Tick off every story mission", kind: "mission" },
  weapons: { href: "/weapons", title: "Weapons", image: "/images/armory/weapons/hawk-little-morgan-cover.webp", imageAlt: "Hawk & Little Morgan engraved revolver", line: `${weapons.length} in the game`, kind: "weapon" },
  vehicles: { href: "/vehicles", title: "Vehicles", image: `${O}/vehicles/grotti-cheetah-1995-01-2560.webp`, imageAlt: "A Grotti Cheetah. Image: Rockstar Games", line: `${confirmedVehicles.length} in the catalog`, kind: "vehicle" },
  cheats: { href: "/cheats", title: "Cheats", image: `${O}/media/artwork-jason-and-lucia-02-jason-and-lucia-02-landscape.webp`, imageAlt: "Jason and Lucia on a Vice City dock. Image: Rockstar Games", line: `${cheatList.length} cheats and codes`, kind: "cheat" },
  collectibles: { href: "/collectibles", title: "Collectibles", image: `${O}/media/screenshots-places-leonida-keys-leonida-keys-01.webp`, imageAlt: "The Leonida Keys in daylight. Image: Rockstar Games", line: "Cards, flamingos, stunts", kind: "collectible" },
  money: { href: "/guides/make-money-fast", title: "Make money", image: `${F}/money-methods/kenton-treasure-diving.webp`, imageAlt: "A diver opening a chest on the sea floor", line: "Fastest cash by chapter", kind: "money" },
  whereToFind: { href: "/where-to-find", title: "Where to find", image: `${F}/places/uncle-jacks-liquor-bayside.webp`, imageAlt: "Uncle Jack's Liquor in Bayside", line: "Shops, garages, barbers", kind: "store" },
  stores: { href: "/stores", title: "Stores", image: `${O}/media/screenshots-places-vice-city-vice-city-09.webp`, imageAlt: "A Vice City street under an overpass. Image: Rockstar Games", line: `${stores.length + extras.stores.length} in the game`, kind: "store" },
  shootingRanges: { href: "/shooting-ranges", title: "Shooting ranges", image: `${O}/frames/shooting-range.webp`, imageAlt: "A shooting range course. Image: Rockstar Games", line: "12 courses, 42 golds", kind: "range" },
  challenges: { href: "/challenges", title: "Challenges", image: `${O}/frames/gym-workout.webp`, imageAlt: "A gym workout. Image: Rockstar Games", line: `All ${challenges.length} challenges`, kind: "trophy" },
  properties: { href: "/properties", title: "Garages", image: `${F}/properties/jasons-place.webp`, imageAlt: "Jason's place", line: `${properties.length} garages and hideouts`, kind: "garage" },
  fences: { href: "/where-to-find/fences", title: "Fences", image: `${F}/guides/watkins-auto-parts-moses.webp`, imageAlt: "Watkins Auto Parts in Port Gellhorn", line: "Where to sell stolen goods", kind: "money" },
  radio: { href: "/radio", title: "Radio", image: `${O}/news/radio-stations.webp`, imageAlt: "GTA 6 radio stations. Image: Rockstar Games", line: `${stationPages.length} stations`, kind: "radio" },
  trophies: { href: "/trophies", title: "Trophies", image: `${O}/frames/parachuting.webp`, imageAlt: "A parachute over Vice City in daylight. Image: Rockstar Games", line: "Tick off every trophy", kind: "trophy" },
  locations: { href: "/locations", title: "Locations", image: `${O}/locations/ambrosia-2560.webp`, imageAlt: "Ambrosia. Image: Rockstar Games", line: `${locations.length + extras.locations.length} in the game`, kind: "location" },
  characters: { href: "/characters", title: "Characters", image: `${O}/characters/jason-duval.webp`, imageAlt: "Jason Duval. Image: Rockstar Games", line: `${characters.length + extras.characters.length} in the game`, kind: "character" },
  businesses: { href: "/businesses", title: "Businesses", image: `${F}/businesses/the-rusty-anchor.webp`, imageAlt: "The Rusty Anchor", line: `${businesses.length + extras.businesses.length} in the game`, kind: "business" },
  manufacturers: { href: "/manufacturers", title: "Manufacturers", image: "/images/showroom/vehicles/moses-sultan.webp", imageAlt: "A Karin Sultan on a sunlit Vice City coastal road", line: `${manufacturers.length} in the game`, kind: "vehicle" },
  ammuNation: { href: "/ammu-nation-locations", title: "Ammu-Nation", image: `${F}/brands/ammu-nation.webp`, imageAlt: "The Ammu-Nation sign at Chuck's Tackle and Shot", line: `All ${ammuNationStores.length} gun stores`, kind: "gunstore" },
  clothing: { href: "/clothing", title: "Clothing", image: `${F}/guides/big-shots-outfit.webp`, imageAlt: "An outfit from our gameplay", line: `${clothing.length + extras.clothing.length} in the game`, kind: "clothing" },
  animals: { href: "/animals", title: "Animals", image: `${O}/frames/wildcat.webp`, imageAlt: "A wildcat. Image: Rockstar Games", line: `${animals.length + extras.animals.length} in the game`, kind: "animal" },
  activities: { href: "/activities", title: "Activities", image: `${O}/activities/basketball.webp`, imageAlt: "A basketball court. Image: Rockstar Games", line: `${activities.length + extras.activities.length} in the game`, kind: "activity" },
  brands: { href: "/brands", title: "Brands", image: `${F}/brands/eris.webp`, imageAlt: "An Eris sign", line: `${brands.length + extras.brands.length} in the game`, kind: "brand" },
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
