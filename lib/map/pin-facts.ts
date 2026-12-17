import { assignCards } from "@/lib/media/assignCards.mjs";
import { LAYER_DEFS } from "@/lib/map/layers-core";
import type { MapCategoryId } from "@/lib/map/model";

/**
 * What a pin card can say beyond its own title.
 * How and reward lines are taken from the 100% guide already on the site.
 * Photos are official Rockstar stills or our own gameplay, never fan-site grabs.
 */
export type PinFact = {
  photo: string;
  alt: string;
  /** Rockstar stills are credited. Our gameplay stills are not. */
  rockstar: boolean;
  how?: string;
  reward?: string;
};

const FACTS: Partial<Record<MapCategoryId, PinFact>> = {
  locations: {
    photo: "/images/official/locations/vice-city-2560.webp",
    alt: "The Vice City sign at dusk, with a jet overhead",
    rockstar: true,
    how: "The in-game map names the region once you have visited it. Flying clears the fog fastest.",
  },
  businesses: {
    photo: "/images/footage/businesses/the-rusty-anchor.webp",
    alt: "The Rusty Anchor, from our gameplay",
    rockstar: false,
  },
  stores: {
    photo: "/images/official/frames/store-robbery.webp",
    alt: "Inside a Leonida store",
    rockstar: true,
    how: "Shops show on the map as you get close. Stock and clerks are on each store's page.",
  },
  weapons: {
    photo: "/images/official/weapons/girardi-es9.webp",
    alt: "A Girardi pistol, official still",
    rockstar: true,
    how: "Early guns are bought at Ammu-Nation or found in the world. Weapon pages say which.",
    reward: "100% asks for 50 standard weapons.",
  },
  activities: {
    photo: "/images/official/activities/basketball.webp",
    alt: "A basketball court in Leonida",
    rockstar: true,
  },
  vehicles: {
    photo: "/images/official/vehicles/grotti-cheetah-1995-01-2560.webp",
    alt: "A Grotti Cheetah, official still",
    rockstar: true,
    how: "Scan a new car with the WAiNK camera while you are in it or next to it.",
    reward: "100% needs 200 of 277 base models scanned.",
  },
  collectibles: {
    photo: "/images/official/frames/flamingo.webp",
    alt: "A flamingo, official still",
    rockstar: true,
  },
  missions: {
    photo: "/images/official/media/screenshots-people-jason-duval-jason-duval-01.webp",
    alt: "Jason Duval, official still",
    rockstar: true,
    how: "Story missions show as you play. This list stays spoiler-safe past Chapter 3.",
    reward: "Finishing the story is the first line of the 100% checklist.",
  },
  safehouses: {
    photo: "/images/footage/properties/jasons-place.webp",
    alt: "Jason's place, from our gameplay",
    rockstar: false,
    how: "A safehouse or garage you can use as a base. The properties guide lists the ones we have confirmed.",
  },
  properties: {
    photo: "/images/footage/properties/starlet-motel.webp",
    alt: "The Starlet Motel, from our gameplay",
    rockstar: false,
  },
  animals: {
    photo: "/images/official/frames/wildcat.webp",
    alt: "A wildcat, official still",
    rockstar: true,
    how: "Study animals through binoculars. Dogs and cats count as separate breeds.",
    reward: "100% needs 100 of 255 animals studied.",
  },
  characters: {
    photo: "/images/official/characters/jason-duval.webp",
    alt: "Jason Duval, official portrait",
    rockstar: true,
  },
  "stunt-jumps": {
    photo: "/images/official/vehicles/vapid-dominator-buggy-01-2560.webp",
    alt: "An off-road buggy. Image: Rockstar Games",
    rockstar: true,
    how: "Hit the ramp or gap once. Stunt spots can be filtered on the in-game map.",
    reward: "Any 300 of 397 stunts count for 100%. Cunning Stunts needs 250.",
  },
  "under-bridges": {
    photo: "/images/official/media/screenshots-places-port-gellhorn-port-gellhorn-01.webp",
    alt: "Port Gellhorn, official screenshot",
    rockstar: true,
    how: "Fly or drive under the span. A plane or helicopter clears most of them.",
    reward: "These count toward the 300 stunts needed for 100%.",
  },
  "knife-flights": {
    photo: "/images/official/locations/vice-city-2560.webp",
    alt: "The Vice City sign and skyline",
    rockstar: true,
    how: "Fly sideways through the gap in any plane.",
    reward: "Knife flights count toward the 300 stunts, and the set pays the Black Dragon Mallard.",
  },
  "base-jumps": {
    photo: "/images/official/frames/parachuting.webp",
    alt: "A parachute over Leonida",
    rockstar: true,
    how: "Jump, steer through the rings, and land in the pink circle.",
    reward: "Base jumps count toward the 300 stunts needed for 100%.",
  },
  cards: {
    photo: "/images/official/frames/nine1nine.webp",
    alt: "A Leonida storefront still",
    rockstar: true,
    how: "Look on shelves and walls indoors, and in yellow phone boxes and tool boxes outside. You cannot buy them.",
    reward: "15 of 18 sets count for 100%. Three full sets unlock Don't Touch My Deck.",
  },
  flamingos: {
    photo: "/images/official/frames/flamingo.webp",
    alt: "A flamingo, official still",
    rockstar: true,
    how: "Shoot the body of a flamingo with a black-and-white beak. Yellow-and-black beaks are decoration.",
    reward: "Any 100 of 125 count. Breaking 50 unlocks the Inflatable Flamingo cheat after the story.",
  },
  ranges: {
    photo: "/images/official/frames/shooting-range.webp",
    alt: "A shooting range course",
    rockstar: true,
    how: "Buy the $5 waiver at Griffin in Vice City or Rodgers Ranch in Port Gellhorn. Rent a gun for $10 if you need one.",
    reward: "All 42 golds count for 100%. Griffin has 18 timed courses and Rodgers Ranch 24 score courses.",
  },
  races: {
    photo: "/images/official/frames/track-racing.webp",
    alt: "A race in Leonida",
    rockstar: true,
    how: "Pay the entry and the vehicle fee, then finish the race.",
    reward: "30 of 40 unique races count for 100%.",
  },
  "drone-races": {
    photo: "",
    alt: "",
    rockstar: false,
    how: "Top Fun courses show on the map. The third race at a spot unlocks after the first two.",
    reward: "All 42 drone time trials count for 100%.",
  },
  hoops: {
    photo: "/images/official/activities/basketball.webp",
    alt: "A basketball court in Leonida",
    rockstar: true,
    reward: "90 basketball hoops count for 100%.",
  },
  leisure: {
    photo: "/images/official/frames/mini-golf.webp",
    alt: "Mini-golf in Leonida",
    rockstar: true,
    reward: "100% needs any 5 of 7 pool opponents, 2 of 3 mini-golf courses, and all 4 video games.",
  },
  waink: {
    photo: "/images/official/media/screenshots-places-grassrivers-grassrivers-04.webp",
    alt: "The Grassrivers, official screenshot",
    rockstar: true,
    how: "Hold D-pad Up and scan the landmark, sculpture, curiosity or tag.",
    reward: "100 scans count for 100% and for their own trophy.",
  },
  eggs: {
    photo: "/images/official/locations/mount-kalaga-2560.webp",
    alt: "Mount Kalaga, official still",
    rockstar: true,
    how: "An oddity or secret. The easter-egg guide stays spoiler-safe past Chapter 3.",
  },
  "gang-ops": {
    photo: "/images/official/frames/jewelry-robbery.webp",
    alt: "An armed robbery, official still",
    rockstar: true,
    how: "Clear the hideout and take every key valuable. Yellow map icons mark them from Chapter 1.",
    reward: "All 39 gang operations count toward the robbery line of 100%.",
  },
  banks: {
    photo: "/images/footage/brands/fleeca.webp",
    alt: "A Fleeca sign, from our gameplay",
    rockstar: false,
    how: "Bank jobs open after Credit Check. The cash is marked.",
    reward: "All 22 bank jobs count for 100%.",
  },
  payday: {
    photo: "/images/footage/payday-loans/cash-flow.webp",
    alt: "A payday loan shop, from our gameplay",
    rockstar: false,
    how: "The bills are marked and have to be cleaned before they spend.",
    reward: "All 7 payday loan shops count for 100%.",
  },
  "gun-stores": {
    photo: "/images/footage/brands/ammu-nation.webp",
    alt: "An Ammu-Nation sign, from our gameplay",
    rockstar: false,
    how: "The orange gun icon appears as you uncover the map.",
  },
  standouts: {
    photo: "/images/footage/vehicles/gunrunner-kamacho-on-the-road.webp",
    alt: "The Canis Gunrunner Kamacho on a Leonida road, from our gameplay",
    rockstar: false,
    how: "One-off vehicles. The vehicle page says where it sits and what you need to take it.",
  },
  "car-parts": {
    photo: "/images/official/editions/ultimate_edition_wyman_car_collection_01.webp",
    alt: "A classic car from the official collection stills",
    rockstar: true,
    how: "Pick up the piece. Collect every piece of that car to finish it.",
  },
  bottles: {
    photo: "/images/official/locations/leonida-keys.webp",
    alt: "The Leonida Keys, official still",
    rockstar: true,
    how: "Walk the shore and pick the bottle up.",
  },
  treasures: {
    photo: "/images/footage/money-methods/kenton-treasure-diving.webp",
    alt: "A diver opening a chest, from our gameplay",
    rockstar: false,
    how: "Island Dreams gives the scuba gear and the metal detector. Pan until it flashes green, then dig.",
    reward: "Five of Kenton's seven sets count for 100%.",
  },
  underwater: {
    photo: "/images/footage/activities/treasure-diving.webp",
    alt: "Treasure diving, from our gameplay",
    rockstar: false,
    how: "Dive the site. The BURG labs use safe code 80085.",
    reward: "All 33 underwater discoveries count for 100%.",
  },
};

const FALLBACK: PinFact = {
  photo: "",
  alt: "",
  rockstar: false,
};

const layerPhotos = new Map(
  assignCards(
    LAYER_DEFS.map((layer) => ({
      id: layer.id,
      title: `${layer.label} ${layer.blurb}`,
      kind: layer.entityType,
      preferred: FACTS[layer.id as MapCategoryId]?.photo || "",
    }))
  ).map((card: { id: string; src?: string; alt?: string }) => [card.id, card])
);

export function pinFact(id: MapCategoryId): PinFact {
  const base = FACTS[id] ?? FALLBACK;
  const photo = layerPhotos.get(id) as { src?: string; alt?: string } | undefined;
  if (!photo?.src) return { ...base, photo: "" };
  return {
    ...base,
    photo: photo.src,
    alt: photo.alt || base.alt,
    rockstar: photo.src.includes("/images/official/"),
  };
}
