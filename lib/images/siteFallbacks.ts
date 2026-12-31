/**
 * Thematic real-photo fallbacks so cards and detail headers are never blank
 * dark-gradient plates. Uses repo photos only: no trailer-frame strips, no HUD
 * screenshots, and no cars on lifts.
 */
import { locationPhoto, type SitePhoto } from "@/lib/images/locationPhotos";

export type { SitePhoto };

const photo = (src: string, alt: string): SitePhoto => ({ src, alt });

export const AMMU_PHOTO = photo(
  "/images/challenges/challenge-well-armed.webp",
  "A gun-shop wall of rifles above a glass counter of pistols and ammunition"
);

export const RANGE_PHOTO = photo(
  "/images/where-to-find/shooting-ranges.webp",
  "An indoor shooting range with paper targets, a bench, and ear protection"
);

export const ARMORY_PHOTO = photo(
  "/images/challenges/challenge-heavily-armed.webp",
  "An armory wall of rifles and shotguns, with ammo crates, a helmet, and body armor nearby"
);

const SHOWROOM = (slug: string, alt: string) => photo(`/images/showroom/vehicles/${slug}.webp`, alt);

/** Flagship coastal showroom still for each manufacturer, when PR #168 has one. */
export const MANUFACTURER_SHOWROOM: Record<string, SitePhoto> = {
  bravado: SHOWROOM("bravado-banshee", "Bravado Banshee on the coastal showroom road"),
  vapid: SHOWROOM("vapid-ganado", "Vapid Ganado on the coastal showroom road"),
  pegassi: SHOWROOM("pegassi-zorrusso", "Pegassi Zorrusso on the coastal showroom road"),
  canis: SHOWROOM("canis-gunrunner-kamacho", "Canis Gunrunner Kamacho on the coastal showroom road"),
  dinka: SHOWROOM("dinka-enduro", "Dinka Enduro on the coastal showroom road"),
  grotti: SHOWROOM("grotti-cheetah-1995", "’95 Grotti Cheetah on the coastal showroom road"),
  benefactor: SHOWROOM("benefactor-schafter-v12", "Benefactor Schafter V12 on the coastal showroom road"),
  shitzu: SHOWROOM("shitzu-squalo", "Shitzu Squalo on the coastal showroom water"),
  western: SHOWROOM("western-zombie-bobber", "Western Zombie Bobber on the coastal showroom road"),
  nagasaki: SHOWROOM("nagasaki-carbon-rs", "Nagasaki Carbon RS on the coastal showroom road"),
  buckingham: SHOWROOM("buckingham-maverick", "Buckingham Maverick on the coastal showroom"),
  crest: SHOWROOM("crest-kayak", "Crest Kayak on the coastal showroom water"),
  imponte: SHOWROOM("imponte-phoenix", "Imponte Phoenix on the coastal showroom road"),
  truffade: SHOWROOM("truffade-thrax", "Truffade Thrax on the coastal showroom road"),
};

/** Real photos for makers that do not yet have a confirmed showroom still. */
export const MANUFACTURER_FALLBACK: Record<string, SitePhoto> = {
  ...MANUFACTURER_SHOWROOM,
  declasse: photo("/images/footage/manufacturers/declasse-86-rancher.webp", "Declasse '86 Rancher"),
  gallivanter: photo("/images/footage/manufacturers/gallivanter-baller-st-d.webp", "Gallivanter Baller ST-D"),
  karin: photo("/images/footage/manufacturers/karin.webp", "The rear of a white Karin pickup, with KARIN stamped on the tailgate"),
  albany: SHOWROOM("vapid-stanier-1955", "A classic sedan on the coastal showroom road"),
  annis: SHOWROOM("dinka-enduro", "A sports bike on the coastal showroom road"),
  obey: SHOWROOM("benefactor-schafter-v12", "An executive sedan on the coastal showroom road"),
  cheval: SHOWROOM("imponte-phoenix", "A sedan on the coastal showroom road"),
  dewbauchee: SHOWROOM("grotti-cheetah-1995", "A sports coupe on the coastal showroom road"),
  overflod: SHOWROOM("pegassi-tempesta", "A supercar on the coastal showroom road"),
  pfister: SHOWROOM("truffade-thrax", "A high-performance sports car on the coastal showroom road"),
  docktease: SHOWROOM("shitzu-squalo", "A boat on the coastal showroom water"),
  speedophile: SHOWROOM("speeder-700-gt", "A speedboat on the coastal showroom water"),
};

export function manufacturerPhoto(slug: string): SitePhoto | undefined {
  return MANUFACTURER_FALLBACK[slug];
}

const CHALLENGE_UNIQUE: Record<string, SitePhoto> = {
  "speed-kills": photo("/images/challenges/challenge-speed-kills.webp", "A neon alley fight at night"),
  "melee-combat": photo("/images/challenges/challenge-melee-combat.webp", "A close-quarters melee fight in a brick alley"),
  "explosive-combat": photo("/images/challenges/challenge-explosive-combat.webp", "A vehicle exploding in a city street at night"),
  headshots: photo("/images/challenges/challenge-headshots.webp", "A scoped view down a dark corridor"),
  "drive-bys": photo("/images/challenges/challenge-drive-bys.webp", "A drive-by on a wet neon street at night"),
  "stealth-sniping": photo("/images/challenges/challenge-stealth-sniping.webp", "A sniper overlooking a moonlit industrial yard"),
  incendiary: photo("/images/challenges/challenge-incendiary.webp", "A fire burning beside barrels at dusk"),
  "revolver-headshots": photo("/images/challenges/challenge-revolver-headshots.webp", "A revolver aimed down a sunny palm street"),
  "long-range-sniping": photo("/images/challenges/challenge-long-range-sniping.webp", "A scoped sniper rifle overlooking a distant city"),
  "high-explosive": photo("/images/challenges/challenge-high-explosive.webp", "A large explosion among buildings at sunset"),
  mugging: photo("/images/challenges/challenge-mugging.webp", "A street mugging in a rainy neon alley"),
  "vehicle-modder": photo("/images/challenges/challenge-vehicle-modder.webp", "A modified sports car in a neon-lit mod shop"),
  "well-armed": AMMU_PHOTO,
  "well-groomed": photo("/images/challenges/challenge-well-groomed.webp", "A dark salon with leather barber chairs and a sunset city view"),
  "stylishly-armed": photo("/images/challenges/challenge-stylishly-armed.webp", "A luxury gun boutique with pistols in a glass case"),
  "well-dressed": photo("/images/challenges/challenge-well-dressed.webp", "A clothing boutique with suits on mannequins"),
  "custom-ride": photo("/images/challenges/challenge-custom-ride.webp", "A custom sports car parked on a wet neon street at night"),
  "heavily-armed": ARMORY_PHOTO,
  "serious-modder": photo("/images/challenges/challenge-serious-modder.webp", "Two heavily modified sports cars in a dark mod shop"),
  "drawbridge-jump": photo("/images/challenges/challenge-drawbridge-jump.webp", "A car jumping a raised drawbridge at sunset"),
  skyscrapers: photo("/images/challenges/challenge-skyscrapers.webp", "A figure looking over the Vice City skyline from a rooftop"),
  "8-ball-break": photo("/images/challenges/challenge-8-ball-break.webp", "A pool table with balls racked under neon lights"),
  "alligator-kills": photo("/images/challenges/challenge-alligator-kills.webp", "An alligator in a marsh at golden hour"),
  angler: photo("/images/challenges/challenge-angler.webp", "A person fishing from a wooden dock at sunset"),
  "balanced-workout": photo("/images/challenges/challenge-balanced-workout.webp", "A gym with treadmills, weights, and palm trees outside"),
  "basketball-pro": photo("/images/challenges/challenge-basketball-pro.webp", "A basketball dropping through a hoop at sunset"),
  "basketball-rookie": photo("/images/challenges/challenge-basketball-rookie.webp", "A player shooting on an outdoor basketball court"),
  "basketball-streak": photo("/images/challenges/challenge-basketball-streak.webp", "A basketball passing through a hoop at dusk"),
  "basketball-tour": photo("/images/challenges/challenge-basketball-tour.webp", "An outdoor basketball hoop beside a rural road"),
  "big-fish": photo("/images/challenges/challenge-big-fish.webp", "An angler holding a large fish on the beach at sunset"),
  "black-hole-wrecks": photo("/images/challenges/challenge-black-hole-wrecks.webp", "A diver exploring a sunken shipwreck"),
  "cardio-regime": photo("/images/challenges/challenge-cardio-regime.webp", "Two runners on a beachfront path at sunset"),
  carjacking: photo("/images/challenges/challenge-carjacking.webp", "A person opening a car door on a neon street at night"),
  "carjacking-pro": photo("/images/challenges/challenge-carjacking-pro.webp", "Sports cars parked in a wet neon garage"),
  "carjacking-spree": photo("/images/challenges/challenge-carjacking-spree.webp", "Rows of cars inside a bright garage"),
  "catch-of-the-day": photo("/images/challenges/challenge-catch-of-the-day.webp", "Fish, a tackle box, and a rod on a wooden dock"),
  "collectible-cards": photo("/images/challenges/challenge-collectible-cards.webp", "Collectible cards spread on a wooden table"),
  "cop-car-theft": photo("/images/challenges/challenge-cop-car-theft.webp", "A police car with lights on a wet night street"),
  "cop-tow": photo("/images/challenges/challenge-cop-tow.webp", "A tow truck hauling a police car"),
  "cop-weapon-theft": photo("/images/challenges/challenge-cop-weapon-theft.webp", "Weapons in the open trunk of a police car at night"),
  "double-hole-in-one": photo("/images/challenges/challenge-double-hole-in-one.webp", "A golf ball beside the hole on a sunset green"),
  encyclopedia: photo("/images/challenges/challenge-encyclopedia.webp", "An open field guide with binoculars on a wooden table"),
  "foot-travel": photo("/images/challenges/challenge-foot-travel.webp", "A person walking a beach path at sunset"),
  "golf-pro": photo("/images/challenges/challenge-golf-pro.webp", "A golfer swinging on a palm-lined course"),
  "grocery-shopper": photo("/images/challenges/challenge-grocery-shopper.webp", "A convenience store with drink coolers, liquor shelves, and a grocery basket"),
  "nest-egg": photo("/images/challenges/challenge-nest-egg.webp", "An open briefcase of cash beside a vault of gold bars"),
  "golf-rookie": photo("/images/challenges/challenge-golf-rookie.webp", "A golfer swinging on a palm-lined course at sunset"),
  "gym-member": photo("/images/challenges/challenge-gym-member.webp", "A person walking into a bright gym"),
  "helipad-flyovers": photo("/images/challenges/challenge-helipad-flyovers.webp", "A helicopter flying low over a coastal helipad"),
  "hunting-spree": photo("/images/challenges/challenge-hunting-spree.webp", "A hunter watching wildlife in misty woods"),
  "legendary-hunter": photo("/images/challenges/challenge-legendary-hunter.webp", "A large wild cat in a sunlit forest"),
  marksman: photo("/images/challenges/challenge-marksman.webp", "A shooter aiming at targets on an indoor range"),
  "mugging-spree": photo("/images/challenges/challenge-mugging-spree.webp", "A street robbery on a rainy neon sidewalk"),
  "oceanarium-jump": photo("/images/challenges/challenge-oceanarium-jump.webp", "Skydivers descending toward a coastal oceanarium"),
  "pool-streak": photo("/images/challenges/challenge-pool-streak.webp", "A pool table in a dim bar"),
  "pro-angler": photo("/images/challenges/challenge-pro-angler.webp", "An angler with a boat full of fish at sunset"),
  "pro-cyclist": photo("/images/challenges/challenge-pro-cyclist.webp", "A cyclist riding a coastal road at sunset"),
  "pro-marksman": photo("/images/challenges/challenge-pro-marksman.webp", "A shooter on an outdoor range at sunset"),
  "pro-swimmer": photo("/images/challenges/challenge-pro-swimmer.webp", "A swimmer in turquoise coastal water"),
  "rail-tour": photo("/images/challenges/challenge-rail-tour.webp", "A passenger train traveling through palm country"),
  "rally-winner": photo("/images/challenges/challenge-rally-winner.webp", "Rally cars racing on a dirt track"),
  "road-trip": photo("/images/challenges/challenge-road-trip.webp", "A driver looking down a coastal highway at sunset"),
  "southwind-cycle": photo("/images/challenges/challenge-southwind-cycle.webp", "A cyclist riding toward a beach bar at dusk"),
  "stick-up-spree": photo("/images/challenges/challenge-stick-up-spree.webp", "A masked figure leaving a store at night"),
  "stick-ups": photo("/images/challenges/challenge-stick-ups.webp", "A robbery inside a convenience store"),
  "strength-regime": photo("/images/challenges/challenge-strength-regime.webp", "A dumbbell rack on a sunny beach gym deck"),
  "tequesta-swim": photo("/images/challenges/challenge-tequesta-swim.webp", "A swimmer crossing open water toward an island"),
  throttled: photo("/images/challenges/challenge-throttled.webp", "A sports car speeding down a wet highway at dusk"),
  "top-speed": photo("/images/challenges/challenge-top-speed.webp", "A motorcycle and sports car racing at sunset"),
  "train-jump": photo("/images/challenges/challenge-train-jump.webp", "A motorcycle jumping toward a moving train"),
  "train-landing": photo("/images/challenges/challenge-train-landing.webp", "A small plane flying low over a freight train"),
  "triple-bank": photo("/images/challenges/challenge-triple-bank.webp", "A pool table with balls near the rails"),
  "underwater-discoveries": photo("/images/challenges/challenge-underwater-discoveries.webp", "A diver exploring underwater ruins"),
  "underwater-treasures": photo("/images/challenges/challenge-underwater-treasures.webp", "A diver opening a treasure chest on the ocean floor"),
  "vehicle-discovery": photo("/images/challenges/challenge-vehicle-discovery.webp", "A person looking over a lot of parked cars"),
  "waink-locations": photo("/images/challenges/challenge-waink-locations.webp", "A person photographing a flamingo statue"),
  "waning-sands-run": photo("/images/challenges/challenge-waning-sands-run.webp", "A runner on a beach boardwalk at sunset"),
  wheelie: photo("/images/challenges/challenge-wheelie.webp", "A motorcycle doing a wheelie on a coastal road"),
  "winning-streak": photo("/images/challenges/challenge-winning-streak.webp", "Three sports cars racing at sunset"),
  zoologist: photo("/images/challenges/challenge-zoologist.webp", "An alligator in a marsh viewed by a naturalist"),
};

const CHALLENGE_CATEGORY: Record<string, SitePhoto[]> = {
  combat: [
    photo("/images/challenges/challenge-speed-kills.webp", "A neon alley fight at night"),
    ARMORY_PHOTO,
    AMMU_PHOTO,
  ],
  criminal: [
    photo("/images/challenges/challenge-mugging.webp", "A street mugging in a rainy neon alley"),
    photo("/images/footage/places/pay-n-spray-key-lento.webp", "Pay 'n' Spray Key Lento"),
    photo("/images/where-to-find/fences.webp", "A fence shop interior"),
    photo("/images/where-to-find/payday-loans.webp", "A payday loans storefront"),
  ],
  exploration: [
    photo("/images/locations/downtown-vice-city.webp", "Rainy neon downtown Vice City at night"),
    photo("/images/locations/lake-leonida.webp", "Misty Lake Leonida shoreline"),
    photo("/images/footage/activities/treasure-diving.webp", "Treasure diving off the Leonida coast"),
    photo("/images/where-to-find/collectibles.webp", "Collectibles laid out on a wooden table"),
  ],
  fitness: [
    photo("/images/where-to-find/gyms.webp", "An open-air gym facing the ocean at sunset"),
    photo("/images/locations/waning-sands.webp", "A Waning Sands beach-town street"),
    photo("/images/locations/shore-drive.webp", "Shore Drive along the beach"),
  ],
  shopping: [
    photo("/images/footage/places/sarenas-bargain-store.webp", "Inside Sarena's Bargain Store"),
    photo("/images/where-to-find/liquor-stores.webp", "A liquor store interior"),
    photo("/images/footage/brands/fleeca.webp", "A Fleeca Bank teller counter"),
    photo("/images/where-to-find/fast-food.webp", "A pastel diner on the waterfront at sunset"),
  ],
  sports: [
    photo("/images/where-to-find/gyms.webp", "An open-air gym facing the ocean at sunset"),
    photo("/images/locations/ocean-beach.webp", "Ocean Beach shoreline with lifeguard towers"),
    photo("/images/where-to-find/collectibles.webp", "Collectibles laid out on a wooden table"),
  ],
  survival: [
    photo("/images/footage/animals/american-alligator.webp", "An alligator on a grassy bank"),
    RANGE_PHOTO,
    photo("/images/footage/activities/treasure-diving.webp", "Diving in Leonida waters"),
    ARMORY_PHOTO,
  ],
  vehicle: [
    SHOWROOM("bravado-banshee", "A sports car on the coastal showroom road"),
    SHOWROOM("vapid-dominator-buggy", "An off-road buggy on the coastal showroom road"),
    photo("/images/where-to-find/garages.webp", "Cars parked on the floor of a luxury garage"),
    photo("/images/locations/vice-city-international-airport.webp", "Vice City International Airport"),
  ],
};

function hash(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h;
}

function pick(list: SitePhoto[], seed: string) {
  return list[hash(seed) % list.length];
}

export function challengePhoto(slug: string, category?: string): SitePhoto {
  if (CHALLENGE_UNIQUE[slug]) return CHALLENGE_UNIQUE[slug];
  const pool = (category && CHALLENGE_CATEGORY[category]) || CHALLENGE_CATEGORY.combat;
  return pick(pool, slug);
}

const KIND_POOL: Record<string, SitePhoto[]> = {
  location: [
    photo("/images/locations/downtown-vice-city.webp", "Downtown Vice City at night"),
    photo("/images/locations/ocean-beach.webp", "Ocean Beach shoreline"),
    photo("/images/official/locations/vice-city.webp", "The Vice City sign at dusk"),
    photo("/images/official/media/screenshots-places-vice-city-vice-city-05.webp", "Vice City streets"),
    photo("/images/official/media/screenshots-places-leonida-keys-leonida-keys-04.webp", "The Leonida Keys"),
  ],
  challenge: [
    photo("/images/challenges/challenge-speed-kills.webp", "A neon alley fight at night"),
    photo("/images/where-to-find/gyms.webp", "An open-air gym facing the ocean"),
    SHOWROOM("bravado-banshee", "A sports car on the coastal showroom road"),
  ],
  gunstore: [AMMU_PHOTO, ARMORY_PHOTO, photo("/images/footage/brands/ammu-nation.webp", "An Ammu-Nation storefront")],
  range: [RANGE_PHOTO, ARMORY_PHOTO],
  vehicle: [
    SHOWROOM("bravado-banshee", "Bravado Banshee on the coastal showroom road"),
    SHOWROOM("vapid-ganado", "Vapid Ganado on the coastal showroom road"),
    SHOWROOM("pegassi-tempesta", "Pegassi Tempesta on the coastal showroom road"),
    SHOWROOM("grotti-cheetah-1995", "’95 Grotti Cheetah on the coastal showroom road"),
  ],
  manufacturer: [
    SHOWROOM("bravado-banshee", "A showroom sports car"),
    SHOWROOM("truffade-thrax", "A showroom supercar"),
    SHOWROOM("canis-gunrunner-kamacho", "A showroom off-roader"),
  ],
  mission: [
    photo("/images/footage/characters/moses-watkins.webp", "Moses Watkins in a garage"),
    photo("/images/official/media/screenshots-people-jason-duval-jason-duval-06.webp", "Jason Duval"),
    photo("/images/official/media/screenshots-people-lucia-caminos-lucia-caminos-06.webp", "Lucia Caminos"),
    photo("/images/locations/downtown-vice-city.webp", "Downtown Vice City at night"),
    photo("/images/locations/stockyard.webp", "A Stockyard alley with murals"),
  ],
  trophy: [
    photo("/images/where-to-find/collectibles.webp", "Collectibles laid out on a wooden table"),
    photo("/images/where-to-find/gyms.webp", "An open-air gym facing the ocean"),
    RANGE_PHOTO,
    SHOWROOM("truffade-thrax", "A supercar on the coastal showroom road"),
    photo("/images/locations/rialto-islands.webp", "Luxury waterfront villas"),
  ],
  cheat: [
    SHOWROOM("vapid-dominator-65", "A muscle car on the coastal showroom road"),
    ARMORY_PHOTO,
    photo("/images/where-to-find/gyms.webp", "An open-air gym facing the ocean"),
    photo("/images/locations/washington-beach.webp", "Washington Beach at night"),
  ],
  brand: [
    photo("/images/footage/brands/fleeca.webp", "A Fleeca Bank teller counter"),
    photo("/images/footage/brands/eris.webp", "Eris sportswear"),
    photo("/images/where-to-find/fast-food.webp", "A pastel diner on the waterfront"),
    photo("/images/where-to-find/footwear-stores.webp", "A footwear store"),
    photo("/images/challenges/challenge-well-dressed.webp", "A clothing boutique"),
  ],
  collectible: [
    photo("/images/where-to-find/collectibles.webp", "Collectibles laid out on a wooden table"),
    photo("/images/footage/locations/la-perle.webp", "Highway signs for La Perle and Mariana County"),
    photo("/images/official/media/screenshots-places-leonida-keys-leonida-keys-01.webp", "The Leonida Keys from the air"),
  ],
  news: [
    photo("/images/official/media/screenshots-places-vice-city-vice-city-02.webp", "A Vice City balcony overlooking the beach at sunset"),
    photo("/images/official/media/screenshots-people-jason-and-lucia-jason-and-lucia-01.webp", "Jason Duval and Lucia Caminos"),
    photo("/images/official/media/screenshots-places-leonida-keys-leonida-keys-01.webp", "The Leonida Keys from the air"),
    photo("/images/locations/ocean-beach.webp", "Ocean Beach shoreline"),
    photo("/images/official/media/screenshots-places-vice-city-vice-city-05.webp", "Vice City streets"),
    photo("/images/showroom/vehicles/bravado-banshee.webp", "A Bravado Banshee on the coastal showroom road"),
    photo("/images/official/news/announcement.webp", "A Grand Theft Auto VI announcement"),
    photo("/images/official/locations/vice-city.webp", "The Vice City sign at dusk"),
  ],
  animal: [
    photo("/images/footage/animals/american-alligator.webp", "An alligator on a grassy bank"),
    photo("/images/footage/animals/shark.webp", "A shark in Leonida waters"),
    photo("/images/official/media/screenshots-places-grassrivers-grassrivers-03.webp", "The Grassrivers wetlands"),
    photo("/images/official/media/screenshots-places-leonida-keys-leonida-keys-04.webp", "Waters around the Leonida Keys"),
  ],
  activity: [
    photo("/images/where-to-find/gyms.webp", "An open-air gym facing the ocean"),
    photo("/images/footage/activities/treasure-diving.webp", "Treasure diving"),
    SHOWROOM("shitzu-squalo", "A boat on the water"),
    photo("/images/locations/gambit-bay.webp", "Gambit Bay at sunset"),
  ],
  store: [
    photo("/images/footage/places/sarenas-bargain-store.webp", "Inside a bargain store"),
    photo("/images/where-to-find/fast-food.webp", "A waterfront diner"),
    photo("/images/where-to-find/liquor-stores.webp", "A liquor store"),
    photo("/images/where-to-find/electronics-stores.webp", "An electronics store"),
  ],
  business: [
    photo("/images/footage/businesses/the-rusty-anchor.webp", "Inside The Rusty Anchor"),
    photo("/images/footage/businesses/delights.webp", "The Delights Cabaret sign at night"),
    photo("/images/where-to-find/cafes.webp", "A cafe storefront"),
  ],
  clothing: [
    photo("/images/challenges/challenge-well-dressed.webp", "A clothing boutique"),
    photo("/images/challenges/challenge-well-groomed.webp", "A salon with barber chairs"),
    photo("/images/where-to-find/footwear-stores.webp", "A footwear store"),
  ],
  clothingstore: [
    photo("/images/challenges/challenge-well-dressed.webp", "A clothing boutique"),
    photo("/images/where-to-find/footwear-stores.webp", "A footwear store"),
  ],
  salon: [photo("/images/challenges/challenge-well-groomed.webp", "A salon with barber chairs")],
  tattoo: [photo("/images/locations/stockyard.webp", "A mural-lined Stockyard alley")],
  weapon: [AMMU_PHOTO, ARMORY_PHOTO],
  money: [
    photo("/images/footage/money-methods/sell-cars-to-moses.webp", "Selling a car to Moses"),
    photo("/images/where-to-find/fences.webp", "A fence shop"),
    photo("/images/footage/brands/fleeca.webp", "A Fleeca Bank teller counter"),
  ],
  guide: [
    photo("/images/locations/downtown-vice-city.webp", "Downtown Vice City at night"),
    photo("/images/where-to-find/collectibles.webp", "Collectibles laid out on a wooden table"),
    SHOWROOM("vapid-ganado", "A vehicle on the coastal showroom road"),
  ],
  character: [
    photo("/images/footage/characters/moses-watkins.webp", "Moses Watkins in a garage"),
    photo("/images/official/media/screenshots-people-jason-and-lucia-jason-and-lucia-04.webp", "Jason and Lucia"),
  ],
  phone: [
    photo("/images/footage/brands/fleeca.webp", "A Fleeca Bank teller counter"),
    photo("/images/where-to-find/electronics-stores.webp", "An electronics store"),
  ],
  radio: [
    photo("/images/where-to-find/collectibles.webp", "Collectibles laid out on a wooden table"),
    photo("/images/locations/washington-beach.webp", "Washington Beach at night"),
  ],
  property: [
    photo("/images/properties/interior-oceanfront-condo.webp", "An oceanfront condo interior"),
    photo("/images/where-to-find/garages.webp", "Cars parked in a luxury garage"),
  ],
  garage: [photo("/images/where-to-find/garages.webp", "Cars parked in a luxury garage")],
  mod: [
    photo("/images/challenges/challenge-vehicle-modder.webp", "A modified sports car in a mod shop"),
    photo("/images/footage/places/pay-n-spray-key-lento.webp", "Pay 'n' Spray Key Lento"),
  ],
};

const DEFAULT_POOL = KIND_POOL.location;

export function fallbackPhoto(title: string, kind?: string): SitePhoto {
  const pool = (kind && KIND_POOL[kind]) || DEFAULT_POOL;
  return pick(pool, `${kind ?? ""}:${title}`);
}

/** Distinct still from a kind pool, wrapping when the list is longer than the pool. */
export function fallbackPhotoAt(kind: string, index: number): SitePhoto {
  const pool = KIND_POOL[kind] || DEFAULT_POOL;
  return pool[((index % pool.length) + pool.length) % pool.length];
}

export function trophyPhoto(slug: string, name: string): SitePhoto {
  const key = `${slug} ${name}`.toLowerCase();
  if (/shoot|gun|pistol|marksman/.test(key)) return RANGE_PHOTO;
  if (/fish|bait|tackle|angler/.test(key)) return photo("/images/footage/activities/treasure-diving.webp", "Diving in Leonida waters");
  if (/stunt|race|road|whip|wheel/.test(key)) return SHOWROOM("truffade-thrax", "A supercar on the coastal showroom road");
  if (/cash|money|withdraw|dollar|price/.test(key)) return photo("/images/footage/brands/fleeca.webp", "A Fleeca Bank teller counter");
  if (/shop|retail|treat|therapy/.test(key)) return photo("/images/challenges/challenge-well-dressed.webp", "A clothing boutique");
  if (/box|garage|property/.test(key)) return photo("/images/where-to-find/garages.webp", "Cars parked in a luxury garage");
  if (/card|deck|collect/.test(key)) return photo("/images/where-to-find/collectibles.webp", "Collectibles laid out on a wooden table");
  if (/animal|pest|hunt/.test(key)) return photo("/images/footage/animals/american-alligator.webp", "An alligator on a grassy bank");
  if (/mental|yoga|meditat/.test(key)) return photo("/images/locations/lake-leonida.webp", "Misty Lake Leonida shoreline");
  return fallbackPhoto(name, "trophy");
}

export function cheatFallback(category: string, name: string): SitePhoto {
  if (category === "combat") return ARMORY_PHOTO;
  if (category === "vehicle") return SHOWROOM("vapid-dominator-65", "A muscle car on the coastal showroom road");
  if (category === "player") return photo("/images/where-to-find/gyms.webp", "An open-air gym facing the ocean");
  return fallbackPhoto(name, "cheat");
}

export function photoForLocationSlug(slug: string): SitePhoto | undefined {
  return locationPhoto(slug);
}
