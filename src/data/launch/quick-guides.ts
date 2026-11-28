/**
 * Quick answer guides for the most searched GTA 6 questions at launch
 * (Google suggest, November 19, 2026). Each page answers one question in a
 * few short sentences. Facts were checked before writing against two or more
 * reputable guides, or one outlet that played the release build. The fact
 * check lives outside the repo (launch-prep/seo-guides/factcheck.md); public
 * pages never list sources. Nothing past Chapter 3.
 */

import { longGuides } from "./long-guides";
import type { LongGuide } from "./long-guides/types";
import { safeCodesSources, shotgunSources, uniqueWeaponsSources } from "@/src/data/launch/batch10-sources";
import { cowboyHatSources, equipmentSources, finalFlushSources, meleeWeaponsSources, wymanCarsSources } from "@/src/data/launch/batch11-sources";
import { backroomsSources, hydeIslandSources, krakenSources, radioListSources } from "@/src/data/launch/batch12-sources";
import { ghostShipSources, jetSkiDogSources, marbelleHotelSources, murals1010Sources } from "@/src/data/launch/batch13-sources";
import { blackEagleSources, freddieGibbsSources, garageCodesSources, laPerleGarageSources, patchNotesSources, vamosSources } from "@/src/data/launch/batch14-sources";
import { halifaxSources, infernusSources, jasonsStashSources, randyWishListSources } from "@/src/data/launch/batch15-sources";
import { alienBaseSources, hellspawnSources, vercettiSources } from "@/src/data/launch/batch16-sources";
import { discoveredStylesSources, droneSources, partyHouseSources, redAppleOrchardSources, safeCodesExtraSources } from "@/src/data/launch/batch17-sources";
import { searchGapGuides } from "./search-gap-guides";

export type QuickGuideLink = {
  href: string;
  title: string;
  line?: string;
  image?: string;
  imageAlt?: string;
  kind?: string;
};

export type QuickGuide = {
  slug: string;
  /** Card link when it is not /guides/[slug] (long guides that replaced a quick guide). */
  href?: string;
  /** SEO title, without the site name. */
  title: string;
  /** Short page heading. */
  heading: string;
  /** Meta description. Starts or ends with "Unofficial". */
  description: string;
  keywords: string[];
  /** Existing confirmed site image or official Rockstar image. Blank card when missing. */
  image?: string;
  imageAlt?: string;
  /** YouTube video id for a short filmed for this guide. */
  youtubeId?: string;
  /** Icon kind for cards. */
  kind: string;
  /** 2 to 4 short plain sentences that answer the question. */
  answer: string[];
  /** Timing or missable-content warning, shown as a callout under the title. */
  notice?: string;
  price?: string;
  facts?: { label: string; value: string }[];
  /** Questions for FAQ schema. Answers repeat the page text. */
  faqs: { question: string; answer: string }[];
  related: QuickGuideLink[];
  /** Short source labels. Shown only when SHOW_PUBLIC_SOURCES is on. */
  sources?: readonly { label: string; href?: string }[];
};

const JASONS_PLACE = "/images/footage/properties/jasons-place.webp";
const PAY_N_SPRAY = "/images/footage/places/pay-n-spray-key-lento.webp";
const PAY_N_SPRAY_HAMLET = "/images/footage/places/pay-n-spray-hamlet.webp";
const RYDE_ME = "/images/footage/phone/ryde-me.webp";
const KEY_LENTO = "/images/footage/locations/key-lento.webp";
const CHUCKS = "/images/footage/brands/ammu-nation.webp";
const JASON_AND_LUCIA = "/images/official/media/artwork-jason-and-lucia-01-jason-and-lucia-01-landscape.webp";
const FLASH_FM = "/images/official/radio/flash-background.webp";
const TREASURE = "/images/footage/activities/treasure-diving.webp";
const COASTAL = "/images/footage/places/coastal-auto-care.webp";
const FITNESS_APP = "/images/footage/phone/fitness-app.webp";
const HUNTING = "/images/official/frames/hunting.webp";
const JEWELRY = "/images/official/frames/jewelry-robbery.webp";
const ROBBERY_ART = "/images/official/media/artwork-jason-and-lucia-robbery-jason-and-lucia-robbery-landscape.webp";
const PARACHUTE = "/images/official/frames/parachuting.webp";
const SNAPMATIC = "/images/footage/phone/snapmatic.webp";
const UE_SAFEHOUSE = "/images/official/editions/ultimate_edition_safehouse_vehicles_01.webp";
const JET_SKIS = "/images/official/activities/jet-skis.webp";
const VICE_CITY = "/images/official/locations/vice-city.webp";
const VICE_DAY = "/images/official/media/screenshots-places-vice-city-vice-city-03.webp";
const VICE_NIGHT = "/images/official/media/screenshots-places-vice-city-vice-city-08.webp";
const VICE_DETAIL = "/images/official/media/screenshots-places-vice-city-vice-city-04.webp";
const IMPOUND = "/images/footage/guides/police-impound-hamlet.webp";
const KEY_CLONER = "/images/footage/guides/key-cloner-schafter.webp";
const BUY_OUTFIT = "/images/footage/guides/big-shots-outfit.webp";
const GAS_STATION = "/images/footage/guides/gas-station-services.webp";
const REFUEL = "/images/footage/guides/refuel-nozzle.webp";
const TAKE_COVER = "/images/footage/guides/take-cover.webp";
const WANTED = "/images/footage/places/wanted-hamlet-police.webp";
const SARAS_SALON = "/images/official/editions/ultimate_edition_saras_salon_02.webp";
const LEONIDA_KEYS = "/images/official/locations/leonida-keys.webp";
const WATCHING_TV = "/images/official/frames/watching-tv.webp";
const FLAMINGO = "/images/official/frames/flamingo.webp";
const BASKETBALL = "/images/official/activities/basketball.webp";
const MINI_GOLF = "/images/official/frames/mini-golf.webp";
const SHOOTING_RANGE = "/images/official/frames/shooting-range.webp";
const TRACK_RACING = "/images/official/frames/track-racing.webp";
const GYM = "/images/official/frames/gym-workout.webp";
const STORE_ROBBERY = "/images/official/frames/store-robbery.webp";
const GRASSRIVERS = "/images/official/locations/grassrivers.webp";
const WYMAN_CARS = "/images/official/editions/ultimate_edition_wyman_car_collection_01.webp";

const L = {
  save: { href: "/guides/how-to-save", title: "How to save", kind: "mission" },
  replay: { href: "/guides/replay-missions", title: "Replay missions?", kind: "mission" },
  register: { href: "/guides/register-car", title: "Register a car", image: PAY_N_SPRAY, imageAlt: "Pay 'n' Spray in Key Lento", kind: "vehicle" },
  impound: { href: "/guides/impounded-car", title: "Impounded car", image: IMPOUND, imageAlt: "The police impound lot in Hamlet", kind: "vehicle" },
  callCar: { href: "/guides/call-your-car", title: "Call your car", kind: "phone" },
  keyCloner: { href: "/guides/key-cloner", title: "Key cloner", image: KEY_CLONER, imageAlt: "Jason cloning the key of a Benefactor Schafter V12", kind: "vehicle" },
  slimJim: { href: "/guides/slim-jim", title: "Slim jim", kind: "vehicle" },
  buyCar: { href: "/guides/buy-a-car", title: "Buy a car?", kind: "vehicle" },
  buyHouse: { href: "/guides/buy-a-house", title: "Buy a house?", image: JASONS_PLACE, imageAlt: "Jason's place in Key Lento", kind: "property" },
  bank: { href: "/guides/bank-account-atm", title: "Bank account and ATMs", kind: "money" },
  fastTravel: { href: "/guides/fast-travel", title: "Fast travel", image: RYDE_ME, imageAlt: "The RydeMe app on Jason's phone", kind: "phone" },
  railing: { href: "/guides/fix-railing", title: "Fix the railing", image: JASONS_PLACE, imageAlt: "Jason's place in Key Lento", kind: "property" },
  mask: { href: "/guides/mask", title: "Get a mask", image: CHUCKS, imageAlt: "Chuck's Tackle & Shot in Key Lento", kind: "clothing" },
  clothes: { href: "/guides/change-clothes", title: "Change clothes", image: BUY_OUTFIT, imageAlt: "Jason buying the Big Shots Tactical Gear outfit", kind: "clothing" },
  heal: { href: "/guides/how-to-heal", title: "How to heal", kind: "activity" },
  focus: { href: "/guides/focus", title: "Focus", kind: "activity" },
  switchChar: { href: "/guides/switch-characters", title: "Switch characters", image: JASON_AND_LUCIA, imageAlt: "Jason and Lucia, official Rockstar artwork", kind: "character" },
  firstPerson: { href: "/guides/first-person", title: "First person?", kind: "activity" },
  radio: { href: "/guides/change-radio-station", title: "Change the radio", image: FLASH_FM, imageAlt: "Flash FM, official Rockstar art", kind: "radio" },
  online: { href: "/guides/online", title: "GTA 6 Online?", kind: "activity" },
  tips: { href: "/guides/beginners-guide", title: "Beginner's guide", image: KEY_LENTO, imageAlt: "Key Lento", kind: "location" },
  // Existing site pages
  wanted: { href: "/wanted-system", title: "Wanted system", image: WANTED, imageAlt: "Jason escaping the Hamlet Police Department with a wanted level", kind: "activity" },
  payNSpray: { href: "/where-to-find/pay-n-spray", title: "Pay 'n' Spray shops", image: PAY_N_SPRAY_HAMLET, imageAlt: "Pay 'n' Spray in Hamlet", kind: "mod" },
  garages: { href: "/where-to-find/garages", title: "Garages", kind: "garage" },
  scooterBros: { href: "/phone/scooter-bros", title: "Scooter Bros", kind: "phone" },
  buckMe: { href: "/phone/banking-app", title: "BuckMe", kind: "phone" },
  waink: { href: "/phone/waink", title: "WAiNK", kind: "phone" },
  rydeMe: { href: "/phone/ryde-me", title: "RydeMe", image: RYDE_ME, imageAlt: "The RydeMe app on Jason's phone", kind: "phone" },
  jasonsPlace: { href: "/properties/jasons-place", title: "Jason's place", image: JASONS_PLACE, imageAlt: "Jason's place in Key Lento", kind: "property" },
  missions: { href: "/missions", title: "Missions", kind: "mission" },
  moses: { href: "/missions/moses", title: "Moses", line: "Chapter 2", kind: "mission" },
  buckMeMission: { href: "/missions/buck-me", title: "Buck Me", line: "Chapter 1", kind: "mission" },
  zorrusso: { href: "/missions/steal-the-zorrusso-for-randy", title: "Steal The Zorrusso For Randy", line: "Chapter 3", kind: "mission" },
  downToEarth: { href: "/missions/down-to-earth", title: "Down To Earth", line: "Chapter 1", kind: "mission" },
  sellMoses: { href: "/money-methods/sell-cars-to-moses", title: "Sell cars to Moses", kind: "money" },
  randy: { href: "/money-methods/randy-wish-list", title: "Randy's wish list", kind: "money" },
  money: { href: "/money-methods", title: "Make money", kind: "money" },
  gunStores: { href: "/ammu-nation-locations", title: "Ammu-Nation stores", image: CHUCKS, imageAlt: "Ammu-Nation sign at Chuck's Tackle & Shot", kind: "gunstore" },
  clothing: { href: "/where-to-find/clothing-stores", title: "Clothing stores", kind: "clothingstore" },
  radioHub: { href: "/radio", title: "Radio stations", image: FLASH_FM, imageAlt: "Flash FM, official Rockstar art", kind: "radio" },
  cheats: { href: "/cheats", title: "Cheats", kind: "cheat" },
  characters: { href: "/characters", title: "Characters", kind: "character" },
  howLong: { href: "/how-long-is-gta-6", title: "How long is GTA 6?", kind: "mission" },
  weapons: { href: "/weapons", title: "Weapons", kind: "weapon" },
  fastestCars: { href: "/fastest-cars", title: "Fastest cars", kind: "vehicle" },
  // Batch 2
  vehiclesHub: { href: "/vehicles", title: "Vehicles", kind: "vehicle" },
  mapHub: { href: "/map", title: "Map", kind: "location" },
  labFees: { href: "/guides/lab-fees-codes", title: "Lab Fees codes", kind: "mission" },
  pipework: { href: "/guides/pipework", title: "Pipework", kind: "mission" },
  heyArnold: { href: "/guides/hey-arnold", title: "Kill or spare Arnold?", kind: "mission" },
  fengShui: { href: "/guides/feng-shui", title: "Feng Shui puzzle", image: JASONS_PLACE, imageAlt: "Jason's place in Key Lento", kind: "mission" },
  islandDreams: { href: "/guides/island-dreams", title: "Island Dreams treasure", image: TREASURE, imageAlt: "Jason diving for treasure at a shipwreck", kind: "mission" },
  groceries: { href: "/guides/pick-up-groceries", title: "Pick up groceries", kind: "mission" },
  scuba: { href: "/guides/scuba-gear", title: "Scuba gear", image: TREASURE, imageAlt: "Jason diving for treasure at a shipwreck", kind: "activity" },
  refuel: { href: "/guides/refuel", title: "Gas and refueling", image: REFUEL, imageAlt: "Jason filling up at a gas pump", kind: "vehicle" },
  repairCar: { href: "/guides/repair-car", title: "Repair your car", image: GAS_STATION, imageAlt: "The services prompt at a gas station pump", kind: "vehicle" },
  customize: { href: "/guides/customize-car", title: "Customize your car", image: COASTAL, imageAlt: "Coastal Auto Care in Key Lento", kind: "mod" },
  headphones: { href: "/guides/headphones", title: "Headphones", kind: "radio" },
  plane: { href: "/guides/plane", title: "Get a plane", kind: "vehicle" },
  mapFog: { href: "/guides/unlock-map", title: "Unlock the map", kind: "location" },
  fishing: { href: "/guides/fishing", title: "Fishing", kind: "activity" },
  hunting: { href: "/guides/hunting", title: "Hunting", image: HUNTING, imageAlt: "Hunting in Leonida, official Rockstar still", kind: "activity" },
  sellGuns: { href: "/guides/best-early-guns", title: "Best early guns", image: CHUCKS, imageAlt: "Ammu-Nation sign at Chuck's Tackle & Shot", kind: "weapon" },
  sellCars: { href: "/guides/sell-cars", title: "Sell cars", image: PAY_N_SPRAY, imageAlt: "Pay 'n' Spray in Key Lento", kind: "money" },
  moneyGlitch: { href: "/guides/make-money-fast", title: "Make money fast", image: "/images/footage/money-methods/kenton-treasure-diving.webp", imageAlt: "Jason pulling a treasure chest out of a shipwreck", kind: "money" },
  workout: { href: "/guides/workout", title: "Workouts", image: FITNESS_APP, imageAlt: "The Fitness app on the in-game phone", kind: "activity" },
  stealth: { href: "/guides/stealth-takedown", title: "Stealth takedown", kind: "weapon" },
  cover: { href: "/guides/take-cover", title: "Take cover", image: TAKE_COVER, imageAlt: "Jason in cover behind a wall during a shootout", kind: "weapon" },
  newGame: { href: "/guides/new-game", title: "New game", kind: "mission" },
  snake: { href: "/guides/pet-snake", title: "Dolores the snake", kind: "animal" },
  robStore: { href: "/guides/rob-store", title: "Rob a store", image: ROBBERY_ART, imageAlt: "Jason and Lucia robbery, official Rockstar artwork", kind: "money" },
  kenton: { href: "/characters/kenton-rees", title: "Kenton Rees", image: "/images/footage/characters/kenton-rees.webp", imageAlt: "Kenton Rees", kind: "character" },
  treasureDiving: { href: "/money-methods/kenton-treasure-diving", title: "Treasure diving", image: "/images/footage/money-methods/kenton-treasure-diving.webp", imageAlt: "Jason pulling a treasure chest out of a shipwreck", kind: "money" },
  modShops: { href: "/where-to-find/mod-shops", title: "Mod shops", image: COASTAL, imageAlt: "Coastal Auto Care in Key Lento", kind: "mod" },
  storeRobberies: { href: "/money-methods/store-robberies", title: "Store robberies", kind: "money" },
  jewelry: { href: "/money-methods/jewelry-store-robberies", title: "Jewelry stores", image: JEWELRY, imageAlt: "A jewelry store robbery, official Rockstar still", kind: "money" },
  sellPayNSpray: { href: "/money-methods/sell-cars-at-pay-n-spray", title: "Sell at Pay 'n' Spray", kind: "money" },
  labFeesMission: { href: "/missions/lab-fees", title: "Lab Fees", line: "Chapter 1", kind: "mission" },
  pipeworkMission: { href: "/missions/pipework", title: "Pipework", line: "Chapter 1", kind: "mission" },
  arnoldMission: { href: "/missions/hey-arnold", title: "Hey Arnold!", line: "Chapter 1", kind: "mission" },
  fengShuiMission: { href: "/missions/feng-shui", title: "Feng Shui", line: "Chapter 1", kind: "mission" },
  islandMission: { href: "/missions/island-dreams", title: "Island Dreams", line: "Chapter 1", kind: "mission" },
  shootingRanges: { href: "/shooting-ranges", title: "Shooting ranges", kind: "range" },
  animals: { href: "/animals", title: "Animals", kind: "animal" },
  shark: { href: "/animals", title: "Sharks and sea life", image: "/images/footage/animals/shark.webp", imageAlt: "A shark near Jason underwater", kind: "animal" },
  phoneHeadphones: { href: "/phone/headphones", title: "Headphones app page", kind: "phone" },
  // Batch 3
  loseWanted: { href: "/wanted-system", title: "Lose the cops", image: WANTED, imageAlt: "Jason escaping the Hamlet Police Department with a wanted level", kind: "activity" },
  helicopter: { href: "/guides/helicopter", title: "Get a helicopter", kind: "vehicle" },
  boat: { href: "/guides/boat", title: "Get a boat", image: JET_SKIS, imageAlt: "Jet skis among boats in the Leonida Keys, official Rockstar still", kind: "vehicle" },
  parachute: { href: "/guides/parachute", title: "Get a parachute", image: PARACHUTE, imageAlt: "A parachute jump, official Rockstar still", kind: "activity" },
  armor: { href: "/guides/best-early-guns", title: "Guns and body armor", image: CHUCKS, imageAlt: "Ammu-Nation sign at Chuck's Tackle & Shot", kind: "weapon" },
  usePhone: { href: "/guides/use-phone", title: "Use the phone", image: SNAPMATIC, imageAlt: "The Snapmatic app on the in-game phone", kind: "phone" },
  turnSignals: { href: "/guides/turn-signals", title: "Turn signals", kind: "vehicle" },
  ultimateEdition: { href: "/guides/ultimate-edition", title: "Ultimate Edition bonuses", image: UE_SAFEHOUSE, imageAlt: "Jason's Ultimate Edition safehouse vehicles, official Rockstar still", kind: "vehicle" },
  haircut: { href: "/guides/haircut", title: "Haircut and appearance", image: SARAS_SALON, imageAlt: "Jason at Sara's Unisex Salon (official Rockstar image)", kind: "clothing" },
  skipTime: { href: "/guides/skip-time", title: "Skip time", image: WATCHING_TV, imageAlt: "Watching TV, official Rockstar still", kind: "activity" },
  swimming: { href: "/guides/swimming", title: "Swimming and diving", image: TREASURE, imageAlt: "Jason diving for treasure at a shipwreck", kind: "activity" },
  fileSize: { href: "/guides/file-size", title: "How many GB?", kind: "activity" },
  platforms: { href: "/guides/platforms", title: "What can you play it on?", kind: "activity" },
  physicalCopy: { href: "/guides/physical-copy", title: "Is there a disc?", kind: "activity" },
  performance: { href: "/guides/performance-mode", title: "30 fps and performance", kind: "activity" },
  ps5Pro: { href: "/guides/ps5-pro", title: "Do you need a PS5 Pro?", kind: "activity" },
  chapters: { href: "/guides/how-many-chapters", title: "How many chapters?", image: JASON_AND_LUCIA, imageAlt: "Jason and Lucia, official Rockstar artwork", kind: "mission" },
  jewelryGuide: { href: "/guides/jewelry-robbery", title: "Rob a jewelry store", image: JEWELRY, imageAlt: "A jewelry store robbery, official Rockstar still", kind: "money" },
  whereBased: { href: "/guides/leonida-vs-florida", title: "Leonida vs Florida", image: "/images/footage/locations/southside-vice-city.webp", imageAlt: "A highway sign for Southside and Peacock Bay, with the Vice City skyline behind it", kind: "location" },
  cheatsLocked: { href: "/guides/cheats-locked", title: "Cheats locked?", kind: "cheat" },
  gangHideouts: { href: "/guides/gang-hideouts", title: "Raid gang hideouts", kind: "money" },
  controls: { href: "/guides/controls", title: "PS5 and Xbox controls", kind: "activity" },
  launchPage: { href: "/gta-6-launch", title: "Launch facts", image: LEONIDA_KEYS, imageAlt: "Leonida Keys, official Rockstar still", kind: "location" },
  editions: { href: "/launch", title: "Editions", image: UE_SAFEHOUSE, imageAlt: "Jason's Ultimate Edition safehouse vehicles, official Rockstar still", kind: "vehicle" },
  hairSalons: { href: "/where-to-find/hair-salons", title: "Hair salons", kind: "clothingstore" },
  gangOps: { href: "/money-methods/gang-operations", title: "Gang operations", kind: "money" },
  gta6Apps: { href: "/gta-6-apps", title: "Phone apps", image: SNAPMATIC, imageAlt: "The Snapmatic app on the in-game phone", kind: "phone" },
  boating: { href: "/activities/boating", title: "Boating", image: JET_SKIS, imageAlt: "Jet skis among boats in the Leonida Keys, official Rockstar still", kind: "activity" },
  locationsHub: { href: "/locations", title: "Locations", image: VICE_CITY, imageAlt: "Vice City, official Rockstar still", kind: "location" },
  // Batch 4
  streetRaces: { href: "/guides/street-races", title: "Street races", image: TRACK_RACING, imageAlt: "Track racing, official Rockstar still", kind: "activity" },
  headlights: { href: "/guides/headlights", title: "Headlights", kind: "vehicle" },
  autoDrive: { href: "/guides/auto-drive", title: "Auto-drive", kind: "vehicle" },
  stuntJumps: { href: "/guides/stunt-jumps", title: "Stunt jumps", kind: "activity" },
  collectibleCards: { href: "/guides/collectible-cards", title: "Collectible cards", kind: "activity" },
  flamingos: { href: "/guides/flamingos", title: "Cocaine Flamingos", image: FLAMINGO, imageAlt: "A flamingo, official Rockstar still", kind: "activity" },
  shootingRangesGuide: { href: "/guides/shooting-ranges", title: "Shooting ranges", image: SHOOTING_RANGE, imageAlt: "A shooting range, official Rockstar still", kind: "range" },
  skipCutscenes: { href: "/guides/skip-cutscenes", title: "Skip cutscenes", kind: "mission" },
  wastedBusted: { href: "/guides/wasted-busted", title: "Wasted and Busted", kind: "activity" },
  photoMode: { href: "/guides/photo-mode", title: "Photo mode", image: SNAPMATIC, imageAlt: "The Snapmatic app on the in-game phone", kind: "phone" },
  tattoos: { href: "/guides/tattoos", title: "Tattoos", kind: "clothing" },
  basketball: { href: "/guides/basketball", title: "Basketball", image: BASKETBALL, imageAlt: "An outdoor basketball court in Vice City, official Rockstar still", kind: "activity" },
  unwantedAttention: { href: "/guides/unwanted-attention", title: "Unwanted Attention", kind: "mission" },
  justAScratch: { href: "/guides/just-a-scratch", title: "Just A Scratch", image: COASTAL, imageAlt: "Coastal Auto Care in Key Lento", kind: "mission" },
  accessibility: { href: "/guides/accessibility", title: "Accessibility settings", kind: "activity" },
  trophiesGuide: { href: "/guides/trophies", title: "Trophies and platinum", kind: "activity" },
  miniGolf: { href: "/guides/mini-golf", title: "Mini-golf", image: MINI_GOLF, imageAlt: "Cal Hampton on an alligator-themed mini-golf course, official Rockstar still", kind: "activity" },
  wainkScans: { href: "/guides/waink-scans", title: "WAiNK scans", kind: "phone" },
  horn: { href: "/guides/horn", title: "Horn and nitrous", kind: "vehicle" },
  minimap: { href: "/guides/minimap", title: "Minimap and waypoints", kind: "location" },
  aimAssist: { href: "/guides/aim-assist", title: "Aim assist", kind: "weapon" },
  collectiblesHub: { href: "/collectibles", title: "Collectibles", image: FLAMINGO, imageAlt: "A flamingo, official Rockstar still", kind: "activity" },
  cardsHub: { href: "/collectibles/card-sets", title: "Card sets", kind: "activity" },
  flamingosHub: { href: "/collectibles/cocaine-flamingos", title: "Cocaine Flamingos", image: FLAMINGO, imageAlt: "A flamingo, official Rockstar still", kind: "activity" },
  stuntsHub: { href: "/collectibles/stunt-jumps", title: "Stunt jumps", kind: "activity" },
  rangesHub: { href: "/shooting-ranges", title: "Shooting ranges", image: SHOOTING_RANGE, imageAlt: "A shooting range, official Rockstar still", kind: "range" },
  trophiesHub: { href: "/trophies", title: "Trophies list", kind: "activity" },
  basketballHub: { href: "/activities/basketball", title: "Basketball", image: BASKETBALL, imageAlt: "An outdoor basketball court in Vice City, official Rockstar still", kind: "activity" },
  miniGolfHub: { href: "/activities/mini-golf", title: "Mini-golf", image: MINI_GOLF, imageAlt: "Cal Hampton on an alligator-themed mini-golf course, official Rockstar still", kind: "activity" },
  racesMoney: { href: "/money-methods/street-races", title: "Win street races", image: TRACK_RACING, imageAlt: "Track racing, official Rockstar still", kind: "money" },
  coastalShop: { href: "/where-to-find/mod-shops", title: "Mod shops", image: COASTAL, imageAlt: "Coastal Auto Care in Key Lento", kind: "mod" },
  unwantedMission: { href: "/missions/unwanted-attention", title: "Unwanted Attention", line: "Chapter 1", kind: "mission" },
  scratchMission: { href: "/missions/just-a-scratch", title: "Just A Scratch", line: "Chapter 1", kind: "mission" },
  activities: { href: "/activities", title: "Activities", kind: "activity" },
  hamlet: { href: "/locations/hamlet", title: "Hamlet", kind: "location" },
  keyLento: { href: "/locations/key-lento", title: "Key Lento", image: KEY_LENTO, imageAlt: "Key Lento", kind: "location" },
  // Batch 5
  partnerDrive: { href: "/guides/partner-drive", title: "Partner drive", image: JASON_AND_LUCIA, imageAlt: "Jason and Lucia, official Rockstar artwork", kind: "character" },
  bigfoot: { href: "/guides/bigfoot", title: "Bigfoot", image: GRASSRIVERS, imageAlt: "Grassrivers, official Rockstar still", kind: "activity" },
  weather: { href: "/guides/weather", title: "Weather", kind: "location" },
  policeScanner: { href: "/wanted-system", title: "Wanted level and police scanner", kind: "phone" },
  bankJobs: { href: "/guides/bank-jobs", title: "Bank jobs", image: STORE_ROBBERY, imageAlt: "A store robbery, official Rockstar still", kind: "money" },
  relationship: { href: "/guides/relationship", title: "Relationship status", image: JASON_AND_LUCIA, imageAlt: "Jason and Lucia, official Rockstar artwork", kind: "character" },
  callPartner: { href: "/guides/call-partner", title: "Call your partner", image: JASON_AND_LUCIA, imageAlt: "Jason and Lucia, official Rockstar artwork", kind: "phone" },
  characterStats: { href: "/guides/character-stats", title: "Health, stamina and Focus", image: GYM, imageAlt: "A gym workout, official Rockstar still", kind: "activity" },
  climbing: { href: "/guides/climbing", title: "Climbing", kind: "activity" },
  scanCar: { href: "/guides/scan-car", title: "Scan a car with WAiNK", kind: "vehicle" },
  whatup: { href: "/guides/whatup", title: "WhatUp", kind: "phone" },
  meditation: { href: "/guides/meditation", title: "Meditation", kind: "activity" },
  handbrake: { href: "/guides/handbrake", title: "Handbrake and U-turn", kind: "vehicle" },
  loadout: { href: "/guides/loadout", title: "Loadout", kind: "weapon" },
  hotwire: { href: "/guides/hotwire", title: "Hotwire a car", kind: "vehicle" },
  carjack: { href: "/guides/carjack", title: "Carjack", kind: "vehicle" },
  criminalProfile: { href: "/guides/criminal-profile", title: "Criminal profile", kind: "activity" },
  publicTransport: { href: "/guides/public-transport", title: "Buses and trains", kind: "location" },
  driveBy: { href: "/guides/drive-by", title: "Drive-by shooting", kind: "weapon" },
  crouch: { href: "/guides/crouch", title: "Crouch", kind: "activity" },
  meditationHub: { href: "/activities/meditation", title: "Meditation spots", kind: "activity" },
  grassrivers: { href: "/locations/grassrivers", title: "Grassrivers", image: GRASSRIVERS, imageAlt: "Grassrivers, official Rockstar still", kind: "location" },
  creditCheck: { href: "/missions/credit-check", title: "Credit Check", line: "Chapter 3", kind: "mission" },
  smashGrabs: { href: "/where-to-find/jewelry-stores-and-pawn-shops", title: "All 35 jewelry stores and pawn shops", image: JEWELRY, imageAlt: "A jewelry store robbery, official Rockstar still", kind: "money" },
  paydayLoans: { href: "/where-to-find/payday-loans", title: "All 7 Payday Loans", kind: "money" },
  gyms: { href: "/where-to-find/gyms", title: "All 9 gyms", image: GYM, imageAlt: "A gym workout, official Rockstar still", kind: "activity" },
  hundred: { href: "/guides/100-percent-completion", title: "100% checklist", kind: "trophy" },
  ufo: { href: "/guides/ufo", title: "UFO easter egg", kind: "activity" },
  wainkLocations: { href: "/collectibles/waink-locations", title: "WAiNK locations", line: "Landmarks, sculptures, curiosities", kind: "collectible" },
  magazines: { href: "/collectibles/magazines-books-comics", title: "Magazines, books and comics", line: "27 to read", kind: "collectible" },
  uniqueRaces: { href: "/collectibles/unique-races", title: "All 40 unique races", image: TRACK_RACING, imageAlt: "Track racing, official Rockstar still", kind: "activity" },
  gasStations: { href: "/where-to-find/gas-stations", title: "All 57 gas stations", image: GAS_STATION, imageAlt: "The services prompt at a gas station pump", kind: "vehicle" },
  carWashes: { href: "/where-to-find/car-washes", title: "All 6 car washes", kind: "vehicle" },
  shipwrecks: { href: "/guides/shipwrecks", title: "Kenton's shipwrecks", image: TREASURE, imageAlt: "Jason diving for treasure at a shipwreck", kind: "activity" },
  bars: { href: "/where-to-find/bars", title: "All bars", kind: "business" },
  convenienceStores: { href: "/where-to-find/convenience-stores", title: "All 72 convenience stores", kind: "store" },
  streetFood: { href: "/where-to-find/street-food", title: "All street food vendors", kind: "store" },
  liquorStores: { href: "/where-to-find/liquor-stores", title: "All 14 liquor stores", kind: "store" },
  fastFood: { href: "/where-to-find/fast-food", title: "All 21 fast food stores", kind: "store" },
  militaryBase: { href: "/guides/military-base", title: "Military base (Mile Zero)", kind: "location" },
  tank: { href: "/guides/tank", title: "Get a tank", kind: "vehicle" },
  fighterJet: { href: "/guides/fighter-jet", title: "Get a fighter jet", kind: "vehicle" },
  rocketLauncher: { href: "/guides/rocket-launcher", title: "Get a rocket launcher", kind: "weapon" },
  cafes: { href: "/where-to-find/cafes", title: "All 87 cafes and takeout", kind: "store" },
  rhino: { href: "/vehicles/hauners-rhino-tank", title: "Hauners Rhino Tank", kind: "vehicle" },
  lazer: { href: "/vehicles/hauners-p-996-lazer", title: "Hauners P-996 Lazer", kind: "vehicle" },
  hat: { href: "/weapons/hauners-h-at", title: "Hauners H-AT", kind: "weapon" },
  griffinRange: { href: "/shooting-ranges/griffin-shooting-range", title: "Griffin Shooting Range", image: SHOOTING_RANGE, imageAlt: "A shooting range, official Rockstar still", kind: "range" },
  southwindMap: { href: "/map?pin=confirmed%3Asouthwind", title: "Southwind on the map", kind: "location" },
  fastFurious: { href: "/guides/fast-and-furious-car", title: "Fast and Furious car", kind: "vehicle" },
  dexter: { href: "/guides/dexter-apartment", title: "Dexter's apartment", kind: "location" },
  easterEggs: { href: "/guides/easter-eggs", title: "All Easter eggs", kind: "location" },
  robCopCar: { href: "/guides/rob-police-car", title: "Rob a police car", kind: "weapon" },
  petAnimals: { href: "/guides/pet-animals", title: "Pet dogs and cats", kind: "animal" },
  carTrackers: { href: "/guides/car-trackers", title: "Car trackers explained", kind: "vehicle" },
  jetSki: { href: "/guides/jet-ski", title: "Ride the jet ski", image: JET_SKIS, imageAlt: "Jet skis among boats in the Leonida Keys, official Rockstar still", kind: "vehicle" },
  viceCity: { href: "/locations/vice-city", title: "Vice City", image: VICE_CITY, imageAlt: "Vice City, official Rockstar still", kind: "location" },
  jasonsPlaceMap: { href: "/map?pin=confirmed%3Ajasons-place", title: "Jason's house on the map", kind: "location" },
  millportMap: { href: "/map?pin=confirmed%3Amillport", title: "Millport on the map", kind: "location" },
  crabLab: { href: "/guides/crab-lab", title: "Crab outpost codes", kind: "weapon" },
  silencedPistol: { href: "/guides/silenced-pistol", title: "Silenced pistol", kind: "weapon" },
  sniperRifle: { href: "/guides/sniper-rifle", title: "Sniper rifle in Key Lento", kind: "weapon" },
  missingTourists: { href: "/guides/missing-tourists", title: "Missing tourists mystery", kind: "mission" },
  motorcycle: { href: "/guides/motorcycle", title: "Get a motorcycle", kind: "vehicle" },
  robAtm: { href: "/guides/rob-atm", title: "Rob an ATM", kind: "money" },
  armoredTruck: { href: "/guides/armored-truck", title: "Rob an armored truck", kind: "money" },
  sm69: { href: "/weapons/shrewsbury-sm-69", title: "Shrewsbury SM-69", kind: "weapon" },
  nipper: { href: "/weapons/scorpio-nipper-38", title: "Scorpio Nipper .38", kind: "weapon" },
  explosives: { href: "/where-to-find/melee-and-explosives", title: "Melee and explosives", kind: "weapon" },
  thrillbillies: { href: "/missions/thrillbillies", title: "Thrillbillies", line: "Chapter 2", kind: "mission" },
  twistWrist: { href: "/missions/twist-wrist-smash-grab", title: "Twist Wrist, Smash, Grab", line: "Chapter 2", kind: "mission" },
  blitzTrophy: { href: "/trophies/a-classic-blitz-play", title: "A Classic Blitz Play", kind: "trophy" },
  portGellhornMap: { href: "/map?pin=confirmed%3Aport-gellhorn", title: "Port Gellhorn on the map", kind: "location" },
  starletMotelMap: { href: "/map?pin=confirmed%3Astarlet-motel", title: "Starlet Motel on the map", kind: "location" },
  payNSprayGellhornMap: { href: "/map?pin=confirmed%3Apay-n-spray-port-gellhorn", title: "Port Gellhorn Pay 'n' Spray on the map", kind: "location" },
  belvilleMap: { href: "/map?pin=confirmed%3Abelville", title: "Belville on the map", kind: "location" },
  safeCodes: { href: "/guides/safe-codes", title: "All safe codes", kind: "money" },
  uniqueWeapons: { href: "/guides/unique-weapons", title: "Unique weapons", kind: "weapon" },
  shotgun: { href: "/guides/shotgun", title: "Early shotguns", kind: "weapon" },
  gorse425: { href: "/weapons/fortune-son-gorse-425", title: "Fortune & Son Gorse 425", kind: "weapon" },
  comshot12: { href: "/weapons/goodwin-comshot-12", title: "Goodwin Comshot 12", kind: "weapon" },
  moreland850: { href: "/weapons/fortune-son-moreland-850", title: "Fortune & Son Moreland 850", kind: "weapon" },
  balseroMap: { href: "/map?pin=confirmed%3Abalsero", title: "Balsero on the map", kind: "location" },
  laPerleMap: { href: "/map?pin=confirmed%3Ala-perle", title: "La Perle on the map", kind: "location" },
  // Batch 11
  meleeWeapons: { href: "/guides/melee-weapons", title: "Melee weapons", kind: "weapon" },
  equipment: { href: "/guides/equipment", title: "All 12 equipment items", kind: "activity" },
  wymanCars: { href: "/guides/wyman-cars", title: "Wyman's classic cars", image: WYMAN_CARS, imageAlt: "Wyman's Classic Car Collection, official Rockstar image", kind: "vehicle" },
  cowboyHat: { href: "/guides/arthur-morgan-hat", title: "Arthur Morgan hat", kind: "clothing" },
  finalFlush: { href: "/guides/final-flush", title: "Stamina upgrade (The Final Flush)", kind: "mission" },
  wymanChar: { href: "/characters/wyman", title: "Wyman", kind: "character" },
  paradiseGarage: { href: "/where-to-find/garages/paradise-garage", title: "Paradise Garage", kind: "garage" },
  paradiseGarageMap: { href: "/map?pin=confirmed%3Aparadise-garage", title: "Paradise Garage on the map", kind: "location" },
  ambrosiaMap: { href: "/map?pin=confirmed%3Aambrosia", title: "Ambrosia on the map", kind: "location" },
  bobcatKeyMap: { href: "/map?pin=confirmed%3Abobcat-key", title: "Bobcat Key on the map", kind: "location" },
  tequestaMap: { href: "/map?pin=confirmed%3Atequesta", title: "Tequesta on the map", kind: "location" },
  goneFishing: { href: "/missions/gone-fishing", title: "Gone Fishing", line: "Chapter 1", kind: "mission" },
  meetTheHeders: { href: "/missions/meet-the-heders", title: "Meet the Heders", line: "Chapter 3", kind: "mission" },
  boobieTime: { href: "/missions/boobie-time", title: "Boobie Time", line: "Chapter 3", kind: "mission" },
  clothingHub: { href: "/clothing", title: "Clothing", kind: "clothing" },
  // Batch 12
  radioList: { href: "/guides/radio-stations-list", title: "Every radio station and host", image: FLASH_FM, imageAlt: "Flash FM, official Rockstar art", kind: "radio" },
  hydeIsland: { href: "/guides/hyde-island", title: "Hyde Island hunt", line: "Island Poacher FF-50", kind: "weapon" },
  backrooms: { href: "/guides/backrooms", title: "The Backrooms container", kind: "location" },
  kraken: { href: "/guides/kraken", title: "The Kraken", kind: "location" },
  uniquePlaylists: { href: "/collectibles/unique-playlists", title: "Unique playlists", kind: "collectible" },
  podcasts: { href: "/phone/podcasts", title: "Podcasts", kind: "radio" },
  electronics: { href: "/where-to-find/electronics-stores", title: "Electronics stores", kind: "phone" },
  // Batch 13
  marbelleHotel: { href: "/guides/marbelle-hotel", title: "Marbelle Hotel safe code", line: "955214, the Silent Hill hotel", kind: "location" },
  ghostShip: { href: "/guides/ghost-ship", title: "Ghost ship and Cursed Knife", kind: "weapon" },
  murals1010: { href: "/guides/1010-murals", title: "1010 Murals", line: "Unlock the 1010 Cheetah", kind: "vehicle" },
  jetSkiDog: { href: "/guides/jet-ski-dog", title: "Jet ski dog and Dog Island", kind: "animal" },
  crosstownMap: { href: "/map?pin=confirmed%3Acrosstown", title: "Crosstown on the map", kind: "location" },
  downtownMap: { href: "/map?pin=confirmed%3Adowntown-vice-city", title: "Downtown on the map", kind: "location" },
  oceanBeachMap: { href: "/map?pin=confirmed%3Aocean-beach", title: "Ocean Beach on the map", kind: "location" },
  saltonMap: { href: "/map?pin=confirmed%3Asalton", title: "Salton on the map", kind: "location" },
  // Batch 14
  patchNotes: { href: "/guides/patch-notes", title: "Patch notes", line: "Update 01.002.002", kind: "activity" },
  laPerleGarage: { href: "/guides/la-perle-garage", title: "La Perle garage code", line: "92665, Vanessa's Growler", kind: "vehicle" },
  vamos: { href: "/guides/declasse-vamos", title: "Declasse Vamos code", line: "2727, for Moses", kind: "vehicle" },
  garageCodes: { href: "/guides/garage-codes", title: "All garage codes", kind: "garage" },
  freddieGibbs: { href: "/guides/freddie-gibbs", title: "Freddie Gibbs' bunker", line: "The prepper compound", kind: "character" },
  blackEagle: { href: "/guides/black-eagle-kalinga", title: "Black Eagle safe code", line: "Unique Kalinga .50", kind: "weapon" },
  lakeLeonidaMap: { href: "/map?pin=confirmed%3Alake-leonida", title: "Lake Leonida on the map", kind: "location" },
  fences: { href: "/where-to-find/fences", title: "Fences", kind: "money" },
  // Batch 15
  randyList: { href: "/guides/randys-wish-list", title: "Randy's wish list", line: "All 20 cars", kind: "vehicle" },
  infernus: { href: "/guides/pegassi-infernus", title: "Pegassi Infernus", line: "Police station code 5270", kind: "vehicle" },
  halifax: { href: "/guides/halifax-statue", title: "Halifax statue choice", line: "Dubious Provenance", kind: "mission" },
  jasonsStash: { href: "/guides/jasons-stash", title: "Jason's stash", line: "The $5,000 Rainy Day Fund", kind: "money" },
  dubiousProvenance: { href: "/missions/dubious-provenance", title: "Dubious Provenance", line: "Chapter 3", kind: "mission" },
  randyMission: { href: "/missions/strangers-randy", title: "Randy's wish list job", kind: "mission" },
  thraxCar: { href: "/vehicles/truffade-thrax", title: "Truffade Thrax", kind: "vehicle" },
  hellfireCar: { href: "/vehicles/bravado-gauntlet-hellfire", title: "Bravado Gauntlet Hellfire", kind: "vehicle" },
  capriMap: { href: "/map?pin=confirmed%3Acapri", title: "Capri on the map", kind: "location" },
  waningSandsMap: { href: "/map?pin=confirmed%3Awaning-sands", title: "Waning Sands on the map", kind: "location" },
  peacockBayMap: { href: "/map?pin=confirmed%3Apeacock-bay", title: "Peacock Bay on the map", kind: "location" },
  hamletMap: { href: "/map?pin=confirmed%3Ahamlet", title: "Hamlet on the map", kind: "location" },
  rustyAnchorMap: { href: "/map?pin=confirmed%3Athe-rusty-anchor", title: "The Rusty Anchor on the map", kind: "location" },
  // Batch 16
  vercetti: { href: "/guides/tommy-vercetti-shirt", title: "Tommy Vercetti's shirt", line: "The Malibu Club portal", kind: "clothing" },
  hellspawn: { href: "/guides/hellspawn-shotgun", title: "Hellspawn Comshot 12", line: "Beat Satan in Port Gellhorn", kind: "weapon" },
  alienBase: { href: "/guides/alien-base", title: "Alien base", line: "UFO part 2: South Point Airfield", kind: "activity" },
  grassriversMap: { href: "/map?pin=confirmed%3Agrassrivers", title: "Grassrivers on the map", kind: "location" },
  charactersHub: { href: "/characters", title: "Characters", image: JASON_AND_LUCIA, imageAlt: "Jason and Lucia, official Rockstar artwork", kind: "character" },
  // Batch 17
  partyHouseGarage: { href: "/guides/party-house-garage", title: "Party house garage code", line: "092319, Spiderweb Coquette", kind: "vehicle" },
  redAppleOrchard: { href: "/guides/red-apple-orchard", title: "Red Apple Orchard garage", line: "360782, Applesauce Bobcat", kind: "vehicle" },
  hiddenCars: { href: "/guides/hidden-cars", title: "Hidden cars", line: "Standout finds and garage cars", kind: "vehicle" },
  redQueenDubsta: { href: "/guides/red-queen-dubsta", title: "Red Queen Dubsta", line: "Leaf Links, the ruby gold G Wagon", kind: "vehicle" },
  discoveredStyles: { href: "/guides/discovered-styles", title: "Discovered styles", line: "Scan magazines with WAiNK", kind: "clothing" },
  drone: { href: "/guides/drone", title: "How to get a drone", line: "Top Fun time trials", kind: "activity" },
  topFunHub: { href: "/collectibles/top-fun-drone-races", title: "Top Fun drone races", line: "All 14 locations", kind: "activity" },
} satisfies Record<string, QuickGuideLink>;

export const quickGuides: QuickGuide[] = [
  {
    slug: "how-to-save",
    title: "GTA 6 How to Save: Manual Save, Autosave and 15 Slots",
    heading: "How to save in GTA 6",
    description:
      "How to save in GTA 6: pause, open Game, pick Save Game and a slot. 15 manual slots plus one autosave. No saving in missions or the Prologue. Unofficial guide.",
    keywords: ["GTA 6 how to save", "GTA 6 save game", "GTA 6 how to save game", "GTA 6 autosave", "GTA 6 save slots", "GTA 6 save greyed out"],
    kind: "mission",
    answer: [
      "Press Options (PS5) or Menu (Xbox), open Game, pick Save Game and choose a slot.",
      "You get 15 manual slots plus one autosave slot that updates after missions.",
      "Save Game is greyed out during the Prologue and during any mission.",
      "Using a cheat turns off saving for the rest of that session.",
    ],
    facts: [
      { label: "Where", value: "Pause > Game > Save Game" },
      { label: "Manual slots", value: "15" },
      { label: "Autosave", value: "1 slot, after missions" },
      { label: "Greyed out", value: "Prologue and missions" },
    ],
    faqs: [
      { question: "How do you save in GTA 6?", answer: "Press Options on PS5 or Menu on Xbox, open the Game tab, pick Save Game and choose one of the 15 slots. It works anywhere in the open world." },
      { question: "Does GTA 6 autosave?", answer: "Yes. GTA 6 keeps one autosave slot that updates after missions. Each new autosave replaces the last one." },
      { question: "Why is Save Game greyed out in GTA 6?", answer: "You can't save during the Prologue or during a mission. Using a cheat also turns off saving for that session." },
    ],
    related: [L.replay, L.tips, L.missions, L.cheats],
  },
  {
    slug: "fix-railing",
    title: "GTA 6 How to Fix the Railing (All 4 House Repairs)",
    heading: "How to fix the railing",
    description:
      "GTA 6 fix railing location: behind Jason's house in Key Lento, down at the outdoor gym, face the house and fix the gap by the ladder. All 4 repairs. Unofficial.",
    keywords: ["GTA 6 fix railing", "GTA 6 how to fix railing", "GTA 6 where is the railing", "GTA 6 railing location", "GTA 6 house repair", "GTA 6 fix steps", "GTA 6 fix leaky roof"],
    image: JASONS_PLACE,
    imageAlt: "Jason's place in Key Lento",
    kind: "property",
    answer: [
      "Go behind Jason's house in Key Lento and take the stairs down to the outdoor gym.",
      "Turn to face the house. The gap in the railing is next to the ladder.",
      "Hold Triangle or Y to fix it. Do all four repairs before Lucia comes home.",
    ],
    facts: [
      { label: "Railing", value: "Outdoor gym, next to the ladder" },
      { label: "Steps", value: "Wood pile by the front stairs" },
      { label: "Leaky roof", value: "Ladder by the front door" },
      { label: "Wall", value: "Planks in the bedroom" },
    ],
    faqs: [
      { question: "Where is the railing to fix in GTA 6?", answer: "Behind Jason's house in Key Lento. Go down to the outdoor gym, face the house, and the gap in the railing is next to the ladder." },
      { question: "What are the house repairs in GTA 6?", answer: "There are four: the railing, the front steps, the leaky roof and the bedroom wall. Do them before Lucia comes home." },
    ],
    related: [L.jasonsPlace, L.tips, L.focus, L.missions],
  },
  {
    slug: "register-car",
    title: "GTA 6 How to Register a Car and Keep Stolen Cars",
    heading: "How to register a car",
    description:
      "How to keep stolen cars in GTA 6: register them with Moses in Chapter 2 or at any Pay 'n' Spray in Chapter 3. Fee depends on the car. Unofficial guide.",
    keywords: ["GTA 6 register car", "GTA 6 how to register a car", "GTA 6 keep stolen cars", "GTA 6 how to save cars", "GTA 6 register stolen cars", "GTA 6 registration price"],
    image: PAY_N_SPRAY,
    imageAlt: "Pay 'n' Spray in Key Lento",
    kind: "vehicle",
    answer: [
      "A stolen car is only yours once you register it.",
      "From Chapter 2, Moses in Port Gellhorn registers cars with no tracker after a respray.",
      "From Chapter 3, any Pay 'n' Spray registers cars with a standard tracker. Randy takes the high-end cars.",
      "Scan the car with WAiNK first to see its tracker and fee. You need an open garage spot.",
    ],
    facts: [
      { label: "Chapter 2", value: "Moses, no tracker" },
      { label: "Chapter 3", value: "Any Pay 'n' Spray" },
      { label: "Fee", value: "Depends on the car, up to $20,000+" },
      { label: "Needs", value: "An open garage spot" },
    ],
    faqs: [
      { question: "How do you keep stolen cars in GTA 6?", answer: "Register them. From Chapter 2 Moses registers cars with no tracker, and from Chapter 3 any Pay 'n' Spray registers cars with a standard tracker." },
      { question: "How much does it cost to register a car in GTA 6?", answer: "It depends on the car. Most cost a few thousand dollars and high-end cars can cost over $20,000. The WAiNK app shows the fee before you steal it." },
    ],
    related: [L.payNSpray, L.waink, L.garages, L.moses, L.callCar, L.buyCar, L.carTrackers, L.fastFurious, L.garageCodes],
  },
  {
    slug: "key-cloner",
    title: "GTA 6 Key Cloner: How to Unlock It and Steal Keyless Cars",
    heading: "Key cloner",
    description:
      "How to get the key cloner in GTA 6: it comes in the Chapter 3 mission Steal The Zorrusso For Randy and opens and starts keyless cars. Unofficial guide.",
    keywords: ["GTA 6 key cloner", "GTA 6 how to get key cloner", "GTA 6 how to unlock key cloner", "GTA 6 clone key", "GTA 6 keyless cars"],
    image: KEY_CLONER,
    imageAlt: "Jason cloning the key of a Benefactor Schafter V12",
    kind: "vehicle",
    answer: [
      "You get the key cloner in the Chapter 3 story mission Steal The Zorrusso For Randy.",
      "It installs on your phone and opens and starts keyless cars.",
      "Scan a car with WAiNK to see if it needs the cloner. Many keyless cars have an advanced tracker, so keep your speed up or the police get your location.",
    ],
    facts: [
      { label: "Unlock", value: "Chapter 3 story mission" },
      { label: "Opens", value: "Keyless cars" },
      { label: "Watch out", value: "Advanced trackers" },
    ],
    faqs: [
      { question: "How do you get the key cloner in GTA 6?", answer: "It's a story unlock in the Chapter 3 mission Steal The Zorrusso For Randy. It installs on your phone and stays for good." },
      { question: "What does the key cloner do in GTA 6?", answer: "It opens and starts keyless cars, which you can't take any other way. The WAiNK app shows which cars need it." },
    ],
    related: [L.zorrusso, L.randy, L.randyList, L.infernus, L.slimJim, L.waink, L.register, L.fastestCars, L.carTrackers, L.equipment],
  },
  {
    slug: "first-person",
    title: "Does GTA 6 Have First Person? How to Go First Person",
    heading: "First person in GTA 6",
    description:
      "Does GTA 6 have first person? No full first-person mode. Hold L2 or LT and click the right stick for a still eye-level view. Unofficial guide.",
    keywords: ["GTA 6 first person", "GTA 6 how to go first person", "GTA 6 first person mode", "GTA 6 is there first person", "GTA 6 change camera", "GTA 6 first person driving"],
    kind: "activity",
    answer: [
      "GTA 6 has no full first-person mode at launch.",
      "Stand still, hold L2 or LT and click the right stick for an eye-level view. You can look and zoom, but not move.",
      "Click the right stick while aiming a scoped gun to look down the sights.",
      "Driving stays third person. Hold Down on the D-pad in a car to pick a camera distance.",
    ],
    facts: [
      { label: "First-person mode", value: "No" },
      { label: "Eye-level view", value: "Hold L2/LT + click R3" },
      { label: "Car cameras", value: "Hold Down on the D-pad" },
    ],
    faqs: [
      { question: "Does GTA 6 have first person?", answer: "No. There is no full first-person mode at launch. You can only use a still eye-level view and scoped aiming." },
      { question: "How do you go first person in GTA 6?", answer: "Stand still, hold L2 on PS5 or LT on Xbox and click the right stick. You can look around and zoom, but you can't walk." },
    ],
    related: [L.radio, L.focus, L.weapons, L.tips],
  },
  {
    slug: "change-radio-station",
    title: "GTA 6 How to Change the Radio Station and Turn It On",
    heading: "How to change the radio",
    description:
      "How to change the radio station in GTA 6: in a vehicle, hold Left on the D-pad and pick a station with the right stick or L1 and R1. Unofficial guide.",
    keywords: ["GTA 6 how to change radio station", "GTA 6 how to turn on radio", "GTA 6 change radio", "GTA 6 radio controls", "GTA 6 how to use radio in car"],
    image: FLASH_FM,
    imageAlt: "Flash FM, official Rockstar art",
    kind: "radio",
    answer: [
      "In a vehicle, hold Left on the D-pad to open the radio wheel.",
      "Pick a station with the right stick, or with L1 and R1 (LB and RB on Xbox).",
      "Press X or A on the wheel to turn the radio on or off. Settings > Audio > Vehicle Radio turns it on by itself.",
    ],
    facts: [
      { label: "Open radio", value: "Hold Left on the D-pad" },
      { label: "Switch station", value: "Right stick or L1/R1" },
      { label: "On or off", value: "X / A" },
    ],
    faqs: [
      { question: "How do you change the radio station in GTA 6?", answer: "Get in a vehicle, hold Left on the D-pad and pick a station with the right stick or L1 and R1 (LB and RB on Xbox)." },
      { question: "How do you turn on the radio in GTA 6?", answer: "Hold Left on the D-pad in a vehicle and press X on PS5 or A on Xbox. You can also set Vehicle Radio to On in the Audio settings." },
    ],
    related: [L.radioHub, L.radioList, L.firstPerson, L.tips, L.fastTravel],
  },
  {
    slug: "impounded-car",
    title: "GTA 6 Impounded Car: How to Get Your Car Back",
    heading: "Get your car back",
    description:
      "GTA 6 car impounded? Request it in the Scooter Bros app for a fee, or find the impound lot in the map's Personal tab and take it back. Unofficial guide.",
    keywords: ["GTA 6 impound", "GTA 6 how to get car out of impound", "GTA 6 how to get my car back", "GTA 6 impound lot location", "GTA 6 where is my car", "GTA 6 car impounded"],
    image: IMPOUND,
    imageAlt: "The police impound lot in Hamlet",
    kind: "vehicle",
    answer: [
      "Police impound your registered car if you're Wasted or Busted in it, or ditch it during a chase.",
      "Open Scooter Bros on your phone, pick the car and request it. It costs a fee.",
      "Or open the map, go to the Personal tab, find the impound lot and steal the car back.",
      "In Chapter 1, before Scooter Bros, call Joey from your contacts.",
    ],
    facts: [
      { label: "Quick fix", value: "Scooter Bros app, for a fee" },
      { label: "Find it", value: "Map > Personal tab" },
      { label: "Chapter 1", value: "Call Joey" },
    ],
    faqs: [
      { question: "How do you get your car out of impound in GTA 6?", answer: "Open the Scooter Bros app, pick the impounded car and request it for a fee. You can also find the impound lot in the map's Personal tab and steal it back." },
      { question: "Where is my car in GTA 6?", answer: "Open the map and go to the Personal tab. It marks your personal vehicle and the last car you left." },
    ],
    related: [L.callCar, L.scooterBros, L.register, L.wanted],
  },
  {
    slug: "bank-account-atm",
    title: "GTA 6 Bank Account and ATM Locations: How to Deposit Cash",
    heading: "Bank account and ATMs",
    description:
      "How to get a bank account in GTA 6: finish the Chapter 1 mission Buck Me. Find an ATM with BuckMe's ATM Finder and deposit your cash. Unofficial guide.",
    keywords: ["GTA 6 bank account", "GTA 6 how to get a bank account", "GTA 6 ATM locations", "GTA 6 how to use ATM", "GTA 6 where to find ATM", "GTA 6 deposit cash"],
    kind: "money",
    answer: [
      "You open your BuckMe bank account in the Chapter 1 story mission Buck Me.",
      "To find an ATM, open BuckMe on your phone and pick ATM Finder. It sets a route to the closest one.",
      "Press Triangle or Y at the ATM to deposit or withdraw. You lose the cash you carry when Wasted or Busted, so bank it.",
    ],
    facts: [
      { label: "Unlock", value: "Buck Me, Chapter 1" },
      { label: "Find an ATM", value: "BuckMe > ATM Finder" },
      { label: "Max cash on you", value: "$20,000" },
    ],
    faqs: [
      { question: "How do you get a bank account in GTA 6?", answer: "Finish the Chapter 1 story mission Buck Me. It opens your BuckMe account and adds the app to your phone." },
      { question: "Where are ATMs in GTA 6?", answer: "Open BuckMe on your phone and pick ATM Finder to get a route to the closest one. The map's Personal tab also lists every deposit spot." },
    ],
    related: [L.buckMe, L.buckMeMission, L.money, L.fastTravel],
  },
  {
    slug: "mask",
    title: "GTA 6 Where to Buy a Mask and How to Wear It",
    heading: "Where to get a mask",
    description:
      "Where to buy a mask in GTA 6: Chuck's Tackle & Shot in Key Lento sells gaiters that work as masks, and many Ammu-Nations have face coverings. Unofficial.",
    keywords: ["GTA 6 mask", "GTA 6 where to buy a mask", "GTA 6 how to get a mask", "GTA 6 mask location", "GTA 6 mask store", "GTA 6 bandana"],
    image: CHUCKS,
    imageAlt: "Chuck's Tackle & Shot in Key Lento",
    kind: "clothing",
    answer: [
      "The first place to buy one is Chuck's Tackle & Shot in Key Lento, east of Jason's house.",
      "It sells gaiters that work as a mask. Many Ammu-Nation stores also sell face coverings.",
      "To wear it, hold L1 or LB, move to Items with R1 or RB and pick the mask slot. Use the D-pad to pull it up or down.",
    ],
    facts: [
      { label: "First store", value: "Chuck's Tackle & Shot, Key Lento" },
      { label: "Also", value: "Many Ammu-Nations" },
      { label: "Wear it", value: "Hold L1/LB > Items" },
    ],
    faqs: [
      { question: "Where do you buy a mask in GTA 6?", answer: "Chuck's Tackle & Shot in Key Lento, east of Jason's house, sells gaiters that work as a mask. Many Ammu-Nation stores sell face coverings too." },
      { question: "How do you wear a mask in GTA 6?", answer: "Hold L1 or LB for the loadout, move to Items with R1 or RB and pick the mask slot. The D-pad changes how you wear it." },
    ],
    related: [L.gunStores, L.wanted, L.clothes, L.clothing],
  },
  {
    slug: "switch-characters",
    title: "GTA 6 How to Switch Characters and Play as Lucia",
    heading: "Switch between Jason and Lucia",
    description:
      "How to switch characters in GTA 6: press Right on the D-pad once both are open in Chapter 2. When you can play as Lucia, spoiler-light. Unofficial guide.",
    keywords: ["GTA 6 switch characters", "GTA 6 how to switch characters", "GTA 6 how to play as Lucia", "GTA 6 unlock Lucia", "GTA 6 do you play as both characters", "GTA 6 can you play as Lucia"],
    image: JASON_AND_LUCIA,
    imageAlt: "Jason and Lucia, official Rockstar artwork",
    kind: "character",
    answer: [
      "Press Right on the D-pad to switch between Jason and Lucia.",
      "Early on you play Jason in the open world. Lucia joins some Chapter 1 missions, and you first explore as her after Chapter 1.",
      "You can switch back and forth during Chapter 2. A greyed-out character is busy for a story reason.",
    ],
    facts: [
      { label: "Button", value: "Right on the D-pad" },
      { label: "Both open", value: "During Chapter 2" },
      { label: "Greyed out", value: "Busy for a story reason" },
    ],
    faqs: [
      { question: "How do you switch characters in GTA 6?", answer: "Press Right on the D-pad and pick Jason or Lucia. It works once both are open to you during Chapter 2." },
      { question: "When can you play as Lucia in GTA 6?", answer: "Lucia is playable in some Chapter 1 missions. You first explore the open world as her after Chapter 1." },
    ],
    related: [L.characters, L.missions, L.howLong, L.save],
  },
  {
    slug: "replay-missions",
    title: "Can You Replay Missions in GTA 6? No, Here's What to Do",
    heading: "Can you replay missions?",
    description:
      "Can you replay missions in GTA 6? No. There is no mission replay menu. Keep a manual save before big missions so you can go back. Unofficial guide.",
    keywords: ["GTA 6 replay missions", "GTA 6 can you replay missions", "GTA 6 mission replay", "GTA 6 how to replay missions", "GTA 6 restart mission"],
    kind: "mission",
    answer: [
      "No. GTA 6 has no menu to replay finished story missions.",
      "The only way back is to load a manual save made before that mission.",
      "During a mission, the pause menu has Retry Checkpoint and Restart Mission.",
    ],
    facts: [
      { label: "Replay menu", value: "No" },
      { label: "Workaround", value: "Load an older manual save" },
      { label: "In a mission", value: "Retry Checkpoint or Restart" },
    ],
    faqs: [
      { question: "Can you replay missions in GTA 6?", answer: "No. There is no mission replay option. To play a mission again, load a manual save from before it." },
      { question: "How do you restart a mission in GTA 6?", answer: "Pause during the mission and pick Restart Mission, or Retry Checkpoint to go back to the last checkpoint." },
    ],
    related: [L.save, L.missions, L.howLong, L.tips],
  },
  {
    slug: "buy-a-house",
    title: "Can You Buy Houses in GTA 6? Safehouses and Garages",
    heading: "Can you buy a house?",
    description:
      "Can you buy houses in GTA 6? No. Safehouses come with the story. You can buy garages in the Vice City Real Estate app from Chapter 2. Unofficial guide.",
    keywords: ["GTA 6 can you buy houses", "GTA 6 buy a house", "GTA 6 buying property", "GTA 6 houses", "GTA 6 safehouses", "GTA 6 property"],
    image: JASONS_PLACE,
    imageAlt: "Jason's place in Key Lento",
    kind: "property",
    answer: [
      "No. You can't buy houses in GTA 6. Safehouses come with the story.",
      "You start at Jason's place in Key Lento and move as the story goes on.",
      "The only property you can buy is garages, through the Vice City Real Estate app in Chapter 2.",
    ],
    facts: [
      { label: "Buy a house", value: "No" },
      { label: "Safehouses", value: "Come with the story" },
      { label: "Buyable", value: "Garages, from Chapter 2" },
    ],
    faqs: [
      { question: "Can you buy houses in GTA 6?", answer: "No. Safehouses come with the story. The only property you can buy is garages." },
      { question: "How do you buy a garage in GTA 6?", answer: "Use the Vice City Real Estate app on your phone. It opens during Chapter 2." },
    ],
    related: [L.jasonsPlace, L.garages, L.register, L.railing],
  },
  {
    slug: "buy-a-car",
    title: "How to Buy a Car in GTA 6 (and Get a New Car)",
    heading: "How to get a new car",
    description:
      "How to buy a car in GTA 6: you don't buy from a dealer. Steal one, then register it with Moses or at a Pay 'n' Spray to keep it. Unofficial guide.",
    keywords: ["GTA 6 how to buy a car", "GTA 6 how to get a new car", "GTA 6 car dealership", "GTA 6 buying cars", "GTA 6 how to get a different car"],
    image: PAY_N_SPRAY_HAMLET,
    imageAlt: "Pay 'n' Spray in Hamlet",
    kind: "vehicle",
    answer: [
      "You don't buy cars from a dealer in GTA 6. You steal one and register it.",
      "Registering makes it your personal car, and the fee depends on the car.",
      "Moses registers cars from Chapter 2, and any Pay 'n' Spray from Chapter 3.",
    ],
    facts: [
      { label: "Dealer", value: "No" },
      { label: "Keep a car", value: "Steal it, then register it" },
      { label: "Where", value: "Moses or Pay 'n' Spray" },
    ],
    faqs: [
      { question: "Can you buy cars in GTA 6?", answer: "Not from a dealer. You steal a car and register it with Moses or at a Pay 'n' Spray to make it yours." },
      { question: "How do you get a new car in GTA 6?", answer: "Steal the car you want, then register it. Moses registers cars from Chapter 2 and any Pay 'n' Spray from Chapter 3." },
    ],
    related: [L.register, L.payNSpray, L.fastestCars, L.slimJim, L.keyCloner],
  },
  {
    slug: "how-to-heal",
    title: "GTA 6 How to Heal: Zombix, Food and Health Regen",
    heading: "How to heal",
    description:
      "How to heal in GTA 6: take Zombix from your loadout, eat or drink something with a heart icon, or stay out of fights so health refills a little. Unofficial.",
    keywords: ["GTA 6 how to heal", "GTA 6 health", "GTA 6 Zombix", "GTA 6 how to use medkit", "GTA 6 health regen"],
    kind: "activity",
    answer: [
      "Take Zombix from your loadout to heal, even in a fight.",
      "Food and drinks with a heart icon also refill health.",
      "Out of a fight, health slowly refills on its own, but only part of the bar.",
      "Buy Zombix from convenience store clerks.",
    ],
    facts: [
      { label: "Fastest", value: "Zombix" },
      { label: "Also", value: "Food and drinks" },
      { label: "Buy Zombix", value: "Convenience stores" },
    ],
    faqs: [
      { question: "How do you heal in GTA 6?", answer: "Take Zombix from your loadout, or eat and drink items with a heart icon. Out of combat, health slowly refills part of the way on its own." },
      { question: "Where do you get Zombix in GTA 6?", answer: "Buy it from the clerk at convenience stores." },
    ],
    related: [L.focus, L.weapons, L.wanted, L.tips, L.convenienceStores, L.streetFood, L.cafes],
  },
  {
    slug: "change-clothes",
    title: "GTA 6 How to Change Clothes and Save Outfits",
    heading: "How to change clothes",
    description:
      "How to change clothes in GTA 6: use the wardrobe at your safehouse, or save outfits to your car's trunk and change there. It also lowers Heat. Unofficial.",
    keywords: ["GTA 6 how to change clothes", "GTA 6 change outfit", "GTA 6 save outfits", "GTA 6 wardrobe", "GTA 6 how to change appearance"],
    image: BUY_OUTFIT,
    imageAlt: "Jason buying the Big Shots Tactical Gear outfit",
    kind: "clothing",
    answer: [
      "Your safehouse wardrobe holds every piece of clothing you own.",
      "Save outfits to your personal car's trunk from the safehouse, then change from the trunk anywhere.",
      "Changing your outfit is the quickest way to lower Heat after the cops see you.",
    ],
    facts: [
      { label: "All clothes", value: "Safehouse wardrobe" },
      { label: "On the go", value: "Your car's trunk" },
      { label: "Bonus", value: "Lowers Heat" },
    ],
    faqs: [
      { question: "How do you change clothes in GTA 6?", answer: "Use the wardrobe at your safehouse. You can also save outfits to your car's trunk and change there." },
      { question: "Does changing clothes lower your wanted level in GTA 6?", answer: "Yes. Changing your outfit is one of the quickest ways to lower Heat after the police have seen you." },
    ],
    related: [L.wanted, L.clothing, L.mask, L.jasonsPlace, L.vercetti],
  },
  {
    slug: "slim-jim",
    title: "GTA 6 How to Get the Slim Jim and Open Locked Cars",
    heading: "Slim jim",
    description:
      "How to get a slim jim in GTA 6: Moses gives it to you in the Chapter 2 mission Moses. It opens locked cars without the alarm. Unofficial guide.",
    keywords: ["GTA 6 slim jim", "GTA 6 how to get a slim jim", "GTA 6 how to steal locked cars", "GTA 6 car alarm"],
    kind: "vehicle",
    answer: [
      "Moses gives you the slim jim in the Chapter 2 story mission Moses, right after Girls' Trip.",
      "It opens locked cars without setting off the alarm. Find the sweet spot with the stick to pop the door.",
      "It won't start keyless cars. Those need the key cloner from Chapter 3.",
    ],
    facts: [
      { label: "Unlock", value: "Moses, Chapter 2" },
      { label: "Opens", value: "Locked cars, no alarm" },
      { label: "Keyless cars", value: "Need the key cloner" },
    ],
    faqs: [
      { question: "How do you get a slim jim in GTA 6?", answer: "Moses gives it to you in the Chapter 2 story mission Moses, which comes after Girls' Trip." },
      { question: "What does the slim jim do in GTA 6?", answer: "It opens locked cars without setting off the alarm. It can't start keyless cars." },
    ],
    related: [L.moses, L.keyCloner, L.register, L.sellMoses, L.robCopCar, L.carTrackers, L.equipment],
  },
  {
    slug: "call-your-car",
    title: "GTA 6 How to Call Your Car with Scooter Bros",
    heading: "How to call your car",
    description:
      "How to call your car in GTA 6: open the Scooter Bros app, pick a registered car and tap Request. In Chapter 1, call Joey instead. Unofficial guide.",
    keywords: ["GTA 6 how to call your car", "GTA 6 call car", "GTA 6 summon car", "GTA 6 Scooter Bros", "GTA 6 how to call a tow truck"],
    kind: "phone",
    price: "Premium $12,500",
    answer: [
      "Open Scooter Bros on your phone, pick a registered car and choose Request. It costs a small fee.",
      "You get the app at the end of the Chapter 2 mission Moses.",
      "Scooter Bros Premium costs $12,500 and covers three deliveries a day. In Chapter 1, call Joey from your contacts.",
    ],
    facts: [
      { label: "App", value: "Scooter Bros" },
      { label: "Unlock", value: "Moses, Chapter 2" },
      { label: "Premium", value: "$12,500, 3 deliveries a day" },
    ],
    faqs: [
      { question: "How do you call your car in GTA 6?", answer: "Open the Scooter Bros app, pick a registered car and choose Request. It arrives for a small fee." },
      { question: "Is Scooter Bros Premium worth it in GTA 6?", answer: "Premium costs $12,500 and covers three deliveries a day, including impounded cars, so it pays off if you call your car often." },
    ],
    related: [L.scooterBros, L.impound, L.register, L.fastTravel],
  },
  {
    slug: "fast-travel",
    title: "GTA 6 Fast Travel: How to Use RydeMe (Taxi)",
    heading: "Fast travel",
    description:
      "How to fast travel in GTA 6: order a RydeMe from your phone after the Chapter 1 mission Buck Me, then pay $100 more to skip the ride. Unofficial guide.",
    keywords: ["GTA 6 fast travel", "GTA 6 how to fast travel", "GTA 6 taxi", "GTA 6 how to get a taxi", "GTA 6 RydeMe", "GTA 6 how to call taxi"],
    image: RYDE_ME,
    imageAlt: "The RydeMe app on Jason's phone",
    kind: "phone",
    price: "Skip +$100",
    answer: [
      "RydeMe is the fast travel in GTA 6. It's added to your phone after the Chapter 1 mission Buck Me.",
      "Open RydeMe and pick your safehouse, your map marker or a new destination.",
      "Ride along, or pay $100 more to skip the trip.",
    ],
    facts: [
      { label: "App", value: "RydeMe" },
      { label: "Unlock", value: "Buck Me, Chapter 1" },
      { label: "Skip the ride", value: "+$100" },
    ],
    faqs: [
      { question: "Is there fast travel in GTA 6?", answer: "Yes. Order a RydeMe from your phone and skip the ride for $100 extra." },
      { question: "How do you get a taxi in GTA 6?", answer: "Open the RydeMe app on your phone. It unlocks after the Chapter 1 mission Buck Me, which opens your bank account." },
    ],
    related: [L.rydeMe, L.callCar, L.bank, L.buckMeMission],
  },
  {
    slug: "focus",
    title: "GTA 6 Focus: How to Use It and Level It Up",
    heading: "Focus",
    description:
      "How to use Focus in GTA 6: press both sticks (L3 + R3). It slows time in fights and spots weak points. Level it up with Focus training. Unofficial guide.",
    keywords: ["GTA 6 how to use focus", "GTA 6 focus", "GTA 6 focus mode", "GTA 6 dead eye", "GTA 6 how to level up focus"],
    kind: "activity",
    answer: [
      "Press both sticks at once (L3 + R3) to use Focus.",
      "In a gunfight it slows time and shows weak spots. It also helps you spot fish and track animals.",
      "Focus for gunfights unlocks in the Chapter 1 mission Down To Earth.",
      "Train to get more Focus. Feeding Jason's snake and shooting hoops at his house both help early on.",
    ],
    facts: [
      { label: "Button", value: "L3 + R3" },
      { label: "Combat Focus", value: "Down To Earth, Chapter 1" },
      { label: "Level up", value: "Focus training" },
    ],
    faqs: [
      { question: "How do you use Focus in GTA 6?", answer: "Press both thumbsticks together, L3 and R3 on PS5 or LS and RS on Xbox." },
      { question: "When do you unlock Focus in GTA 6?", answer: "Focus for gunfights unlocks in the Chapter 1 story mission Down To Earth." },
    ],
    related: [L.downToEarth, L.heal, L.weapons, L.tips, L.petAnimals],
  },
  {
    slug: "online",
    title: "Does GTA 6 Have Online? GTA 6 Online at Launch",
    heading: "Does GTA 6 have online?",
    description:
      "Does GTA 6 have online? No. GTA 6 is single player at launch, with no online or co-op. Rockstar hasn't given a date for an online mode. Unofficial guide.",
    keywords: ["GTA 6 online", "does GTA 6 have online", "GTA 6 is there online", "GTA 6 multiplayer", "GTA 6 co-op"],
    kind: "activity",
    answer: [
      "No. GTA 6 is single player at launch.",
      "There is no online mode and no local co-op.",
      "Rockstar hasn't given a date for an online mode.",
    ],
    facts: [
      { label: "Online at launch", value: "No" },
      { label: "Co-op", value: "No" },
      { label: "Online date", value: "Not announced" },
    ],
    faqs: [
      { question: "Does GTA 6 have online?", answer: "No. GTA 6 launched as a single-player game with no online mode." },
      { question: "Can you play GTA 6 co-op?", answer: "No. There is no online or local co-op. Jason and Lucia are both played by you." },
    ],
    related: [L.howLong, L.switchChar, L.tips, L.cheats],
  },
  // Batch 2 (November 19, 2026)
  {
    slug: "lab-fees-codes",
    title: "GTA 6 Lab Fees Codes: Lab Door 0420 and Brian's Lockup 7700",
    heading: "Lab Fees door codes",
    description:
      "GTA 6 Lab Fees codes: the gift shop lab door is 0420 and Brian's lockup is 7700. Where to use each code in the Chapter 1 rent mission. Unofficial guide.",
    keywords: ["GTA 6 lab fees code", "GTA 6 brian rent code", "GTA 6 brian rent door code", "GTA 6 lab fees door code", "GTA 6 lab code", "GTA 6 brian lockup code"],
    kind: "mission",
    price: "Pays $600",
    answer: [
      "The lab door in the gift shop is 0420. The clerk tells you, and it's also on the back of a notepad in the shop.",
      "Brian's lockup is 7700. Brian gives it to you on the phone after you grab the acid.",
      "Your $600 lands in the mailbox outside Jason's house, since you don't have a bank account yet.",
    ],
    facts: [
      { label: "Lab door", value: "0420" },
      { label: "Brian's lockup", value: "7700" },
      { label: "Pay", value: "$600, in Jason's mailbox" },
    ],
    faqs: [
      { question: "What is the lab code in GTA 6 Lab Fees?", answer: "The lab door code is 0420. The clerk gives it to you, and it's also written on the back of a notepad in the shop." },
      { question: "What is Brian's lockup code in GTA 6?", answer: "Brian's lockup code is 7700. He tells you on the phone during Lab Fees." },
    ],
    related: [L.labFeesMission, L.pipework, L.robStore, L.missions, L.safeCodes],
  },
  {
    slug: "pipework",
    title: "GTA 6 Pipework: Mandy's Sink, Plunger and House Location",
    heading: "Pipework (Mandy's rent)",
    description:
      "GTA 6 Pipework walkthrough: Mandy's house is a short drive from Jason's place. Take the plunger from her bathroom, then fix the kitchen sink. Unofficial guide.",
    keywords: ["GTA 6 pipework", "GTA 6 pipework mission", "GTA 6 mandy house location", "GTA 6 mandy sink", "GTA 6 what was in mandy's sink", "GTA 6 can you romance mandy"],
    kind: "mission",
    answer: [
      "Mandy's house is a short drive from Jason's place in Key Lento. Follow the Collect Mandy's Rent marker.",
      "The plunger is on the bathroom floor next to the toilet. Take it to the kitchen sink and click the right stick to plunge.",
      "When Jason gets under the sink, hold R2 or RT to use the wrench. You can't romance Mandy, whatever you say.",
    ],
    facts: [
      { label: "Chapter", value: "1" },
      { label: "Plunger", value: "Bathroom, next to the toilet" },
      { label: "Wrench", value: "Hold R2 / RT" },
    ],
    faqs: [
      { question: "Where is the plunger in GTA 6 Pipework?", answer: "On the bathroom floor next to the toilet, across the hall from Mandy's bedroom." },
      { question: "Can you romance Mandy in GTA 6?", answer: "No. Mandy flirts with Jason during Pipework, but no dialogue choice leads to a romance." },
    ],
    related: [L.pipeworkMission, L.labFees, L.heyArnold, L.missions],
  },
  {
    slug: "hey-arnold",
    title: "GTA 6 Hey Arnold: Should You Kill or Spare Arnold?",
    heading: "Kill or spare Arnold?",
    description:
      "GTA 6 Arnold decision: the story goes on the same either way. Sparing him points you toward a Restrained profile and pays off later. Unofficial guide.",
    keywords: ["GTA 6 arnold decision", "GTA 6 kill or spare arnold", "GTA 6 what to do with arnold", "GTA 6 hey arnold", "GTA 6 arnold spare"],
    kind: "mission",
    answer: [
      "It's your call. The story carries on the same way whether you kill or spare Arnold.",
      "Sparing him counts toward a Restrained criminal profile. Killing him counts toward Hardened.",
      "If you spare him, Arnold sends Jason $10,000 as a thank-you later in the game.",
    ],
    facts: [
      { label: "Chapter", value: "1" },
      { label: "Spare", value: "Restrained, $10,000 later" },
      { label: "Kill", value: "Hardened" },
    ],
    faqs: [
      { question: "Should you kill or spare Arnold in GTA 6?", answer: "Sparing him is the better pick. The story is the same either way, but Arnold later sends Jason $10,000 as a thank-you." },
      { question: "Does killing Arnold matter in GTA 6?", answer: "Only a little. It counts toward a Hardened criminal profile, while sparing him counts toward Restrained." },
    ],
    related: [L.arnoldMission, L.islandDreams, L.wanted, L.missions],
  },
  {
    slug: "feng-shui",
    title: "GTA 6 Feng Shui: Tenebrae Lux Puzzle Solution in 3 Moves",
    heading: "Feng Shui puzzle",
    description:
      "GTA 6 Feng Shui puzzle solution: in Tenebrae Lux, move the bottom-left tower up, the middle tower down, then the top-right tower down. Unofficial guide.",
    keywords: ["GTA 6 feng shui puzzle", "GTA 6 feng shui mission", "GTA 6 tenebrae lux", "GTA 6 tenebrae lux puzzle", "GTA 6 feng shui game"],
    image: JASONS_PLACE,
    imageAlt: "Jason's place in Key Lento",
    kind: "mission",
    answer: [
      "In Tenebrae Lux, walk to the hut and use the board inside. Start from a fresh board with all six pieces.",
      "Move the bottom-left tower up, then the middle tower down, then the top-right tower down.",
      "Towers clear the pieces they pass. Clear the board, then Cal switches to Street Trash III.",
    ],
    facts: [
      { label: "Move 1", value: "Bottom-left tower up" },
      { label: "Move 2", value: "Middle tower down" },
      { label: "Move 3", value: "Top-right tower down" },
    ],
    faqs: [
      { question: "How do you solve the Feng Shui puzzle in GTA 6?", answer: "On a fresh Tenebrae Lux board, move the bottom-left tower up, the middle tower down, then the top-right tower down." },
      { question: "Can you play Tenebrae Lux again in GTA 6?", answer: "Yes. After Feng Shui you can play the console games on the TV at Jason's place." },
    ],
    related: [L.fengShuiMission, L.jasonsPlace, L.jasonsPlaceMap, L.railing, L.missions],
  },
  {
    slug: "island-dreams",
    title: "GTA 6 Island Dreams: Where to Find All 3 Treasures",
    heading: "Island Dreams treasure",
    description:
      "GTA 6 Island Dreams treasure locations: use the metal detector outside the wreck. One by the flat wreck plates, one at the rock wall, one by a crate. Unofficial.",
    keywords: ["GTA 6 island dreams", "GTA 6 island dreams treasure", "GTA 6 island dreams where is the treasure", "GTA 6 island dreams walkthrough", "GTA 6 scuba diving mission"],
    image: TREASURE,
    imageAlt: "Jason diving for treasure at a shipwreck",
    kind: "mission",
    answer: [
      "Equip the metal detector and search the pink area outside the wreck. The light turns green when you're close.",
      "One treasure is by the flat wreck plates, one at the foot of the rock wall, and one by a crate on the sandy floor.",
      "A shark shows up after you pull Dobbs out of the grate. Switch to the harpoon gun and shoot it.",
    ],
    facts: [
      { label: "Treasure 1", value: "Flat wreck plates" },
      { label: "Treasure 2", value: "Base of the rock wall" },
      { label: "Treasure 3", value: "Crate on the sandy floor" },
    ],
    faqs: [
      { question: "Where are the treasures in GTA 6 Island Dreams?", answer: "Outside the wreck, not inside. One is by the flat wreck plates, one at the base of the rock wall and one by a crate on the sandy floor." },
      { question: "How do you find treasure in GTA 6?", answer: "Equip the metal detector and sweep the seabed. When its light turns green, swim closer until the gold chest prompt appears." },
    ],
    related: [L.islandMission, L.kenton, L.treasureDiving, L.shark, L.scuba, L.shipwrecks],
  },
  {
    slug: "pick-up-groceries",
    title: "GTA 6 How to Buy Groceries (Pick Up Groceries)",
    heading: "How to buy groceries",
    description:
      "How to buy groceries in GTA 6: take any three marked items off the shelf, put the bags in your trunk and carry them into Jason's house. Unofficial guide.",
    keywords: ["GTA 6 how to buy groceries", "GTA 6 groceries", "GTA 6 pick up groceries", "GTA 6 grocery store", "GTA 6 buying groceries"],
    kind: "mission",
    answer: [
      "Go to the marked grocery store in Key Lento and take any three items with pink markers.",
      "Each item is paid for when you take it off the shelf. You don't need the register.",
      "Put the bags in your car's trunk, drive home and carry them into Jason's house.",
    ],
    facts: [
      { label: "Items", value: "Any 3 with pink markers" },
      { label: "Pay", value: "Automatic, off the shelf" },
      { label: "Drop off", value: "Jason's house" },
    ],
    faqs: [
      { question: "How do you buy groceries in GTA 6?", answer: "Take any three items with pink markers off the shelf. Each one is paid for automatically, so you don't need the register." },
      { question: "Where do you drop off the groceries in GTA 6?", answer: "Put them in your trunk, drive back to Jason's house and carry the bags inside." },
    ],
    related: [L.railing, L.jasonsPlace, L.tips, L.missions],
  },
  {
    slug: "scuba-gear",
    title: "GTA 6 Where to Get Scuba Gear for Treasure Diving",
    heading: "Where to get scuba gear",
    description:
      "Where to get scuba gear in GTA 6: on Kenton's charter boat at Island Dreams in Key Lento, or the spare set on the dock. It adds a metal detector. Unofficial.",
    keywords: ["GTA 6 scuba gear", "GTA 6 where to get scuba gear", "GTA 6 scuba gear location", "GTA 6 scuba diving", "GTA 6 how to dive underwater"],
    image: TREASURE,
    imageAlt: "Jason diving for treasure at a shipwreck",
    kind: "activity",
    answer: [
      "Go to Kenton's Island Dreams boat charters in Key Lento after the Island Dreams mission.",
      "Use the Scuba Gear prompt by the yellow tanks at the back of the charter boat. There's also a spare set on the dock.",
      "The gear adds a metal detector and a speargun. Hold R1 or RB to dive.",
    ],
    facts: [
      { label: "Where", value: "Island Dreams dock, Key Lento" },
      { label: "Adds", value: "Metal detector and speargun" },
      { label: "Dive", value: "Hold R1 / RB" },
    ],
    faqs: [
      { question: "Where do you get scuba gear in GTA 6?", answer: "At Kenton's Island Dreams dock in Key Lento. Use the prompt by the yellow tanks on the charter boat, or the spare set on the dock." },
      { question: "How do you dive underwater in GTA 6?", answer: "Put on the scuba gear, get in the water and hold R1 on PS5 or RB on Xbox." },
    ],
    related: [L.treasureDiving, L.islandDreams, L.kenton, L.shark, L.shipwrecks, L.kraken, L.ghostShip],
  },
  {
    slug: "refuel",
    title: "GTA 6 Gas: How to Refuel and Find Gas Stations",
    heading: "Gas and refueling",
    description:
      "Do cars need gas in GTA 6? Yes. Press Down on the D-pad to check fuel, then pull up to a pump at any gas station to refuel. Unofficial guide.",
    keywords: ["GTA 6 gas", "GTA 6 gas stations", "GTA 6 gas station locations", "GTA 6 where to get gas", "GTA 6 gas gauge", "GTA 6 refuel"],
    image: REFUEL,
    imageAlt: "Jason filling up at a gas pump",
    kind: "vehicle",
    answer: [
      "Yes, cars use fuel in GTA 6. Press Down on the D-pad to see the pump icon: green is fine, yellow is low, red is empty.",
      "Pull up to a pump at a gas station and press X or A to refuel for a small fee.",
      "Find stations in the map's Vehicles tab. Electric cars use chargers instead.",
    ],
    facts: [
      { label: "Check fuel", value: "Down on the D-pad" },
      { label: "Refuel", value: "X / A at a pump" },
      { label: "Find one", value: "Map > Vehicles > Gas Stations" },
    ],
    faqs: [
      { question: "Do cars run out of gas in GTA 6?", answer: "Yes. Gas cars need fuel. The pump icon turns yellow when you're low and red when the tank is empty." },
      { question: "How do you refuel in GTA 6?", answer: "Drive up to a pump at a gas station and press X on PS5 or A on Xbox, then pick refuel." },
    ],
    related: [L.gasStations, L.repairCar, L.customize, L.callCar, L.register],
  },
  {
    slug: "repair-car",
    title: "GTA 6 How to Repair Your Car",
    heading: "How to repair your car",
    description:
      "How to repair your car in GTA 6: use the repair option at a gas station pump. In Chapter 1, call Joey. Later, Scooter Bros brings back wrecked cars. Unofficial.",
    keywords: ["GTA 6 how to repair car", "GTA 6 repair car", "GTA 6 fix car", "GTA 6 car damage"],
    image: GAS_STATION,
    imageAlt: "The services prompt at a gas station pump",
    kind: "vehicle",
    answer: [
      "Pull up to a pump at any gas station and pick the repair option for a fee.",
      "In Chapter 1, call Joey from your contacts. He fixes your car and brings it to you.",
      "From Chapter 2, Scooter Bros brings back a wrecked personal car for a fee. A wrecked stolen car is gone for good.",
    ],
    facts: [
      { label: "Anytime", value: "Gas station pump" },
      { label: "Chapter 1", value: "Call Joey" },
      { label: "Wrecked", value: "Scooter Bros, owned cars only" },
    ],
    faqs: [
      { question: "How do you repair your car in GTA 6?", answer: "Drive up to a pump at a gas station and choose repair. In Chapter 1 you can also call Joey." },
      { question: "What happens if your car is destroyed in GTA 6?", answer: "A registered car comes back through Scooter Bros for a fee. A stolen car you haven't registered is lost, with anything in its trunk." },
    ],
    related: [L.refuel, L.carWashes, L.callCar, L.register, L.customize],
  },
  {
    slug: "customize-car",
    title: "GTA 6 How to Customize Your Car at a Mod Shop",
    heading: "Customize your car",
    description:
      "How to customize cars in GTA 6: drive to a mod shop that fits your vehicle type. A tracked car must be registered before you can mod it. Unofficial guide.",
    keywords: ["GTA 6 customize car", "GTA 6 car customization", "GTA 6 mod shop", "GTA 6 how to customize car", "GTA 6 tuning"],
    image: COASTAL,
    imageAlt: "Coastal Auto Care in Key Lento",
    kind: "mod",
    answer: [
      "Drive to a mod shop. There are 14, and each one works on a type of vehicle. Coastal Auto Care is the one in Key Lento.",
      "A car with a tracker can't be modded until you register it, which turns the tracker off.",
      "Repair the car first if it's damaged.",
    ],
    facts: [
      { label: "Mod shops", value: "14" },
      { label: "Key Lento", value: "Coastal Auto Care" },
      { label: "Tracked car", value: "Register it first" },
    ],
    faqs: [
      { question: "How do you customize cars in GTA 6?", answer: "Take the car to a mod shop that works on that type of vehicle and pick parts, paint and wheels from the menu." },
      { question: "Why can't I mod my car in GTA 6?", answer: "Cars with a tracker can't be modded until you register them, and some shops only work on certain vehicle types." },
    ],
    related: [L.modShops, L.register, L.repairCar, L.fastestCars],
  },
  {
    slug: "headphones",
    title: "GTA 6 Where to Get Headphones and Listen to Music",
    heading: "Where to get headphones",
    description:
      "Where to get headphones in GTA 6: electronics stores sell them. Zeke's Gadgets in Hamlet has them for $119. Hold Left on the D-pad to play music. Unofficial.",
    keywords: ["GTA 6 headphones", "GTA 6 where to get headphones", "GTA 6 earphones", "GTA 6 listen to music walking", "GTA 6 headphones in game"],
    kind: "radio",
    price: "$119",
    answer: [
      "Buy headphones at an electronics store. One of the first is Zeke's Gadgets in Hamlet, at $119.",
      "With them on, hold Left on the D-pad and press X or A to turn music on or off.",
      "You can then listen to radio stations and podcasts on foot.",
    ],
    facts: [
      { label: "Where", value: "Electronics stores" },
      { label: "First shop", value: "Zeke's Gadgets, Hamlet" },
      { label: "Price", value: "$119" },
    ],
    faqs: [
      { question: "Where do you get headphones in GTA 6?", answer: "At electronics stores. Zeke's Gadgets in Hamlet sells them for $119." },
      { question: "How do you listen to music on foot in GTA 6?", answer: "Wear headphones, then hold Left on the D-pad and press X or A to turn the music on." },
    ],
    related: [L.phoneHeadphones, L.radio, L.radioHub, L.radioList, L.fastTravel],
  },
  {
    slug: "plane",
    title: "GTA 6 How to Get a Plane Early and Fly It",
    heading: "Get a plane",
    description:
      "How to get a plane in GTA 6: a Bottcher Duster sits at a small airstrip off Boundary Road, near Key Lento, from Chapter 1. Flying controls inside. Unofficial.",
    keywords: ["GTA 6 where to find planes", "GTA 6 how to fly the plane", "GTA 6 plane locations", "GTA 6 how to get a plane", "GTA 6 planes"],
    kind: "vehicle",
    answer: [
      "A Bottcher Duster crop plane sits at a small airstrip off Boundary Road in Mariana County, about 1.4 km from Jason's house.",
      "You can take it as soon as you're in the open world as Jason.",
      "Hold R2 or RT to speed up and pull back on the left stick to lift off. L3 raises the landing gear.",
    ],
    facts: [
      { label: "Early plane", value: "Bottcher Duster" },
      { label: "Where", value: "Airstrip off Boundary Road" },
      { label: "Throttle", value: "R2 / RT" },
    ],
    faqs: [
      { question: "Where can you find a plane in GTA 6?", answer: "A Bottcher Duster is parked at a small airstrip off Boundary Road in Mariana County, about 1.4 km from Jason's house." },
      { question: "How do you fly a plane in GTA 6?", answer: "Hold R2 or RT to build speed on the runway, then pull back on the left stick to take off. Use the left stick to pitch and roll." },
    ],
    related: [L.mapFog, L.fastTravel, L.vehiclesHub, L.wanted, L.fighterJet],
  },
  {
    slug: "unlock-map",
    title: "GTA 6 How to Unlock the Whole Map (Remove Map Fog)",
    heading: "Unlock the map",
    description:
      "How to unlock the map in GTA 6: the fog clears as you visit each area. The fastest way is flying a plane over the dark parts. No cheat does it. Unofficial.",
    keywords: ["GTA 6 how to unlock map", "GTA 6 map unlocked", "GTA 6 map fog", "GTA 6 unfog map", "GTA 6 reveal map"],
    kind: "location",
    answer: [
      "The map is covered in fog until you visit each area yourself. No cheat clears it.",
      "The fastest way is to fly a plane over the dark parts of the map.",
      "Take the Bottcher Duster near Key Lento and land for a new plane when the fuel gets low.",
    ],
    facts: [
      { label: "Clears by", value: "Visiting each area" },
      { label: "Fastest", value: "Fly a plane" },
      { label: "Cheat", value: "None" },
    ],
    faqs: [
      { question: "How do you unlock the whole map in GTA 6?", answer: "Visit every area. Flying a plane over the fogged parts is the quickest way." },
      { question: "Is there a cheat to reveal the map in GTA 6?", answer: "No. You have to clear the fog by going there." },
    ],
    related: [L.plane, L.mapHub, L.fastTravel, L.tips],
  },
  {
    slug: "fishing",
    title: "GTA 6 How to Fish: Rod, Casting and Reeling",
    heading: "How to fish",
    description:
      "How to fish in GTA 6: fishing is open from the start. Pick the rod in your loadout near water, cast with L2 and R2, then reel with the right stick. Unofficial.",
    keywords: ["GTA 6 how to fish", "GTA 6 fishing", "GTA 6 fishing rod", "GTA 6 fishing guide", "GTA 6 fishing mechanic"],
    kind: "activity",
    answer: [
      "Fishing is open as soon as you're in the open world as Jason. The dock at his house works.",
      "Near water, hold L1 or LB, pick the fishing rod from Equipment, then hold L2 and press R2 to cast.",
      "Press R2 when a fish bites, pull the left stick against it, and turn the right stick to reel when it rests.",
      "Chuck's Tackle & Shot in Key Lento sells better lures.",
    ],
    facts: [
      { label: "Unlock", value: "From the start" },
      { label: "Cast", value: "Hold L2, press R2" },
      { label: "Lures", value: "Chuck's Tackle & Shot" },
    ],
    faqs: [
      { question: "When can you fish in GTA 6?", answer: "Right away. As soon as you're in the open world as Jason, walk to a dock and pick the rod from your loadout." },
      { question: "Does fishing help in GTA 6?", answer: "Yes. Catching fish raises your Focus." },
    ],
    related: [L.focus, L.hunting, L.mask, L.animals],
  },
  {
    slug: "hunting",
    title: "GTA 6 Hunting: How to Unlock It and Sell Animals",
    heading: "Hunting",
    description:
      "How to hunt in GTA 6: meet Bret in Chapter 2. Use a scoped rifle for one clean shot, then sell animals in good shape to Bret. Unofficial guide.",
    keywords: ["GTA 6 hunting", "GTA 6 how to hunt", "GTA 6 hunting animals", "GTA 6 sell animals", "GTA 6 hunting system"],
    image: HUNTING,
    imageAlt: "Hunting in Leonida, official Rockstar still",
    kind: "activity",
    answer: [
      "Hunting opens when you meet Bret in Chapter 2.",
      "Use a scoped hunting rifle and take one clean shot. Extra shots lower the animal's quality.",
      "Bret only buys animals in good or pristine shape. Carry small ones yourself and let his truck pick up big ones.",
    ],
    facts: [
      { label: "Unlock", value: "Meet Bret, Chapter 2" },
      { label: "Weapon", value: "Scoped hunting rifle" },
      { label: "Sell to", value: "Bret" },
    ],
    faqs: [
      { question: "How do you unlock hunting in GTA 6?", answer: "Meet Bret during Chapter 2. He buys the animals you hunt." },
      { question: "Why won't Bret buy my animal in GTA 6?", answer: "He only takes animals in good or pristine condition. Use one clean shot with a scoped rifle." },
    ],
    related: [L.animals, L.fishing, L.gunStores, L.money],
  },
  {
    slug: "sell-cars",
    title: "GTA 6 How to Sell Cars and Where to Sell Stolen Cars",
    heading: "How to sell cars",
    description:
      "Where to sell cars in GTA 6: Moses buys cars with no tracker from Chapter 2, any Pay 'n' Spray from Chapter 3, and Randy buys high-end cars. Unofficial.",
    keywords: ["GTA 6 how to sell cars", "GTA 6 where to sell cars", "GTA 6 can i sell stolen cars", "GTA 6 sell stolen cars", "GTA 6 selling cars"],
    image: PAY_N_SPRAY,
    imageAlt: "Pay 'n' Spray in Key Lento",
    kind: "money",
    answer: [
      "From Chapter 2, sell cars with no tracker to Moses in Port Gellhorn.",
      "From early Chapter 3, any of the 19 Pay 'n' Sprays buys stolen cars. Newer cars pay more.",
      "Mid Chapter 3, Randy buys high-end cars from his wish list. Scan cars with WAiNK to see their value.",
    ],
    facts: [
      { label: "Moses", value: "$1,000 to $10,000+" },
      { label: "Pay 'n' Spray", value: "$4,000+" },
      { label: "Randy", value: "$30,000+" },
    ],
    faqs: [
      { question: "Where do you sell cars in GTA 6?", answer: "Moses buys cars with no tracker from Chapter 2, any Pay 'n' Spray buys stolen cars from Chapter 3, and Randy buys high-end cars." },
      { question: "How do you know what a car is worth in GTA 6?", answer: "Scan it with the WAiNK app. It shows the sell value and the tracker." },
    ],
    related: [L.sellMoses, L.sellPayNSpray, L.randy, L.randyList, L.waink, L.register, L.vamos],
  },
  {
    slug: "workout",
    title: "GTA 6 Workout Window: How to Complete Workouts",
    heading: "Workouts",
    description:
      "GTA 6 workout window explained: finish three strength or cardio exercises before the timer ends to level up. A protein bar speeds up recovery. Unofficial.",
    keywords: ["GTA 6 workout window", "GTA 6 workout", "GTA 6 how to complete workout", "GTA 6 how to increase cardio", "GTA 6 how to do bench press", "GTA 6 workout not working"],
    image: FITNESS_APP,
    imageAlt: "The Fitness app on the in-game phone",
    kind: "activity",
    answer: [
      "Open the Fitness app to see your workout windows. Each exercise adds about 11%, up to 33% a day.",
      "Finish the full workout before the timer runs out, or you lose the gains.",
      "Cardio is running, cycling, swimming or the treadmill. Strength is weights like the bench press. Jason's balcony has gear at the start.",
      "A protein bar or shake halves the wait for the next window.",
    ],
    facts: [
      { label: "Per exercise", value: "About 11%" },
      { label: "Daily cap", value: "33%" },
      { label: "Max level", value: "4" },
    ],
    faqs: [
      { question: "How does the workout window work in GTA 6?", answer: "Each exercise in the window adds about 11%, up to 33% a day. Finish the workout before the timer ends or you lose the gains." },
      { question: "How do you increase cardio in GTA 6?", answer: "Run, cycle, swim, kayak or use the treadmill, bike or punching bag at a gym during a cardio workout window." },
    ],
    related: [L.gyms, L.focus, L.snake, L.jasonsPlace, L.heal, L.patchNotes],
  },
  {
    slug: "stealth-takedown",
    title: "GTA 6 How to Stealth Kill (Stealth Takedown)",
    heading: "Stealth takedown",
    description:
      "How to stealth kill in GTA 6: crouch with Circle or B, sneak up behind the enemy, grab with R2 or RT and press Square or X for the takedown. Unofficial.",
    keywords: ["GTA 6 stealth kill", "GTA 6 how to stealth kill", "GTA 6 stealth takedown", "GTA 6 stealth", "GTA 6 how to crouch"],
    kind: "weapon",
    answer: [
      "Press Circle (B on Xbox) to crouch and sneak up behind the enemy.",
      "Hold R2 (RT) to grab them, then press Square (X) to take them down.",
      "Stay out of sight while you move in. A guard who turns around breaks the takedown.",
    ],
    facts: [
      { label: "Crouch", value: "Circle / B" },
      { label: "Grab", value: "Hold R2 / RT" },
      { label: "Takedown", value: "Square / X" },
    ],
    faqs: [
      { question: "How do you stealth kill in GTA 6?", answer: "Crouch, sneak up behind the enemy, hold R2 or RT to grab them, then press Square or X." },
      { question: "How do you crouch in GTA 6?", answer: "Press Circle on PS5 or B on Xbox." },
    ],
    related: [L.cover, L.focus, L.weapons, L.wanted, L.silencedPistol],
  },
  {
    slug: "take-cover",
    title: "GTA 6 How to Take Cover, Dodge and Block",
    heading: "Take cover",
    description:
      "How to take cover in GTA 6: stand next to a wall or car and press R1 or RB. Hold L2 to peek and aim. In fist fights, X or A blocks and dodges. Unofficial.",
    keywords: ["GTA 6 how to take cover", "GTA 6 cover", "GTA 6 how to dodge", "GTA 6 how to block", "GTA 6 controls"],
    image: TAKE_COVER,
    imageAlt: "Jason in cover behind a wall during a shootout",
    kind: "weapon",
    answer: [
      "Move next to a wall, car or tree and press R1 (RB on Xbox) to take cover.",
      "Hold L2 (LT) to peek out and aim, then shoot with R2 (RT).",
      "In a fist fight, press X (A on Xbox) to block or dodge.",
    ],
    facts: [
      { label: "Cover", value: "R1 / RB" },
      { label: "Aim", value: "Hold L2 / LT" },
      { label: "Block or dodge", value: "X / A in melee" },
    ],
    faqs: [
      { question: "How do you take cover in GTA 6?", answer: "Stand next to cover and press R1 on PS5 or RB on Xbox. Hold L2 or LT to peek out and aim." },
      { question: "How do you dodge in GTA 6?", answer: "In a fist fight, press X on PS5 or A on Xbox to block or dodge." },
    ],
    related: [L.stealth, L.heal, L.focus, L.weapons],
  },
  {
    slug: "new-game",
    title: "GTA 6 New Game Plus? How to Start a New Game",
    heading: "New game and New Game Plus",
    description:
      "Does GTA 6 have New Game Plus? No. A new game starts again from the Prologue without your upgrades. Keep your old run in another save slot. Unofficial.",
    keywords: ["GTA 6 new game plus", "GTA 6 how to start new game", "GTA 6 new game", "GTA 6 restart story"],
    kind: "mission",
    answer: [
      "GTA 6 has no New Game Plus at launch.",
      "A new game starts again from the Prologue, without your money, upgrades or cars.",
      "Keep your old run safe in one of the 15 save slots before you start over.",
    ],
    facts: [
      { label: "New Game Plus", value: "No" },
      { label: "New game", value: "Starts at the Prologue" },
      { label: "Save slots", value: "15" },
    ],
    faqs: [
      { question: "Does GTA 6 have New Game Plus?", answer: "No. There is no New Game Plus at launch, so a new game starts from the beginning without your upgrades." },
      { question: "Can you keep playing after finishing GTA 6?", answer: "Yes. You can keep playing the open world after the story." },
    ],
    related: [L.save, L.replay, L.howLong, L.tips],
  },
  {
    slug: "pet-snake",
    title: "GTA 6 Snake: Jason's Pet Dolores and the Focus Boost",
    heading: "Jason's snake",
    description:
      "GTA 6 pet snake: Jason's snake Dolores lives in a terrarium by his kitchen. Feed her once a day for a 3% Focus boost. Unofficial guide.",
    keywords: ["GTA 6 snake", "GTA 6 snake name", "GTA 6 pet snake", "GTA 6 feed snake", "GTA 6 Dolores"],
    image: JASONS_PLACE,
    imageAlt: "Jason's place in Key Lento",
    kind: "animal",
    answer: [
      "Jason's pet snake is Dolores. Her terrarium is near the kitchen in his house in Key Lento.",
      "Feed her once a day for a 3% boost to Focus.",
      "Shooting hoops below the house also raises Focus early on.",
    ],
    facts: [
      { label: "Name", value: "Dolores" },
      { label: "Where", value: "Jason's place, by the kitchen" },
      { label: "Feed her", value: "+3% Focus, once a day" },
    ],
    faqs: [
      { question: "What is the snake's name in GTA 6?", answer: "Jason's pet snake is called Dolores." },
      { question: "Why feed the snake in GTA 6?", answer: "Feeding Dolores once a day gives Jason a 3% Focus boost." },
    ],
    related: [L.focus, L.jasonsPlace, L.workout, L.tips, L.petAnimals, L.jasonsStash],
  },
  {
    slug: "rob-store",
    title: "GTA 6 How to Rob a Store and Open the Safe",
    heading: "How to rob a store",
    description:
      "How to rob a store in GTA 6: aim at the clerk so he empties the register, turn off the alarm, find the safe code and wipe the camera footage. Unofficial.",
    keywords: ["GTA 6 how to rob", "GTA 6 how to rob a store", "GTA 6 cash register", "GTA 6 how to open cash register", "GTA 6 safe codes", "GTA 6 store robbery"],
    image: ROBBERY_ART,
    imageAlt: "Jason and Lucia robbery, official Rockstar artwork",
    kind: "money",
    answer: [
      "Store robberies are open from Chapter 1. Wear a mask, walk in and aim at the clerk so he empties the register.",
      "For the back-room safe, turn off the alarm panel first. The code is on a note or screen nearby, or the staff will tell you.",
      "Destroy the camera recording before you leave, then lose the cops.",
    ],
    facts: [
      { label: "Unlock", value: "Chapter 1" },
      { label: "Register", value: "Aim at the clerk" },
      { label: "Safe code", value: "Note, screen or staff" },
    ],
    faqs: [
      { question: "How do you rob a store in GTA 6?", answer: "Aim your gun at the clerk and he empties the register. For more cash, turn off the alarm and open the back-room safe." },
      { question: "Where are safe codes in GTA 6?", answer: "Each store's code is on a note or screen nearby, or an employee gives it up when threatened." },
    ],
    related: [L.storeRobberies, L.mask, L.wanted, L.moneyGlitch, L.liquorStores, L.robAtm, L.armoredTruck, L.safeCodes],
  },
  {
    slug: "helicopter",
    title: "GTA 6 How to Get a Helicopter Early",
    heading: "Get a helicopter",
    description:
      "How to get a helicopter in GTA 6: a Buckingham Maverick sits on the Southwind dock by Sherwin Boatworks, southwest of Key Lento. Rooftop helipads have more. Unofficial.",
    keywords: ["GTA 6 helicopter", "GTA 6 helicopter location", "GTA 6 how to get a helicopter", "GTA 6 helicopter spawn", "GTA 6 chopper"],
    kind: "vehicle",
    answer: [
      "An early Buckingham Maverick sits on a dock in Southwind, southwest of Key Lento along Sunbelt Highway (Route 1).",
      "Turn into the parking lot by the Sherwin Boatworks and Chicki's Tiki Bar signs, then go east through the open gate onto the dock.",
      "Helicopters also sit on some rooftop helipads, including in Vice City. Fly with R2 or RT for throttle, like a plane.",
    ],
    facts: [
      { label: "Early chopper", value: "Buckingham Maverick" },
      { label: "Where", value: "Southwind dock, by Sherwin Boatworks" },
      { label: "Throttle", value: "R2 / RT" },
    ],
    faqs: [
      { question: "Where can you find a helicopter in GTA 6?", answer: "A Buckingham Maverick is on the Southwind dock east of the Sherwin Boatworks parking lot, southwest of Key Lento. Some rooftop helipads have one too." },
      { question: "How do you fly a helicopter in GTA 6?", answer: "Hold R2 on PS5 or RT on Xbox to add throttle, and use the left stick to tilt. Same idea as the plane controls." },
    ],
    related: [L.plane, L.parachute, L.vehiclesHub, L.mapFog, L.militaryBase, L.silencedPistol],
  },
  {
    slug: "boat",
    title: "GTA 6 How to Get a Boat and Drive It",
    heading: "Get a boat",
    description:
      "How to get a boat in GTA 6: take small boats from docks and marinas around Leonida. A fishing boat sits behind Jason's house in Key Lento. You can't register boats. Unofficial.",
    keywords: ["GTA 6 boats", "GTA 6 how to get a boat", "GTA 6 boat controls", "GTA 6 boat location", "GTA 6 can you own a boat"],
    image: JET_SKIS,
    imageAlt: "Jet skis among boats in the Leonida Keys, official Rockstar still",
    kind: "vehicle",
    answer: [
      "Take a small boat from a dock or marina. There is one on the dock behind Jason's house in Key Lento from the start.",
      "You can't register a boat as a personal vehicle the way you can with cars.",
      "On the water, use the same vehicle controls: R2 or RT to accelerate, L2 or LT to brake.",
    ],
    facts: [
      { label: "Early boat", value: "Dock behind Jason's house" },
      { label: "Register?", value: "No, boats can't be personal vehicles" },
      { label: "Throttle", value: "R2 / RT" },
    ],
    faqs: [
      { question: "How do you get a boat in GTA 6?", answer: "Steal a small boat from a dock or marina. A fishing boat sits behind Jason's house in Key Lento early on." },
      { question: "Can you own a boat in GTA 6?", answer: "You can use boats you find, but you can't register one as a personal vehicle." },
    ],
    related: [L.boating, L.fishing, L.jasonsPlace, L.scuba, L.jetSki],
  },
  {
    slug: "parachute",
    title: "GTA 6 How to Get a Parachute and Use It",
    heading: "Get a parachute",
    description:
      "How to get a parachute in GTA 6: pick one up at Ammu-Nation or from a box on a base-jump rooftop. Press Cross or A to open it in freefall. Unofficial.",
    keywords: ["GTA 6 parachute", "GTA 6 how to get a parachute", "GTA 6 parachute jump", "GTA 6 where to buy parachute", "GTA 6 base jump"],
    image: PARACHUTE,
    imageAlt: "A parachute jump, official Rockstar still",
    kind: "activity",
    answer: [
      "Pick up a parachute at an Ammu-Nation, from the rack, often near the body armor.",
      "Base-jump rooftops and the peak in Mount Kalaga also have a pack you can take.",
      "In freefall, press Cross or A to open it. After you land, get another pack at a gun store or rooftop before you jump again.",
    ],
    facts: [
      { label: "Buy", value: "Ammu-Nation rack" },
      { label: "Also", value: "Base-jump rooftops, Mount Kalaga" },
      { label: "Open", value: "Cross / A in freefall" },
    ],
    faqs: [
      { question: "Where do you get a parachute in GTA 6?", answer: "At Ammu-Nation stores, or from a supply box on a base-jump rooftop. There is also one on the peak in Mount Kalaga National Park." },
      { question: "How do you use a parachute in GTA 6?", answer: "Jump from a plane or a high roof, then press Cross on PS5 or A on Xbox in freefall to open it. Steer with the left stick." },
    ],
    related: [L.gunStores, L.plane, L.helicopter, L.armor, L.sniperRifle],
  },
  {
    slug: "use-phone",
    title: "GTA 6 How to Use and Open the Phone",
    heading: "How to use the phone",
    description:
      "How to use the phone in GTA 6: press Up on the D-pad to open it, pick an app, and press Circle or B to put it away. Hold Up for WAiNK. Unofficial.",
    keywords: ["GTA 6 how to use phone", "GTA 6 how to open phone", "GTA 6 phone", "GTA 6 phone apps", "GTA 6 cellphone"],
    image: SNAPMATIC,
    imageAlt: "The Snapmatic app on the in-game phone",
    kind: "phone",
    answer: [
      "Press Up on the D-pad to open the phone, even in a vehicle. The world does not pause.",
      "Move to an app and press X or A to open it. Press Circle or B to put the phone away.",
      "Hold Up to jump into the WAiNK scanner. More apps, like BuckMe and RydeMe, unlock as you play.",
    ],
    facts: [
      { label: "Open", value: "D-pad Up" },
      { label: "WAiNK", value: "Hold D-pad Up" },
      { label: "Close", value: "Circle / B" },
    ],
    faqs: [
      { question: "How do you open the phone in GTA 6?", answer: "Press Up on the D-pad. Hold Up to open the WAiNK scanner. Press Circle on PS5 or B on Xbox to put it away." },
      { question: "Does opening the phone pause GTA 6?", answer: "No. The game keeps running, so don't open it in the middle of a fight." },
    ],
    related: [L.gta6Apps, L.waink, L.bank, L.fastTravel],
  },
  {
    slug: "turn-signals",
    title: "GTA 6 How to Use Turn Signals and Blinkers",
    heading: "Turn signals",
    description:
      "How to use turn signals in GTA 6: tap Left or Right on the D-pad while driving. A short tap is enough; holding Left opens the vehicle menu. Unofficial.",
    keywords: ["GTA 6 how to use turn signals", "GTA 6 blinkers", "GTA 6 indicators", "GTA 6 turn signals", "GTA 6 car blinkers"],
    kind: "vehicle",
    answer: [
      "While driving, tap Left on the D-pad for the left signal and Right for the right signal.",
      "Keep the tap short. Holding Left opens the radio and vehicle menu instead.",
      "The signal turns off after you turn that way, or tap the same side again to cancel it.",
    ],
    facts: [
      { label: "Left signal", value: "Tap D-pad Left" },
      { label: "Right signal", value: "Tap D-pad Right" },
      { label: "Hold Left", value: "Opens the vehicle menu" },
    ],
    faqs: [
      { question: "How do you use turn signals in GTA 6?", answer: "Tap Left or Right on the D-pad while driving. Don't hold the button, or you will open the vehicle menu." },
      { question: "How do you turn off blinkers in GTA 6?", answer: "They switch off after you turn that way. You can also tap the same D-pad direction again to cancel them." },
    ],
    related: [L.radio, L.controls, L.register, L.repairCar],
  },
  {
    slug: "ultimate-edition",
    title: "GTA 6 Where to Get Ultimate Edition Items and Guns",
    heading: "Ultimate Edition bonuses",
    description:
      "Where to get GTA 6 Ultimate Edition items: the Dinka Enduro and Crest Kayak are at Jason's house in Chapter 1. Personalized pistols and Chapter 2 revolvers are in the Ammu-Nation locker. Unofficial.",
    keywords: ["GTA 6 where to get ultimate edition items", "GTA 6 how to get ultimate edition guns", "GTA 6 ultimate edition bonuses", "GTA 6 ultimate edition weapons", "GTA 6 ultimate edition vehicles"],
    image: UE_SAFEHOUSE,
    imageAlt: "Jason's Ultimate Edition safehouse vehicles, official Rockstar still",
    kind: "vehicle",
    answer: [
      "If you have the Ultimate Edition, a Dinka Enduro motorcycle and a Crest Kayak are at Jason's house from Chapter 1.",
      "Personalized pistols are in the weapon locker at any Ammu-Nation: Jason's Girardi ES9 from Chapter 1, Lucia's Klose K17 from Chapter 2.",
      "Hawk & Little Morgan revolvers for both characters are in that same locker from Chapter 2. Other bonuses unlock later in the story.",
    ],
    facts: [
      { label: "Chapter 1", value: "Enduro, kayak, Jason's pistol" },
      { label: "Chapter 2", value: "Morgan revolvers, Lucia's pistol" },
      { label: "Where", value: "Jason's house and Ammu-Nation lockers" },
    ],
    faqs: [
      { question: "Where are the Ultimate Edition guns in GTA 6?", answer: "In the weapon locker at any Ammu-Nation. Jason's personalized pistol is there in Chapter 1. Lucia's pistol and the Morgan revolvers unlock in Chapter 2." },
      { question: "Where are the Ultimate Edition vehicles at the start of GTA 6?", answer: "The Dinka Enduro and Crest Kayak are at Jason's house in Key Lento from Chapter 1. More vehicles unlock later in the story." },
    ],
    related: [L.editions, L.jasonsPlace, L.gunStores, L.launchPage, L.wymanCars],
  },
  {
    slug: "haircut",
    title: "GTA 6 How to Get a Haircut and Change Appearance",
    heading: "Haircut and appearance",
    description:
      "How to get a haircut in GTA 6: visit a hair and beauty salon on the map. You can change hair, Jason's facial hair and Lucia's makeup. Unofficial.",
    keywords: ["GTA 6 how to get a haircut", "GTA 6 how to change appearance", "GTA 6 barber", "GTA 6 hair salon", "GTA 6 facial hair", "GTA 6 tattoos", "GTA 6 unlock hairstyles", "GTA 6 magazine styles"],
    image: SARAS_SALON,
    imageAlt: "Jason with a new mullet at Sara's Unisex Salon (official Rockstar image)",
    kind: "clothing",
    answer: [
      "Open the map, go to the Style legend and pick Hair and Beauty. Salons use an orange scissors icon. There are 18, including 4 barber shops.",
      "Any of those shops can change your hairstyle. Jason can change facial hair, and Lucia can change makeup.",
      "A new haircut can help clear a police description, but a hat, glasses or a mask is faster mid-chase. Tattoo shops are listed under Style too.",
      "You can also unlock extra hairstyles and, for Lucia, makeup by scanning special magazines with WAiNK; those looks then appear at salons. See the discovered styles guide.",
    ],
    facts: [
      { label: "Salons", value: "18, including 4 barbers" },
      { label: "Map", value: "Style > Hair and Beauty" },
      { label: "Also", value: "Tattoos under Style" },
    ],
    faqs: [
      { question: "Where do you get a haircut in GTA 6?", answer: "At any of the 18 hair and beauty salons, marked with a scissors icon. Open the map, go to Style, and pick Hair and Beauty." },
      { question: "Does a haircut help you lose the cops in GTA 6?", answer: "Yes, a new hairstyle can clear a physical description, but changing a hat, glasses or outfit is faster if you are still in a chase." },
      { question: "How do you unlock more hairstyles in GTA 6?", answer: "Scan style magazines with WAiNK. The new looks then appear at hair and beauty salons. These magazines are separate from the ones you pick up and read." },
    ],
    related: [L.hairSalons, L.clothes, L.mask, L.loseWanted, L.discoveredStyles, L.wainkScans, L.tattoos],
  },
  {
    slug: "skip-time",
    title: "GTA 6 How to Skip Time and Sleep",
    heading: "How to skip time",
    description:
      "How to skip time in GTA 6: sleep in the bed at your safehouse and pick the time of day you want. You can only do this at an unlocked safehouse. Unofficial.",
    keywords: ["GTA 6 how to skip time", "GTA 6 how to sleep", "GTA 6 change time of day", "GTA 6 rest", "GTA 6 wait"],
    image: WATCHING_TV,
    imageAlt: "Watching TV, official Rockstar still",
    kind: "activity",
    answer: [
      "Go to the bed in your current safehouse, interact with it, then choose to sleep.",
      "Pick the time of day you want the clock to jump to.",
      "You can only do this at an unlocked safehouse, not in a random bed out in the world.",
    ],
    facts: [
      { label: "Where", value: "Safehouse bed" },
      { label: "Does", value: "Jumps to the time of day you pick" },
      { label: "Not at", value: "Random beds in the world" },
    ],
    faqs: [
      { question: "How do you skip time in GTA 6?", answer: "Sleep in the bed at your safehouse and pick the time of day you want." },
      { question: "Can you sleep anywhere in GTA 6?", answer: "No. You can only sleep at an unlocked safehouse." },
    ],
    related: [L.jasonsPlace, L.buyHouse, L.save, L.fastTravel],
  },
  {
    slug: "swimming",
    title: "GTA 6 How to Swim and Dive Underwater",
    heading: "Swimming and diving",
    description:
      "How to swim in GTA 6: enter the water, click L3 to swim faster, hold R1 or RB to dive, and press Cross or A to surface. Unofficial.",
    keywords: ["GTA 6 swimming", "GTA 6 how to swim", "GTA 6 how to dive", "GTA 6 underwater", "GTA 6 dive controls"],
    image: TREASURE,
    imageAlt: "Jason diving for treasure at a shipwreck",
    kind: "activity",
    answer: [
      "Walk or jump into deep water to start swimming. Move with the left stick.",
      "Click L3 to swim faster. Hold R1 on PS5 or RB on Xbox to dive.",
      "Press Cross or A to surface. For longer dives, put on scuba gear first.",
    ],
    facts: [
      { label: "Faster", value: "Click L3" },
      { label: "Dive", value: "Hold R1 / RB" },
      { label: "Surface", value: "Cross / A" },
    ],
    faqs: [
      { question: "How do you swim in GTA 6?", answer: "Enter deep water and move with the left stick. Click L3 to swim faster." },
      { question: "How do you dive underwater in GTA 6?", answer: "Hold R1 on PS5 or RB on Xbox to dive, and press Cross or A to surface." },
    ],
    related: [L.scuba, L.treasureDiving, L.fishing, L.boat, L.kraken, L.jetSkiDog, L.ghostShip],
  },
  {
    slug: "file-size",
    title: "GTA 6 File Size: How Many GB Do You Need?",
    heading: "How many GB is GTA 6?",
    description:
      "How many GB is GTA 6? Rockstar says the game needs up to 212 GB of storage, depending on the device. PlayStation uses the same 212 GB figure for PS5. Unofficial.",
    keywords: ["GTA 6 how many GB", "GTA 6 file size", "GTA 6 how much space", "GTA 6 storage", "GTA 6 download size"],
    kind: "activity",
    answer: [
      "Rockstar says the game needs up to 212 GB of storage, depending on the device. That figure is from the pre-load notice.",
      "PlayStation also tells PS5 players to clear at least 212 GB.",
      "Leave a little extra room for updates after that.",
    ],
    facts: [
      { label: "Storage", value: "Up to 212 GB" },
      { label: "Applies to", value: "PS5 and Xbox Series X|S" },
      { label: "Updates", value: "Leave extra room" },
    ],
    faqs: [
      { question: "How many GB is GTA 6?", answer: "Rockstar says the game needs up to 212 GB of storage, depending on the device. PlayStation uses the same 212 GB figure on PS5." },
      { question: "Does GTA 6 fit on a standard PS5?", answer: "Yes, if you have at least 212 GB of storage clear. The 825 GB PS5 model has about 667 GB usable after system software." },
    ],
    related: [L.launchPage, L.platforms, L.physicalCopy, L.performance],
  },
  {
    slug: "platforms",
    title: "GTA 6 Platforms: PC, PS4, Xbox One and Switch",
    heading: "What can you play GTA 6 on?",
    description:
      "Can you play GTA 6 on PC, PS4 or Xbox One? It is on PS5 and Xbox Series X|S. Not on PS4. Xbox One can stream it with Xbox Cloud Gaming. No PC date yet. Unofficial.",
    keywords: ["GTA 6 can I play on PC", "GTA 6 can I play on PS4", "GTA 6 can I play on xbox one", "GTA 6 what consoles", "GTA 6 release date PC", "GTA 6 Switch 2"],
    image: VICE_DAY,
    imageAlt: "Vice City in daylight, official Rockstar still",
    kind: "activity",
    answer: [
      "GTA 6 is out on PlayStation 5 and Xbox Series X|S.",
      "It is not on PS4. Xbox One can stream it through Xbox Cloud Gaming; it does not run natively on that console.",
      "A PC release date has not been announced, and there is no Switch or Switch 2 version.",
    ],
    facts: [
      { label: "At launch", value: "PS5 and Xbox Series X|S" },
      { label: "PS4", value: "No" },
      { label: "PC", value: "No date announced" },
    ],
    faqs: [
      { question: "Can you play GTA 6 on PC?", answer: "Not yet. Rockstar has not announced a PC release date." },
      { question: "Can you play GTA 6 on PS4 or Xbox One?", answer: "It is not on PS4. Xbox One can stream it with Xbox Cloud Gaming, but there is no native Xbox One version." },
    ],
    related: [L.launchPage, L.ps5Pro, L.physicalCopy, L.online],
  },
  {
    slug: "physical-copy",
    title: "Does GTA 6 Have a Disc? Physical Copy Explained",
    heading: "Is there a disc?",
    description:
      "Does GTA 6 have a disc? No. The boxed copy is a download code, not a disc. Activate the code on PS5 or Xbox Series X|S to install the game. Unofficial.",
    keywords: ["GTA 6 is there a disc", "GTA 6 physical copy", "GTA 6 boxed copy", "GTA 6 is there a physical copy", "GTA 6 download code"],
    kind: "activity",
    answer: [
      "The boxed copy has a download code, not a disc.",
      "Activate the code on a PlayStation 5 or Xbox Series X|S to install the game.",
      "Once the code is active, the game installs the same way as a digital purchase.",
    ],
    facts: [
      { label: "In the box", value: "Download code, no disc" },
      { label: "Works on", value: "PS5 and Xbox Series X|S" },
      { label: "Install", value: "After the code is activated" },
    ],
    faqs: [
      { question: "Does GTA 6 have a disc?", answer: "No. Rockstar says the boxed copy contains a download code and does not include a disc." },
      { question: "Can you install a physical copy of GTA 6?", answer: "Yes, after you activate the download code on your console." },
    ],
    related: [L.launchPage, L.fileSize, L.platforms, L.editions],
  },
  {
    slug: "performance-mode",
    title: "GTA 6 Performance Mode and 30 FPS, Explained",
    heading: "Is there a performance mode?",
    description:
      "Does GTA 6 have a performance mode? No. The game targets 30 frames per second on PS5 and Xbox Series X|S, including PS5 Pro. There is no 60 fps option. Unofficial.",
    keywords: ["GTA 6 best settings", "GTA 6 best settings PS5", "GTA 6 performance mode", "GTA 6 30 fps", "GTA 6 locked on 30 fps", "GTA 6 60 fps"],
    image: VICE_NIGHT,
    imageAlt: "Vice City at night, official Rockstar still",
    kind: "activity",
    answer: [
      "GTA 6 targets 30 frames per second on PlayStation 5 and Xbox Series X|S.",
      "There is no 60 fps performance mode, and Rockstar has said one is not planned, even on PS5 Pro.",
      "The Pro improves how the game looks with PSSR and ray-traced shadows, not the frame rate.",
    ],
    facts: [
      { label: "Frame rate", value: "30 fps target" },
      { label: "Performance mode", value: "None" },
      { label: "PS5 Pro", value: "Still 30 fps; sharper picture" },
    ],
    faqs: [
      { question: "Does GTA 6 have a performance mode?", answer: "No. The game targets 30 frames per second on PS5 and Xbox Series X|S, and there is no 60 fps option." },
      { question: "Is GTA 6 60 fps on PS5 Pro?", answer: "No. The Pro still targets 30 fps. It adds PSSR and ray-traced shadows for a sharper picture." },
    ],
    related: [L.ps5Pro, L.launchPage, L.platforms, L.fileSize],
  },
  {
    slug: "ps5-pro",
    title: "Do You Need a PS5 Pro to Play GTA 6?",
    heading: "Do you need a PS5 Pro?",
    description:
      "Do you need a PS5 Pro for GTA 6? No. A standard PS5 plays the game. The Pro adds PSSR and ray-traced shadows, and still targets 30 fps. Unofficial.",
    keywords: ["GTA 6 do you need PS5 Pro", "GTA 6 PS5 Pro", "GTA 6 standard PS5", "GTA 6 PS5 Pro features", "will GTA 6 play on PS5"],
    image: VICE_DETAIL,
    imageAlt: "A close Vice City street scene, official Rockstar still",
    kind: "activity",
    answer: [
      "You don't need a PS5 Pro. A standard PlayStation 5 plays GTA 6.",
      "The Pro adds PlayStation Spectral Super Resolution (PSSR) and ray-traced shadows.",
      "Those extras improve the picture. The frame rate still targets 30 fps.",
    ],
    facts: [
      { label: "Required?", value: "No, standard PS5 is enough" },
      { label: "Pro adds", value: "PSSR and ray-traced shadows" },
      { label: "Frame rate", value: "30 fps on both" },
    ],
    faqs: [
      { question: "Do you need a PS5 Pro to play GTA 6?", answer: "No. A standard PS5 plays the game. The Pro is optional." },
      { question: "What does PS5 Pro add in GTA 6?", answer: "PSSR for a sharper picture and ray-traced shadows. It still targets 30 frames per second." },
    ],
    related: [L.performance, L.platforms, L.launchPage, L.fileSize],
  },
  {
    slug: "how-many-chapters",
    title: "GTA 6 How Many Chapters and How Long to Beat",
    heading: "How many chapters?",
    description:
      "How many chapters are in GTA 6? Five, with about 91 to 93 story missions. The story takes roughly 50 to 80 hours. Unofficial.",
    keywords: ["GTA 6 how many chapters", "GTA 6 how many missions", "GTA 6 how long to complete", "GTA 6 how long to beat", "GTA 6 hours to complete story"],
    image: JASON_AND_LUCIA,
    imageAlt: "Jason and Lucia, official Rockstar artwork",
    kind: "mission",
    answer: [
      "The story has a short prologue and five chapters.",
      "Guides count about 91 to 93 story missions in all.",
      "A story playthrough takes roughly 50 to 80 hours, depending on how much else you do.",
    ],
    facts: [
      { label: "Chapters", value: "5" },
      { label: "Story missions", value: "About 91 to 93" },
      { label: "Story time", value: "About 50 to 80 hours" },
    ],
    faqs: [
      { question: "How many chapters are in GTA 6?", answer: "Five, plus a short prologue." },
      { question: "How long does it take to beat GTA 6?", answer: "The story takes roughly 50 to 80 hours, with about 91 to 93 story missions." },
    ],
    related: [L.howLong, L.missions, L.save, L.newGame],
  },
  {
    slug: "jewelry-robbery",
    title: "GTA 6 How to Rob a Jewelry Store",
    heading: "Rob a jewelry store",
    description:
      "How to rob a jewelry store in GTA 6: these jobs open in early Chapter 3. Sell the loot to Yasmani for $10,000 to $25,000, and crack the back-room safe if you can. Unofficial.",
    keywords: ["GTA 6 jewelry store", "GTA 6 jewelry robbery", "GTA 6 rob jewelry store", "GTA 6 Yasmani", "GTA 6 jewelry store locations"],
    image: JEWELRY,
    imageAlt: "A jewelry store robbery, official Rockstar still",
    kind: "money",
    answer: [
      "Jewelry store jobs open in early Chapter 3. Wear a mask, go in and grab the goods.",
      "Crack the back-room safe if you can, then get out and lose the cops.",
      "Sell the loot to Yasmani for $10,000 to $25,000 a store. Capri, Ocean Beach and downtown Vice City pay well.",
    ],
    facts: [
      { label: "Unlocks", value: "Early Chapter 3" },
      { label: "Pays", value: "$10,000 to $25,000" },
      { label: "Buyer", value: "Yasmani" },
    ],
    faqs: [
      { question: "When can you rob jewelry stores in GTA 6?", answer: "From early Chapter 3. Sell the loot to Yasmani." },
      { question: "How much do jewelry store robberies pay in GTA 6?", answer: "About $10,000 to $25,000 per store, more if you open the back-room safe." },
    ],
    related: [L.smashGrabs, L.jewelry, L.robStore, L.mask, L.loseWanted],
  },
  {
    slug: "cheats-locked",
    title: "GTA 6 Cheats Locked? How to Enter Cheat Codes",
    heading: "Why are cheats locked?",
    description:
      "Why are GTA 6 cheats locked? They unlock after you finish the story. Enter a code on the phone by holding L1 and R1, then the inputs. Saving and trophies turn off for that session. Unofficial.",
    keywords: ["GTA 6 cheats locked", "GTA 6 how to use cheat codes", "GTA 6 cheats", "GTA 6 cheats PS5", "GTA 6 cheat codes", "GTA 6 cheats xbox"],
    kind: "cheat",
    answer: [
      "Cheats unlock after you finish the story. Until then the Cheats menu does not appear, and codes do nothing.",
      "To enter a code, open the phone, hold L1 and R1 (or LB and RB), then put in the inputs.",
      "Using a cheat turns off trophies, achievements and saving for the rest of that session.",
    ],
    facts: [
      { label: "Unlocks", value: "After you finish the story" },
      { label: "Enter", value: "Phone, hold L1/LB + R1/RB" },
      { label: "Catch", value: "No trophies or saving that session" },
    ],
    faqs: [
      { question: "Why are cheats locked in GTA 6?", answer: "They stay locked until you finish the story. Before that, the Cheats menu does not appear and codes do nothing." },
      { question: "How do you enter cheat codes in GTA 6?", answer: "Open the phone, hold L1 and R1 on PS5 or LB and RB on Xbox, then enter the code. Trophies and saving turn off for that session." },
    ],
    related: [L.cheats, L.save, L.moneyGlitch, L.newGame],
  },
  {
    slug: "gang-hideouts",
    title: "GTA 6 How to Raid Gang Hideouts for Money",
    heading: "Raid gang hideouts",
    description:
      "How to raid gang hideouts in GTA 6: yellow map icons mark 39 operations, open from Chapter 1. Clear the place, take the cash and goods, and sell the goods to a dealer. Unofficial.",
    keywords: ["GTA 6 gang hideouts", "GTA 6 gang operations", "GTA 6 yellow icons", "GTA 6 raid hideout", "GTA 6 early money"],
    kind: "money",
    answer: [
      "Yellow icons on the map mark 39 gang hideouts. They are open from Chapter 1.",
      "Clear the place, then grab the cash and any goods you can carry.",
      "Sell those goods to a dealer. Some hideouts also have guns or a vehicle you can take.",
    ],
    facts: [
      { label: "Unlocks", value: "Chapter 1" },
      { label: "How many", value: "39 hideouts" },
      { label: "Map", value: "Yellow icons" },
    ],
    faqs: [
      { question: "How do you raid gang hideouts in GTA 6?", answer: "Find a yellow icon on the map, clear the hideout, take the cash and goods, and sell the goods to a dealer." },
      { question: "When can you raid gang operations in GTA 6?", answer: "From Chapter 1. There are 39 of them on the map." },
    ],
    related: [L.gangOps, L.money, L.loseWanted, L.robStore, L.safeCodes],
  },
  {
    slug: "controls",
    title: "GTA 6 Controls: Sprint, Phone and Classic Layout",
    heading: "PS5 and Xbox controls",
    description:
      "GTA 6 controls on PS5 and Xbox: default sprint is L3, jump is Cross or A, and the phone is Up on the D-pad. Switch to Classic in settings if you want the old layout. Unofficial.",
    keywords: ["GTA 6 controls", "GTA 6 controls PS5", "GTA 6 controller settings", "GTA 6 how to sprint", "GTA 6 classic controls"],
    kind: "activity",
    answer: [
      "On the default layout, click L3 to run and sprint. Cross on PS5 or A on Xbox is jump and climb, not sprint.",
      "Press Up on the D-pad to open the phone. A Classic control scheme in Settings puts sprint back on Cross or A if you want the older feel.",
      "In a car, tap Left or Right on the D-pad for turn signals, and hold Left for the radio and vehicle menu.",
    ],
    facts: [
      { label: "Sprint (default)", value: "L3" },
      { label: "Jump / climb", value: "Cross / A" },
      { label: "Phone", value: "D-pad Up" },
    ],
    faqs: [
      { question: "How do you sprint in GTA 6?", answer: "On the default layout, click L3 (the left stick). Cross or A is jump and climb. Switch to Classic in Settings if you want sprint on that button instead." },
      { question: "Can you change GTA 6 to the old controls?", answer: "Yes. Open Settings, go to Control Scheme and pick Classic." },
    ],
    related: [L.usePhone, L.turnSignals, L.cover, L.firstPerson],
  },
  {
    slug: "street-races",
    title: "GTA 6 Street Races: How to Unlock and Win",
    heading: "Street races",
    description:
      "How to unlock street races in GTA 6: there are 40 unique races in several groups. Vice City street races open in Chapter 3 after Dealer's Choice. Unofficial.",
    keywords: ["GTA 6 street races", "GTA 6 how to unlock street races", "GTA 6 racing", "GTA 6 Hit n Run", "GTA 6 how to race"],
    image: TRACK_RACING,
    imageAlt: "Track racing, official Rockstar still",
    kind: "activity",
    answer: [
      "There are 40 unique races in several groups around Leonida. Find them under Activities, then Racing, on the map.",
      "The Vice City street-race series unlocks in Chapter 3 after the mission Dealer's Choice, when you get a text about the races.",
      "Mud-club races open in Chapter 2 from the Thrillbillies mission. Other tracks can be found as you explore. You pay an entry or rental fee, and winning pays prize money.",
    ],
    facts: [
      { label: "Unique races", value: "40, in several groups" },
      { label: "Vice City series", value: "Chapter 3, after Dealer's Choice" },
      { label: "Mud-club races", value: "Chapter 2, Thrillbillies" },
    ],
    faqs: [
      { question: "How do you unlock street races in GTA 6?", answer: "The Vice City street-race series unlocks in Chapter 3 after Dealer's Choice. Mud-club races open in Chapter 2 from Thrillbillies. Other tracks can be found around Leonida." },
      { question: "How many races are in GTA 6?", answer: "There are 40 unique races in several groups. You pay an entry or rental fee, and winning pays prize money." },
    ],
    related: [L.uniqueRaces, L.racesMoney, L.vehiclesHub, L.register, L.money],
  },
  {
    slug: "headlights",
    title: "GTA 6 How to Turn On Headlights",
    heading: "How to use headlights",
    description:
      "How to turn on headlights in GTA 6: tap Circle on PS5 or B on Xbox while driving. Hold the button to duck instead. Unofficial.",
    keywords: ["GTA 6 headlights", "GTA 6 how to turn on headlights", "GTA 6 lights", "GTA 6 high beams", "GTA 6 car lights"],
    kind: "vehicle",
    answer: [
      "While driving, tap Circle on PS5 or B on Xbox to toggle the headlights.",
      "Don't hold the button. A hold makes you duck in the car instead.",
      "Turn signals are a short tap of Left or Right on the D-pad.",
    ],
    facts: [
      { label: "Toggle lights", value: "Tap Circle / B" },
      { label: "Hold Circle / B", value: "Duck" },
      { label: "Turn signals", value: "Tap D-pad Left or Right" },
    ],
    faqs: [
      { question: "How do you turn on headlights in GTA 6?", answer: "Tap Circle on PS5 or B on Xbox while driving. Holding the button makes you duck instead." },
      { question: "How do you duck in a car in GTA 6?", answer: "Hold Circle on PS5 or B on Xbox." },
    ],
    related: [L.turnSignals, L.controls, L.radio, L.autoDrive],
  },
  {
    slug: "auto-drive",
    title: "GTA 6 How to Auto-Drive and Use the Cinematic Camera",
    heading: "Auto-drive",
    description:
      "How to auto-drive in GTA 6: set a waypoint, hold Down on the D-pad and press Options or Menu for cinematic mode, then hold Circle or B. Unofficial.",
    keywords: ["GTA 6 auto drive", "GTA 6 cinematic camera", "GTA 6 cinematic mode", "GTA 6 how to auto drive", "GTA 6 self driving"],
    kind: "vehicle",
    answer: [
      "Set a waypoint on the map first, then get in a vehicle and start moving.",
      "Hold Down on the D-pad and press Options on PS5 or Menu on Xbox to enter cinematic mode.",
      "When the prompt appears, hold Circle or B to turn on auto-drive. Use L2 and R2, or LT and RT, to change speed. Hold Down on the D-pad to take back control.",
    ],
    facts: [
      { label: "Need", value: "A map waypoint" },
      { label: "Cinematic", value: "Hold D-pad Down + Options / Menu" },
      { label: "Auto-drive", value: "Hold Circle / B" },
    ],
    faqs: [
      { question: "How do you auto-drive in GTA 6?", answer: "Set a waypoint, hold Down on the D-pad and press Options or Menu for cinematic mode, then hold Circle or B when the prompt appears." },
      { question: "How do you turn on the cinematic camera in GTA 6?", answer: "In a moving vehicle, hold Down on the D-pad and press Options on PS5 or Menu on Xbox. Hold Down again to exit." },
    ],
    related: [L.fastTravel, L.minimap, L.mapFog, L.controls],
  },
  {
    slug: "stunt-jumps",
    title: "GTA 6 Stunt Jumps: How Many and How to Track Them",
    heading: "Stunt jumps",
    description:
      "How many stunt jumps are in GTA 6? 130 jumps, plus under-the-bridge, knife-flight and base-jump stunts, for 397 in all. 250 for the trophy, 300 for 100%. Unofficial.",
    keywords: ["GTA 6 stunt jumps", "GTA 6 how many stunt jumps", "GTA 6 under the bridge", "GTA 6 knife flights", "GTA 6 base jumps", "GTA 6 cunning stunts"],
    kind: "activity",
    answer: [
      "There are 130 stunt jumps, 202 under-the-bridge stunts, 40 knife flights and 25 base jumps, for 397 stunts in all.",
      "Do a stunt once and it counts. You need 250 for the Cunning Stunts trophy, and any 300 for 100%.",
      "Track them under Progress, Activities, Stunts. On the map, look in Exploration, then Stunt Spots.",
    ],
    facts: [
      { label: "Stunt jumps", value: "130" },
      { label: "All stunts", value: "397" },
      { label: "Trophy / 100%", value: "250 / any 300" },
    ],
    faqs: [
      { question: "How many stunt jumps are in GTA 6?", answer: "130 stunt jumps, plus 202 under-the-bridge stunts, 40 knife flights and 25 base jumps, for 397 stunts in total." },
      { question: "How many stunts do you need for 100% in GTA 6?", answer: "Any 300 of the 397. The Cunning Stunts trophy needs 250." },
    ],
    related: [L.stuntsHub, L.collectiblesHub, L.parachute, L.plane, L.militaryBase, L.motorcycle],
  },
  {
    slug: "collectible-cards",
    title: "GTA 6 Collectible Cards: How Many Sets and Where to Find Them",
    heading: "Collectible cards",
    description:
      "GTA 6 collectible cards: 18 sets and 480 cards. Look on shelves and walls indoors, and in yellow phone boxes and tool boxes outside. Unofficial.",
    keywords: ["GTA 6 collectible cards", "GTA 6 card sets", "GTA 6 trading cards", "GTA 6 Vice City Flamingos cards", "GTA 6 don't touch my deck"],
    kind: "activity",
    answer: [
      "There are 18 collectible card sets and 480 cards hidden around Leonida.",
      "Look on shelves and walls indoors, and in yellow phone boxes and tool boxes outside. You can't buy them.",
      "Finish 3 sets for the Don't Touch My Deck trophy, and 15 sets for 100%. Track them under Progress, Collections.",
    ],
    facts: [
      { label: "Sets / cards", value: "18 / 480" },
      { label: "Trophy", value: "3 sets" },
      { label: "For 100%", value: "15 sets" },
    ],
    faqs: [
      { question: "How many collectible cards are in GTA 6?", answer: "18 sets and 480 cards. You need 3 sets for a trophy and 15 sets for 100%." },
      { question: "Where do you find collectible cards in GTA 6?", answer: "On shelves and walls indoors, and in yellow phone boxes and tool boxes outside. You can't buy them." },
    ],
    related: [L.cardsHub, L.collectiblesHub, L.flamingos, L.stuntJumps],
  },
  {
    slug: "flamingos",
    title: "GTA 6 Cocaine Flamingos: How Many and How to Break Them",
    heading: "Cocaine Flamingos",
    description:
      "GTA 6 Cocaine Flamingos: 125 hidden figures. Shoot a real one in the body to break it. Real ones have a black-and-white beak. Unofficial.",
    keywords: ["GTA 6 flamingos", "GTA 6 cocaine flamingos", "GTA 6 how many flamingos", "GTA 6 pink flamingos", "GTA 6 inflatable flamingo"],
    image: FLAMINGO,
    imageAlt: "A flamingo, official Rockstar still",
    kind: "activity",
    answer: [
      "There are 125 Cocaine Flamingos hidden around Leonida. You need any 100 for 100%.",
      "Real ones have a black-and-white beak. Shoot the body to break it. Yellow-and-black beaks are only decoration.",
      "Track them under Progress, Exploration. Breaking 50 unlocks the Inflatable Flamingo cheat after you finish the story.",
    ],
    facts: [
      { label: "Total", value: "125" },
      { label: "For 100%", value: "Any 100" },
      { label: "Real ones", value: "Black-and-white beak" },
    ],
    faqs: [
      { question: "How many Cocaine Flamingos are in GTA 6?", answer: "125. You need any 100 for 100%." },
      { question: "How do you break Cocaine Flamingos in GTA 6?", answer: "Shoot a real one in the body. Real figures have a black-and-white beak; yellow-and-black beaks can't be broken." },
    ],
    related: [L.flamingosHub, L.collectiblesHub, L.collectibleCards, L.cheats],
  },
  {
    slug: "shooting-ranges",
    title: "GTA 6 Shooting Ranges: Locations, Waiver Pass and Gold Medals",
    heading: "Shooting ranges",
    description:
      "GTA 6 shooting ranges: Griffin in north-west Vice City and Rodgers Ranch in north-east Port Gellhorn. Buy the $5 waiver pass, then run the courses. Unofficial.",
    keywords: ["GTA 6 shooting range", "GTA 6 shooting ranges", "GTA 6 Griffin shooting range", "GTA 6 Rodgers Ranch", "GTA 6 gold medals shooting"],
    image: SHOOTING_RANGE,
    imageAlt: "A shooting range, official Rockstar still",
    kind: "weapon",
    answer: [
      "There are two ranges: Griffin in north-west Vice City and Rodgers Ranch in north-east Port Gellhorn.",
      "Buy the $5 waiver pass from the clerk and the courses show up on your map. You can rent a gun for $10 if you need one.",
      "Griffin has 18 gold medals on timed courses. Rodgers Ranch has 24 golds on score courses. That's 42 golds in all.",
    ],
    facts: [
      { label: "Ranges", value: "Griffin and Rodgers Ranch" },
      { label: "Waiver pass", value: "$5" },
      { label: "Gold medals", value: "42 in all" },
    ],
    faqs: [
      { question: "Where are the shooting ranges in GTA 6?", answer: "Griffin Shooting Range in north-west Vice City, and Rodgers Ranch in north-east Port Gellhorn." },
      { question: "How do you unlock shooting range courses in GTA 6?", answer: "Buy the $5 waiver pass from the clerk. The courses then appear on your map." },
    ],
    related: [L.rangesHub, L.weapons, L.focus, L.trophiesGuide],
  },

  {
    slug: "skip-cutscenes",
    title: "GTA 6 How to Skip Cutscenes",
    heading: "How to skip a cutscene",
    description:
      "How to skip a cutscene in GTA 6: hold Cross on PS5 or A on Xbox during the scene. You can't skip from the pause menu or the map. Unofficial.",
    keywords: ["GTA 6 skip cutscene", "GTA 6 how to skip cutscenes", "GTA 6 skip scene", "GTA 6 skip cinematic", "GTA 6 skip intro"],
    kind: "mission",
    answer: [
      "During a cutscene, hold Cross on PS5 or A on Xbox to skip it.",
      "You can't skip from the pause menu or the map. If you need a break, pause first, then skip when you come back.",
    ],
    facts: [
      { label: "Skip", value: "Hold Cross / A during the scene" },
      { label: "Pause or map", value: "No skip button there" },
    ],
    faqs: [
      { question: "How do you skip a cutscene in GTA 6?", answer: "Hold Cross on PS5 or A on Xbox during the scene." },
      { question: "Can you skip a cutscene from the pause menu in GTA 6?", answer: "No. Skip during the scene itself. Pause if you need a break, then skip when you come back." },
    ],
    related: [L.replay, L.skipTime, L.controls, L.accessibility],
  },
  {
    slug: "wasted-busted",
    title: "GTA 6 What Happens When You Die or Get Arrested",
    heading: "Wasted and Busted",
    description:
      "What happens when you die or get arrested in GTA 6: you lose cash on you, but money in the bank stays. After Wasted you respawn nearby. After Busted you go to your last safehouse. Unofficial.",
    keywords: ["GTA 6 wasted", "GTA 6 busted", "GTA 6 what happens when you die", "GTA 6 arrested", "GTA 6 lose money death", "GTA 6 hospital"],
    kind: "activity",
    answer: [
      "After Wasted you respawn nearby, not at a hospital. After Busted you go back to your last safehouse. Your car may be sent to the impound.",
      "You lose cash on you either way. Money in the bank stays, so deposit what you can first.",
      "Guns you picked up but don't own are gone after Wasted. Owned guns can be taken from your car's trunk or from your locker at Ammu-Nation.",
    ],
    facts: [
      { label: "Cash on you", value: "Lost after Wasted or Busted" },
      { label: "Banked cash", value: "Safe" },
      { label: "Wasted / Busted", value: "Nearby / last safehouse" },
    ],
    faqs: [
      { question: "What happens when you die in GTA 6?", answer: "You respawn nearby, not at a hospital. You lose cash on you, but money in the bank stays. Guns you don't own are gone; owned guns can be taken from your trunk or Ammu-Nation locker." },
      { question: "What happens when you get arrested in GTA 6?", answer: "You go back to your last safehouse and lose cash on you. Money in the bank stays. Your car may be sent to the impound." },
    ],
    related: [L.wanted, L.bank, L.loseWanted, L.impound],
  },
  {
    slug: "photo-mode",
    title: "GTA 6 Photo Mode and How to Take Pictures",
    heading: "Photo mode",
    description:
      "How to use photo mode in GTA 6: pause and open Photo Studio for the full tool. The Camera app on your phone is the quick way to take a picture. Unofficial.",
    keywords: ["GTA 6 photo mode", "GTA 6 photo studio", "GTA 6 how to take pictures", "GTA 6 camera", "GTA 6 selfie", "GTA 6 Snapmatic"],
    image: SNAPMATIC,
    imageAlt: "The Snapmatic app on the in-game phone",
    kind: "phone",
    answer: [
      "Pause the game and open Photo Studio for the full photo-mode tool.",
      "For a quick shot, open the Camera app on your in-game phone.",
      "Pictures you take go in your Gallery on the phone.",
    ],
    facts: [
      { label: "Full tool", value: "Pause, then Photo Studio" },
      { label: "Quick shot", value: "Camera app on the phone" },
      { label: "Saved in", value: "Gallery" },
    ],
    faqs: [
      { question: "How do you use photo mode in GTA 6?", answer: "Pause the game and open Photo Studio. For a quick shot, use the Camera app on your phone." },
      { question: "Where do pictures go in GTA 6?", answer: "Pictures you take are saved in the Gallery on your in-game phone." },
    ],
    related: [L.usePhone, L.wainkScans, L.gta6Apps],
  },
  {
    slug: "tattoos",
    title: "GTA 6 How to Get a Tattoo",
    heading: "How to get a tattoo",
    description:
      "How to get a tattoo in GTA 6: shops open after the Prologue. Find them on the map under Style, then Tattoos. Inked Mermaid is just east of Jason's house in Key Lento. Unofficial.",
    keywords: ["GTA 6 tattoos", "GTA 6 how to get a tattoo", "GTA 6 tattoo shop", "GTA 6 Inked Mermaid"],
    image: "/images/official/editions/ultimate_edition_electric_fang_02.webp",
    imageAlt: "A tattoo in progress at Electric Fang, official Rockstar still",
    kind: "clothing",
    answer: [
      "Tattoo shops open after the Prologue. On the map, look under Style, then Tattoos. The icon is a heart with a bar through it.",
      "Inked Mermaid is just east of Jason's house in Key Lento, on the same street as his gym. Walk in and talk to the staff.",
      "Some designs and shops need a bank account before you can use them.",
    ],
    facts: [
      { label: "Opens", value: "After the Prologue" },
      { label: "Map", value: "Style, then Tattoos" },
      { label: "Near Jason", value: "Inked Mermaid, east of his house" },
    ],
    faqs: [
      { question: "How do you get a tattoo in GTA 6?", answer: "Find a shop on the map under Style, then Tattoos, walk in and talk to the staff. Shops open after the Prologue. Some designs need a bank account." },
      { question: "Where is the first tattoo shop in GTA 6?", answer: "Inked Mermaid is just east of Jason's house in Key Lento, on the same street as his gym." },
    ],
    related: [L.clothes, L.haircut, L.bank, L.clothing, L.hellspawn],
  },
  {
    slug: "basketball",
    title: "GTA 6 How to Play Basketball",
    heading: "Basketball",
    description:
      "How to play basketball in GTA 6: find a hoop and a ball around Vice City and the rest of Leonida. Games can also train Jason and Lucia's Focus. Unofficial.",
    keywords: ["GTA 6 basketball", "GTA 6 how to play basketball", "GTA 6 hoops", "GTA 6 basketball courts"],
    image: BASKETBALL,
    imageAlt: "An outdoor basketball court in Vice City, official Rockstar still",
    kind: "activity",
    answer: [
      "Basketball hoops are around Vice City and the rest of Leonida. Walk up to a hoop with a ball to start.",
      "Playing can also train Jason and Lucia's Focus.",
    ],
    facts: [
      { label: "Where", value: "Hoops around Leonida" },
      { label: "Also trains", value: "Focus" },
    ],
    faqs: [
      { question: "Can you play basketball in GTA 6?", answer: "Yes. Find a hoop and a ball around Vice City and the rest of Leonida." },
      { question: "Does basketball train Focus in GTA 6?", answer: "Yes. Games can train Jason and Lucia's Focus, the same way some other activities do." },
    ],
    related: [L.basketballHub, L.focus, L.activities, L.miniGolf],
  },
  {
    slug: "unwanted-attention",
    title: "GTA 6 Unwanted Attention: Where to Find the Phoenix",
    heading: "Unwanted Attention",
    description:
      "GTA 6 Unwanted Attention: a Chapter 1 mission with Cal. The red Phoenix is often on a tow truck at the Hamlet impound. Repair and respray it, then take it to Brian. Unofficial.",
    keywords: ["GTA 6 Unwanted Attention", "GTA 6 Phoenix mission", "GTA 6 Hamlet impound", "GTA 6 steal the Phoenix", "GTA 6 Cal mission"],
    kind: "mission",
    answer: [
      "Unwanted Attention is a Chapter 1 mission with Cal. After you talk to him, go to the impound in Hamlet.",
      "The red Phoenix is often already loaded on a tow truck. Steal it, leave the search area, then repair and respray the car.",
      "Take the finished car to Brian. Change your look afterward so you are harder to recognize.",
    ],
    facts: [
      { label: "Chapter", value: "1, with Cal" },
      { label: "Car", value: "Red Phoenix, often on a tow truck" },
      { label: "Where", value: "Hamlet impound" },
    ],
    faqs: [
      { question: "Where is the Phoenix in Unwanted Attention?", answer: "At the impound in Hamlet. It is often already loaded on a tow truck." },
      { question: "What do you do after you steal the Phoenix?", answer: "Leave the search area, repair and respray the car, then take it to Brian. Change your look afterward." },
    ],
    related: [L.unwantedMission, L.repairCar, L.impound, L.hamlet, L.loseWanted],
  },
  {
    slug: "just-a-scratch",
    title: "GTA 6 Just A Scratch: Take Jason's Truck to Coastal Auto Care",
    heading: "Just A Scratch",
    description:
      "GTA 6 Just A Scratch: a Chapter 1 mission. Drive Jason's Vapid Ganado to Coastal Auto Care in Key Lento, talk to Joey, and get the truck repaired and resprayed. Unofficial.",
    keywords: ["GTA 6 Just A Scratch", "GTA 6 Coastal Auto Care", "GTA 6 Jason truck", "GTA 6 Vapid Ganado", "GTA 6 Joey garage"],
    image: COASTAL,
    imageAlt: "Coastal Auto Care in Key Lento",
    kind: "mission",
    answer: [
      "Just A Scratch is a Chapter 1 mission. Drive Jason's Vapid Ganado to Coastal Auto Care in Key Lento.",
      "Talk to Joey inside. The shop repairs and resprays the truck.",
      "Coastal Auto Care stays on your map as a body shop after the mission.",
    ],
    facts: [
      { label: "Chapter", value: "1" },
      { label: "Vehicle", value: "Jason's Vapid Ganado" },
      { label: "Shop", value: "Coastal Auto Care, Key Lento" },
    ],
    faqs: [
      { question: "What do you do in Just A Scratch in GTA 6?", answer: "Drive Jason's Vapid Ganado to Coastal Auto Care in Key Lento, talk to Joey, and get the truck repaired and resprayed." },
      { question: "Where is Coastal Auto Care in GTA 6?", answer: "In Key Lento. It stays on your map as a body shop after Just A Scratch." },
    ],
    related: [L.scratchMission, L.coastalShop, L.repairCar, L.railing, L.keyLento],
  },

  {
    slug: "accessibility",
    title: "GTA 6 Accessibility Settings: Subtitles, Assist and Motion",
    heading: "Accessibility settings",
    description:
      "GTA 6 accessibility settings: change subtitles and captions under Settings, then UI. Tap Assist and Hold Assist are under Gameplay. Motion blur can be turned down to zero. Unofficial.",
    keywords: ["GTA 6 accessibility", "GTA 6 subtitles", "GTA 6 captions", "GTA 6 tap assist", "GTA 6 hold assist", "GTA 6 motion blur", "GTA 6 camera shake"],
    kind: "activity",
    answer: [
      "Open Settings, then UI, for subtitles, captions, text size, speaker names and a caption background.",
      "Under Gameplay you can turn on Tap Assist or Hold Assist if you want a lighter touch on long button holds.",
      "Under Display you can lower Motion Blur Strength, including all the way to zero. Camera shake and camera bob also have their own sliders.",
    ],
    facts: [
      { label: "Subtitles", value: "Settings, then UI" },
      { label: "Assist", value: "Gameplay, Tap or Hold Assist" },
      { label: "Motion blur", value: "Display, can go to 0" },
    ],
    faqs: [
      { question: "Where are the subtitle settings in GTA 6?", answer: "Open Settings, then UI. You can change subtitles, captions, text size, speaker names and the caption background." },
      { question: "Can you turn off motion blur in GTA 6?", answer: "Yes. Under Settings, then Display, lower Motion Blur Strength, including all the way to zero. Camera shake and bob have their own sliders too." },
    ],
    related: [L.controls, L.aimAssist, L.performance, L.firstPerson],
  },
  {
    slug: "trophies",
    title: "GTA 6 Trophies: How Many and How to Get the Platinum",
    heading: "Trophies and platinum",
    description:
      "How many trophies are in GTA 6? 55 including the platinum, and 28 of them are hidden. Hidden story trophies stay hidden, so this guide does not name them. Unofficial.",
    keywords: ["GTA 6 trophies", "GTA 6 platinum", "GTA 6 how many trophies", "GTA 6 hidden trophies", "GTA 6 achievements", "GTA 6 100 percent trophies"],
    kind: "activity",
    answer: [
      "There are 55 trophies including the platinum, and 28 of them are hidden.",
      "Hidden story trophies stay hidden here. This site does not name late-story or ending trophies.",
      "See the full list we can show on the trophies page. Collectibles, stunts and ranges also have their own trophies.",
    ],
    facts: [
      { label: "Total", value: "55, including platinum" },
      { label: "Hidden", value: "28" },
    ],
    faqs: [
      { question: "How many trophies are in GTA 6?", answer: "55 including the platinum. 28 of them are hidden." },
      { question: "Does this site list every hidden trophy in GTA 6?", answer: "No. Hidden story trophies stay hidden. Collectible, stunt and range trophies are covered on their own pages." },
    ],
    related: [L.hundred, L.trophiesHub, L.howLong, L.collectiblesHub, L.stuntJumps],
  },
  {
    slug: "mini-golf",
    title: "GTA 6 Mini-Golf: Can You Play It?",
    heading: "Mini-golf",
    description:
      "Can you play mini-golf in GTA 6? Yes. Courses are around Leonida, including an alligator-themed one. It is a side activity, not a required story mission. Unofficial.",
    keywords: ["GTA 6 mini golf", "GTA 6 minigolf", "GTA 6 golf", "GTA 6 alligator golf", "GTA 6 putt putt"],
    image: MINI_GOLF,
    imageAlt: "Cal Hampton on an alligator-themed mini-golf course, official Rockstar still",
    kind: "activity",
    answer: [
      "Yes. Mini-golf courses are around Leonida, including an alligator-themed one.",
      "It is a side activity, not a required story mission.",
    ],
    facts: [
      { label: "In the game", value: "Yes" },
      { label: "Required?", value: "No, it is a side activity" },
    ],
    faqs: [
      { question: "Can you play mini-golf in GTA 6?", answer: "Yes. Courses are around Leonida, including an alligator-themed one." },
      { question: "Is mini-golf required in GTA 6?", answer: "No. It is a side activity, not a required story mission." },
    ],
    related: [L.miniGolfHub, L.basketball, L.activities, L.fishing],
  },
  {
    slug: "waink-scans",
    title: "GTA 6 WAiNK Scans: How to Scan and How Many You Need",
    heading: "WAiNK scans",
    description:
      "How to scan with WAiNK in GTA 6: hold Up on the D-pad to open the camera, then scan the animal, plant or object. 100 scans unlock a trophy. Unofficial.",
    keywords: ["GTA 6 WAiNK", "GTA 6 how to scan", "GTA 6 WAiNK scans", "GTA 6 scan animals", "GTA 6 wildlife camera", "GTA 6 WAiNK magazine", "GTA 6 discovered styles"],
    kind: "phone",
    answer: [
      "Hold Up on the D-pad to open the WAiNK camera, then scan the animal, plant or object in front of you.",
      "You need 100 WAiNK locations for a trophy: landmarks, sculptures, curiosities and No Flusher tags. Track them under Progress > Collections > WAiNK Locations.",
      "Some WAiNK prompts are style magazines. Scanning those unlocks hairstyles and makeup under Discovered Styles; that is a separate collection from the 100 WAiNK locations.",
    ],
    facts: [
      { label: "Open camera", value: "Hold D-pad Up" },
      { label: "Trophy", value: "100 scans" },
    ],
    faqs: [
      { question: "How do you scan with WAiNK in GTA 6?", answer: "Hold Up on the D-pad to open the camera, then scan the animal, plant or object in front of you." },
      { question: "How many WAiNK scans do you need in GTA 6?", answer: "100 WAiNK locations unlock a trophy. Track them under Progress > Collections > WAiNK Locations." },
      { question: "Can WAiNK unlock hairstyles in GTA 6?", answer: "Yes. Scan style magazines with the WAiNK camera to unlock looks under Discovered Styles. That is separate from the 100 WAiNK locations trophy." },
    ],
    related: [L.wainkLocations, L.waink, L.murals1010, L.usePhone, L.collectiblesHub, L.trophiesGuide, L.wymanCars, L.finalFlush, L.discoveredStyles, L.haircut],
  },
  {
    slug: "horn",
    title: "GTA 6 How to Honk and Use Nitrous",
    heading: "Horn and nitrous",
    description:
      "How to honk in GTA 6: press L3, the left stick. The same button is nitrous if the car has it. Check Control Scheme if you remapped the controls. Unofficial.",
    keywords: ["GTA 6 horn", "GTA 6 how to honk", "GTA 6 nitrous", "GTA 6 nos", "GTA 6 how to use nitrous"],
    kind: "vehicle",
    answer: [
      "Press L3, the left stick, to honk the horn.",
      "If the car has nitrous, the same button fires it.",
      "If that does nothing, open Settings, then Control Scheme, and check what Horn / Nitrous is bound to.",
    ],
    facts: [
      { label: "Horn", value: "L3" },
      { label: "Nitrous", value: "Same button, if the car has it" },
    ],
    faqs: [
      { question: "How do you honk in GTA 6?", answer: "Press L3, the left stick. Check Control Scheme if you remapped the controls." },
      { question: "How do you use nitrous in GTA 6?", answer: "Press L3 if the car has nitrous. The horn and nitrous share the same button." },
    ],
    related: [L.controls, L.headlights, L.turnSignals, L.vehiclesHub],
  },
  {
    slug: "minimap",
    title: "GTA 6 Minimap, Waypoints and Quick Navigation",
    heading: "Minimap and waypoints",
    description:
      "How the minimap works in GTA 6: press Down on the D-pad to cycle the objective and the radar. Hold Down for Quick Navigation. Set a waypoint on the full map before you auto-drive. Unofficial.",
    keywords: ["GTA 6 minimap", "GTA 6 waypoint", "GTA 6 radar", "GTA 6 quick navigation", "GTA 6 how to set waypoint", "GTA 6 GPS"],
    kind: "location",
    answer: [
      "Press Down on the D-pad to cycle the objective and what the minimap shows. Hold Down to open Quick Navigation.",
      "Open the full map with the Touchpad on PS5 or View on Xbox to set a waypoint.",
      "Auto-drive needs a waypoint first.",
    ],
    facts: [
      { label: "Cycle minimap", value: "D-pad Down" },
      { label: "Quick Navigation", value: "Hold D-pad Down" },
      { label: "Full map", value: "Touchpad / View" },
    ],
    faqs: [
      { question: "How do you change the minimap in GTA 6?", answer: "Press Down on the D-pad to cycle the objective and the radar. Hold Down for Quick Navigation." },
      { question: "How do you set a waypoint in GTA 6?", answer: "Open the full map with the Touchpad on PS5 or View on Xbox, then set a waypoint. Auto-drive needs one first." },
    ],
    related: [L.mapFog, L.autoDrive, L.fastTravel, L.controls],
  },
  {
    slug: "aim-assist",
    title: "GTA 6 Aim Assist and Targeting Settings",
    heading: "Aim assist",
    description:
      "How to change aim assist in GTA 6: open Settings, then Gameplay. Targeting can be Lock-On, Partial or no lock-on. Partial is the default. Unofficial.",
    keywords: ["GTA 6 aim assist", "GTA 6 targeting", "GTA 6 lock on", "GTA 6 shooting assist", "GTA 6 how to change aim"],
    kind: "weapon",
    answer: [
      "Open Settings, then Gameplay, to change targeting and aim assist.",
      "Targeting can be Lock-On, Partial or no lock-on. Partial is the default. There is also an Aim Assist Strength slider.",
      "Shooting Assist and Drive-By Assist can be turned on or off in the same menu.",
    ],
    facts: [
      { label: "Menu", value: "Settings, then Gameplay" },
      { label: "Targeting", value: "Lock-On, Partial or no lock-on" },
      { label: "Default", value: "Partial" },
    ],
    faqs: [
      { question: "How do you change aim assist in GTA 6?", answer: "Open Settings, then Gameplay. You can pick Lock-On, Partial or no lock-on, and change Aim Assist Strength." },
      { question: "What is the default targeting mode in GTA 6?", answer: "Partial. Shooting Assist and Drive-By Assist can also be turned on or off in the same menu." },
    ],
    related: [L.controls, L.accessibility, L.weapons, L.focus],
  },
  {
    slug: "partner-drive",
    title: "GTA 6 How to Let Your Partner Drive",
    heading: "Partner drive",
    description:
      "How to let your partner drive in GTA 6: when Jason and Lucia are together, hold Right on the D-pad to ask them to take the wheel, then set a waypoint. Unofficial.",
    keywords: ["GTA 6 partner drive", "GTA 6 let Lucia drive", "GTA 6 switch seats", "GTA 6 passenger shoot", "GTA 6 AI drive"],
    image: JASON_AND_LUCIA,
    imageAlt: "Jason and Lucia, official Rockstar artwork",
    kind: "character",
    answer: [
      "When Jason and Lucia are together, hold Right on the D-pad to open partner commands and ask them to drive. Set a waypoint so they have a destination.",
      "You can also hold Right and press R1 on PS5 or RB on Xbox to switch characters in the car, so the other one is at the wheel.",
      "While they drive, hold Right again to change speed or to split up. You can shoot from the passenger seat.",
    ],
    facts: [
      { label: "Partner commands", value: "Hold D-pad Right" },
      { label: "Switch in the car", value: "Hold Right + R1 / RB" },
      { label: "Need", value: "A waypoint helps" },
    ],
    faqs: [
      { question: "How do you let your partner drive in GTA 6?", answer: "When you are together, hold Right on the D-pad to ask them to take the wheel, and set a waypoint. You can also switch characters in the car with hold Right and R1 or RB." },
      { question: "Can you shoot while your partner drives in GTA 6?", answer: "Yes. Sit in the passenger seat and shoot while they drive. Hold Right on the D-pad for speed commands or to split up." },
    ],
    related: [L.switchChar, L.callPartner, L.autoDrive, L.relationship],
  },
  {
    slug: "bigfoot",
    title: "GTA 6 Bigfoot: Where to Find the Easter Egg",
    heading: "Where to find Bigfoot",
    description:
      "Where to find Bigfoot in GTA 6: drive to Cottonmouth Lake, just south of Hamlet. You will hear a growl, then see the creature by an animal carcass. Unofficial.",
    keywords: ["GTA 6 Bigfoot", "GTA 6 where to find Bigfoot", "GTA 6 sasquatch", "GTA 6 Cottonmouth Lake", "GTA 6 easter egg Bigfoot", "GTA 6 skunk ape"],
    image: GRASSRIVERS,
    imageAlt: "Grassrivers, official Rockstar still",
    kind: "activity",
    answer: [
      "Drive to Cottonmouth Lake, just south of Hamlet. You can go there early, once you can drive around.",
      "Listen for a deep growl. Bigfoot is often standing over an animal carcass on a dirt road, then runs into the swamp.",
      "If you follow it you may find a strange effigy on a tree. Stay there and a short scene plays, then you wake up nearby.",
    ],
    facts: [
      { label: "Where", value: "Cottonmouth Lake, south of Hamlet" },
      { label: "When", value: "Available early, once you can drive around" },
      { label: "Clue", value: "A deep growl" },
    ],
    faqs: [
      { question: "Is there Bigfoot in GTA 6?", answer: "Yes. There is a Bigfoot easter egg at Cottonmouth Lake, just south of Hamlet." },
      { question: "How do you find Bigfoot in GTA 6?", answer: "Go to Cottonmouth Lake south of Hamlet, listen for a growl, and look for the creature by an animal carcass. Following it into the swamp triggers a short scene." },
    ],
    related: [L.hamlet, L.grassrivers, L.hunting, L.animals, L.ufo, L.easterEggs],
  },
  {
    slug: "ufo",
    title: "GTA 6 UFO Location: How to Find the Aliens",
    heading: "Where to find the UFO",
    description:
      "Where to find the UFO in GTA 6: the road northwest of the Starlet Motel in Kelly County, after 2 AM, alone. Look for a car with flashing lights. Unofficial.",
    keywords: ["GTA 6 UFO", "GTA 6 UFO location", "GTA 6 aliens", "GTA 6 alien abduction", "GTA 6 easter egg UFO", "GTA 6 Starlet Motel UFO"],
    kind: "activity",
    answer: [
      "Once Chapter 1 is done, go to the road northwest of the Starlet Motel in Kelly County after 2:00 AM. Go alone.",
      "Look for a stranded car with flashing lights by the road. If it isn't there, drive away and come back later. It doesn't show up every time.",
      "Follow the trail next to the car into the woods toward a blue light. The UFO drops a woman it was abducting. Offer to help and go back to her car, and the aliens take you instead.",
      "The stranded car can also turn up on other dark, quiet roads at night, such as those east of Port Gellhorn. After the abduction, keep sleeping as the same character: a dream starts the second part, which ends at an alien base south of Hamlet.",
    ],
    facts: [
      { label: "Where", value: "Road northwest of the Starlet Motel, Kelly County" },
      { label: "When", value: "After 2:00 AM, after Chapter 1" },
      { label: "Clue", value: "A stranded car with flashing lights" },
      { label: "Go", value: "Alone" },
    ],
    faqs: [
      { question: "Are there UFOs in GTA 6?", answer: "Yes. There is a UFO encounter on the road northwest of the Starlet Motel in Kelly County, at night after 2:00 AM." },
      { question: "How do you find the UFO in GTA 6?", answer: "Go alone after 2:00 AM and look for a stranded car with flashing lights. Follow the trail into the woods toward the blue light, help the woman, then go back to her car." },
      { question: "Why can't I find the UFO in GTA 6?", answer: "It doesn't spawn every time. If the car with flashing lights isn't there, drive away and come back later. Make sure it's after 2:00 AM and you're alone." },
      { question: "What happens after the UFO abduction in GTA 6?", answer: "Keep sleeping as the character who was taken. A dream on the ship shows a place in Leonida and a keypad code, which lead to an alien base at the South Point Airfield south of Hamlet." },
    ],
    related: [L.alienBase, L.bigfoot, L.wainkLocations, L.grassrivers, L.hundred, L.easterEggs, L.missingTourists],
  },
  {
    slug: "shipwrecks",
    title: "GTA 6 Shipwreck Locations: Kenton's Treasures",
    heading: "Kenton's shipwrecks",
    description:
      "GTA 6 shipwreck locations: six wrecks off Key Lento for Kenton's Treasures, what to bring, and how the metal detector works. Unofficial.",
    keywords: ["GTA 6 shipwreck locations", "GTA 6 Kenton's Treasures", "GTA 6 underwater discoveries", "GTA 6 treasure hunting", "GTA 6 metal detector", "GTA 6 doubloons"],
    image: TREASURE,
    imageAlt: "Jason diving for treasure at a shipwreck",
    kind: "activity",
    answer: [
      "Kenton's Treasures start in Chapter 1 with the mission Island Dreams. Kenton marks a shipwreck, you dive down, collect what's there, and bring it back to him for cash. Later he offers new wrecks.",
      "The first six wrecks are all off Key Lento in Mariana County: Nuestra Señora de la Noche, Nuestra Señora de la Ética Laxa, Nuestra Señora Lujuriosa, Urca de Cinco Torres, Urca de Santa Sierra, and the wreck you visit in Island Dreams. They sit south and east of Key Lento.",
      "Island Dreams gives you scuba gear, the Arras Bullhead (a harpoon gun for sharks) and a metal detector. Pan the detector until you see a green flash, head that way as the pings speed up, then grab the treasure when the prompt shows.",
    ],
    facts: [
      { label: "Starts", value: "Island Dreams, Chapter 1" },
      { label: "First six wrecks", value: "Off Key Lento, Mariana County" },
      { label: "You get", value: "Scuba gear, Arras Bullhead, metal detector" },
      { label: "Track it", value: "Progress > Collections > Kenton's Treasures" },
    ],
    faqs: [
      { question: "Where are the shipwrecks in GTA 6?", answer: "The first six are off Key Lento in Mariana County, to the south and east of the island. You visit the first one during the Chapter 1 mission Island Dreams." },
      { question: "How do you find treasure in GTA 6?", answer: "Take out the metal detector at a wreck and pan it around. A green flash shows the direction, and the pings get faster as you get close. Grab the treasure when the prompt appears." },
      { question: "What do you need for Kenton's Treasures in GTA 6?", answer: "Scuba gear, a metal detector and the Arras Bullhead harpoon gun for sharks. Island Dreams gives you all three. If you use another boat, Kenton has them delivered to it." },
      { question: "What do you do with the treasure in GTA 6?", answer: "Bring it back to Kenton in exchange for cash. Once you've found everything at a wreck, that wreck counts as complete." },
    ],
    related: [L.islandMission, L.islandDreams, L.treasureDiving, L.scuba, L.kenton, L.shark],
  },
  {
    slug: "military-base",
    title: "GTA 6 Military Base Location: How to Get Into Mile Zero",
    heading: "Military base (Mile Zero)",
    description:
      "Where the GTA 6 military base is: Mile Zero Air Station on Goose Key, south-west of Key Lento. What's parked there and the stunt jump that gets you over the fence. Unofficial.",
    keywords: ["GTA 6 military base", "GTA 6 military base location", "GTA 6 Mile Zero Air Station", "GTA 6 army base", "GTA 6 Goose Key", "GTA 6 how to get into the military base"],
    kind: "location",
    answer: [
      "The military base is Mile Zero Air Station, on Goose Key in the far south-west corner of the map, in Mariana County. It isn't far from Jason's house in Key Lento, next to Southwind.",
      "You can go there from Chapter 1, once you can roam the open world as Jason. It's the most heavily guarded place in Leonida, with soldiers on the ground and armed helicopters overhead. Get spotted and you get a high wanted level straight away.",
      "The easiest way in is the Mile Zero Air Station Southeast stunt jump. Drive along the southern access road to the south-east corner, get past a few checkpoints, and hit the dirt ramp at speed to clear the barbed-wire fence. You can also drive through the gate.",
      "Parked on the base: the Hauners P-996 Lazer jet, Botticher 015A planes, Hauners Rhino tanks, Hauners APCs, Botticher Buzzard helicopters and Mammoth Patriot trucks.",
    ],
    facts: [
      { label: "Name", value: "Mile Zero Air Station" },
      { label: "Where", value: "Goose Key, Mariana County (far south-west)" },
      { label: "Open from", value: "Chapter 1" },
      { label: "Way in", value: "Southeast stunt jump, or the gate" },
    ],
    faqs: [
      { question: "Where is the military base in GTA 6?", answer: "Mile Zero Air Station is on Goose Key in the far south-west of the map, in Mariana County. It's close to Key Lento and next to Southwind." },
      { question: "How do you get into the military base in GTA 6?", answer: "Use the Mile Zero Air Station Southeast stunt jump at the south-east corner of the base to fly over the fence, or drive through the gate. Expect gunfire either way." },
      { question: "What vehicles are at the GTA 6 military base?", answer: "Hauners P-996 Lazer jets, Botticher 015A planes, Hauners Rhino tanks, Hauners APCs, Botticher Buzzard helicopters and Mammoth Patriot trucks." },
      { question: "Can you go to the military base early in GTA 6?", answer: "Yes. You can reach Mile Zero Air Station from Chapter 1, once you can roam the open world as Jason. It's very well guarded, so save first." },
    ],
    related: [L.tank, L.fighterJet, L.stuntJumps, L.loseWanted, L.wanted, L.southwindMap, L.keyLento],
  },
  {
    slug: "tank",
    title: "GTA 6 Tank Location: How to Get the Rhino Tank",
    heading: "Get a tank",
    description:
      "How to get a tank in GTA 6: Hauners Rhino tanks are parked at Mile Zero Air Station, the military base south-west of Key Lento. Where to look and what happens next. Unofficial.",
    keywords: ["GTA 6 tank", "GTA 6 tank location", "GTA 6 how to get a tank", "GTA 6 Rhino tank", "GTA 6 where to find a tank", "GTA 6 steal a tank"],
    kind: "vehicle",
    answer: [
      "Tanks are at Mile Zero Air Station, the military base on Goose Key in the far south-west of the map. It's the only place a tank has been found so far. The tank is the Hauners Rhino.",
      "Look on the south side of the base, often in or by a hangar. Some spawn on the north side too. The tanks are unlocked, so you just get in. If soldiers drive one at you, you can also pull the driver out.",
      "Taking a tank gets you a high wanted level straight away. A tank won't fit in your garage, so you can't keep it.",
      "After the story, the Hauners Rhino Tank cheat unlocks once you complete all survival challenges.",
    ],
    facts: [
      { label: "Tank", value: "Hauners Rhino" },
      { label: "Where", value: "Mile Zero Air Station" },
      { label: "Look", value: "South side, in or by the hangars" },
      { label: "Keep it?", value: "No, too big for a garage" },
    ],
    faqs: [
      { question: "Where is the tank in GTA 6?", answer: "At Mile Zero Air Station, the military base on Goose Key in the far south-west of the map. Check the south side of the base, often in or by a hangar. Some spawn on the north side too." },
      { question: "Can you keep a tank in GTA 6?", answer: "No. A tank is too big for your garage, so you can't save it as a personal vehicle." },
      { question: "Is there a tank cheat in GTA 6?", answer: "Yes, but only after the story. The Hauners Rhino Tank cheat unlocks when you complete all survival challenges." },
      { question: "What tank is in GTA 6?", answer: "The Hauners Rhino. So far it has only been found at Mile Zero Air Station." },
    ],
    related: [L.militaryBase, L.fighterJet, L.rhino, L.cheats, L.loseWanted, L.vehiclesHub],
  },
  {
    slug: "fighter-jet",
    title: "GTA 6 Fighter Jet Location: How to Get the Lazer",
    heading: "Get a fighter jet",
    description:
      "How to get a fighter jet in GTA 6: Hauners P-996 Lazer jets sit around the runway at Mile Zero Air Station. How to reach one, take off and survive the chase. Unofficial.",
    keywords: ["GTA 6 fighter jet", "GTA 6 jet location", "GTA 6 how to get a jet", "GTA 6 Lazer", "GTA 6 military jet", "GTA 6 steal a jet"],
    kind: "vehicle",
    answer: [
      "Fighter jets are at Mile Zero Air Station, the military base on Goose Key in the far south-west of the map. The jet is the Hauners P-996 Lazer, parked around the airfield and runway.",
      "Get over the fence with the Mile Zero Air Station Southeast stunt jump or drive through the gate, then head for the runway. The jets are unlocked, so get in like any other vehicle and take off right away.",
      "You get a high wanted level, and military fighter jets come after you once you're in the air. Stay low and fast. Save before you try.",
      "After the story, the Hauners P-996 Lazer cheat unlocks once you complete all challenges.",
    ],
    facts: [
      { label: "Jet", value: "Hauners P-996 Lazer" },
      { label: "Where", value: "Mile Zero Air Station runway" },
      { label: "Open from", value: "Chapter 1" },
      { label: "Watch out", value: "Fighter jets chase you" },
    ],
    faqs: [
      { question: "Where is the fighter jet in GTA 6?", answer: "Hauners P-996 Lazer jets are parked around the airfield and runway at Mile Zero Air Station, the military base in the far south-west of the map." },
      { question: "How do you steal a jet in GTA 6?", answer: "Get into Mile Zero Air Station with the southeast stunt jump or through the gate, drive to the runway, climb into a Lazer and take off straight away. Fighter jets will chase you." },
      { question: "When can you get a jet in GTA 6?", answer: "From Chapter 1, once you can roam the open world as Jason. The base is open, just very well guarded." },
      { question: "Is there a jet cheat in GTA 6?", answer: "Yes, after the story. The Hauners P-996 Lazer cheat unlocks when you complete all challenges." },
    ],
    related: [L.militaryBase, L.tank, L.lazer, L.plane, L.helicopter, L.parachute, L.loseWanted],
  },
  {
    slug: "rocket-launcher",
    title: "GTA 6 Rocket Launcher: Where to Buy It and Get One Early",
    heading: "Get a rocket launcher",
    description:
      "How to get a rocket launcher in GTA 6: buy the Hauners H-AT at an Expanded Ammu-Nation, or find one early in a bunker near the Griffin range. Grenade launchers too. Unofficial.",
    keywords: ["GTA 6 rocket launcher", "GTA 6 how to get a rocket launcher", "GTA 6 RPG", "GTA 6 grenade launcher", "GTA 6 Hauners H-AT", "GTA 6 rocket launcher early"],
    kind: "weapon",
    answer: [
      "There's one rocket launcher, the Hauners H-AT, for $16,000. The two grenade launchers are the Hillinger Boomer ($12,000) and the Deever Tech GLR40 ($15,500).",
      "Only the six Expanded Ammu-Nations sell them: Big Shots in Hamlet, Woodhatch in Capri, Phil's Ammu-Nation, Iron & Oak and Prestige Firearms in Vice City, and Black Eagle in north-west Vice City. Hover a gun store on the map to see its tier.",
      "You can also find an H-AT early. Go to the impound lot just south-west of the Griffin Shooting Range in north-west Vice City. Enter the old RV covered in antennas and go down the hatch into the bunker. The H-AT leans against a safe with four rockets.",
      "Do it after the Chapter 1 step Building a Life, which unlocks weapon storage in Jason's car. The bunker also has the Conspiracist (a unique Type 9 SMG), frag grenades, adrenaline and Zombix.",
    ],
    facts: [
      { label: "Rocket launcher", value: "Hauners H-AT, $16,000" },
      { label: "Grenade launchers", value: "Hillinger Boomer $12,000, Deever Tech GLR40 $15,500" },
      { label: "Sold at", value: "Expanded Ammu-Nations (6)" },
      { label: "Early one", value: "Bunker south-west of the Griffin range" },
    ],
    faqs: [
      { question: "Where do you get a rocket launcher in GTA 6?", answer: "Buy the Hauners H-AT for $16,000 at an Expanded Ammu-Nation, or pick one up early in the bunker under an antenna-covered RV, in the impound lot south-west of the Griffin Shooting Range." },
      { question: "Which Ammu-Nation sells rocket launchers in GTA 6?", answer: "The six Expanded stores: Big Shots (Hamlet), Woodhatch (Capri), Phil's Ammu-Nation, Iron & Oak, Prestige Firearms (Ocean Beach) and Black Eagle (north-west Vice City)." },
      { question: "How do you get a grenade launcher in GTA 6?", answer: "Buy the Hillinger Boomer for $12,000 or the Deever Tech GLR40 for $15,500 at an Expanded Ammu-Nation." },
      { question: "How do you get a rocket launcher early in GTA 6?", answer: "After the Chapter 1 step Building a Life, go to the impound lot south-west of the Griffin Shooting Range, enter the antenna-covered RV and drop through the hatch. The H-AT is inside with four rockets." },
    ],
    related: [L.gunStores, L.hat, L.griffinRange, L.weapons, L.loadout, L.cheats, L.uniqueWeapons],
  },
  {
    slug: "fast-and-furious-car",
    title: "GTA 6 Paul Walker Fast and Furious Car Location (Green Eclipse)",
    heading: "Fast and Furious car",
    description:
      "Where to find Paul Walker's green Fast and Furious car in GTA 6: a villa garage on Vespucci Island, Vice City. How to take it quietly, register it, and its stats. Unofficial.",
    keywords: ["GTA 6 Paul Walker car", "GTA 6 Fast and Furious car", "GTA 6 Eclipse location", "GTA 6 Brian O'Conner car", "GTA 6 Vespucci Island garage", "GTA 6 secret car"],
    kind: "vehicle",
    answer: [
      "A green tribute to Brian O'Conner's 1995 Eclipse from The Fast and the Furious is hidden in a villa garage near the middle of Vespucci Island. The island is part of the Rialto Islands, between Vice City and Vice Beach, just west of Vice Beach.",
      "It isn't tied to the story, so you can go as soon as you can roam the open world. Getting to Vice City early is fine.",
      "Guides differ on the quiet way in. The small side door can set off the garage alarm, so either use the big front shutter or cut the alarm on the garage wall straight away. Then smash the window or use the Slim Jim, and hotwire the car.",
      "Drive it to a Pay 'n' Spray and register it for $6,750 to keep it. Its stats: speed 7.2, acceleration 7.6, asphalt handling 5.8, off-road 1.9, strength 3.0.",
    ],
    facts: [
      { label: "Where", value: "Villa garage, Vespucci Island (Vice City)" },
      { label: "Story lock", value: "None" },
      { label: "Register", value: "$6,750 at a Pay 'n' Spray" },
      { label: "Stats", value: "Speed 7.2, Acceleration 7.6, Strength 3.0" },
    ],
    faqs: [
      { question: "Where is Paul Walker's car in GTA 6?", answer: "In a villa garage near the middle of Vespucci Island, in the Rialto Islands just west of Vice Beach in Vice City." },
      { question: "How do you get the Fast and Furious car in GTA 6?", answer: "Get into the villa garage on Vespucci Island without leaving the alarm on, smash the window or use the Slim Jim, hotwire it and drive out. Register it at a Pay 'n' Spray for $6,750 to keep it." },
      { question: "Can you get the Fast and Furious Eclipse early in GTA 6?", answer: "Yes. It isn't tied to a mission, so you can drive to Vespucci Island as soon as you can roam the open world." },
      { question: "Is the Fast and Furious car fast in GTA 6?", answer: "It's quick for an early car: speed 7.2 and acceleration 7.6. Strength is only 3.0, so it gets damaged fast, and off-road handling is 1.9." },
    ],
    related: [L.easterEggs, L.dexter, L.register, L.slimJim, L.hotwire, L.payNSpray, L.fastestCars, L.viceCity],
  },
  {
    slug: "dexter-apartment",
    title: "GTA 6 Dexter Morgan's Apartment Location (Easter Egg)",
    heading: "Dexter's apartment",
    description:
      "Where Dexter Morgan's apartment is in GTA 6: Trinity Apartments on Washington Island, Vice City, with his tools on the roof and a boat like Slice of Life. Unofficial.",
    keywords: ["GTA 6 Dexter apartment", "GTA 6 Dexter easter egg", "GTA 6 Dexter Morgan", "GTA 6 Trinity Apartments", "GTA 6 Washington Island", "GTA 6 Slice of Life boat"],
    kind: "location",
    answer: [
      "Dexter Morgan's apartment is on Washington Island, on the Vice Beach side of Vice City. The building sits between the Vice Beach Top Fun Drones icon and the Pay 'n' Spray icon on the map.",
      "Look for a small light-blue building. Take the stairs on its south side to the second floor and follow the outside walkway. Dexter's door is the last one at the end.",
      "You can't go inside. The complex is called Trinity Apartments, there are syringes, gloves and other tools on the roof, and a boat that looks like his Slice of Life is docked on the water nearby.",
    ],
    facts: [
      { label: "Where", value: "Washington Island, Vice City" },
      { label: "Building", value: "Trinity Apartments, second floor" },
      { label: "Go inside", value: "No" },
      { label: "Also there", value: "Tools on the roof, a Slice of Life boat" },
    ],
    faqs: [
      { question: "Where is Dexter's apartment in GTA 6?", answer: "On Washington Island in Vice City, between the Vice Beach Top Fun Drones and Pay 'n' Spray icons. It's on the second floor of a light-blue building called Trinity Apartments." },
      { question: "Can you go inside Dexter's apartment in GTA 6?", answer: "No. The door doesn't open, but the roof and the dock next to the building have more Dexter nods." },
      { question: "Is Dexter's boat in GTA 6?", answer: "A boat that looks like Dexter's Slice of Life is docked on the water by the apartment building." },
    ],
    related: [L.easterEggs, L.fastFurious, L.viceCity, L.payNSpray, L.locationsHub],
  },
  {
    slug: "easter-eggs",
    title: "GTA 6 Easter Eggs and Secrets: Every One Found So Far",
    heading: "Easter eggs",
    description:
      "GTA 6 Easter eggs found so far: Bigfoot, the UFO, a Silent Hill hotel, a ghost ship, Paul Walker's Fast and Furious car, a dog on a jet ski and more. Unofficial.",
    keywords: ["GTA 6 easter eggs", "GTA 6 secrets", "GTA 6 easter egg locations", "GTA 6 hidden secrets", "GTA 6 references", "GTA 6 Red Dead easter egg"],
    kind: "location",
    answer: [
      "Bigfoot is back, with a full encounter in the swamps, and aliens return with a UFO you can see at night. Both have their own guides.",
      "Paul Walker's green Fast and Furious car is hidden in a villa garage on Vespucci Island, and you can keep it. Dexter Morgan's apartment is on Washington Island in Vice City.",
      "Swim far out to sea and Cool Dog can pick you up on a jet ski and take you to Dog Island, where he digs up a wallet of cash. On top of the tallest tower in Vice City there's reported to be a real Easter egg in a nest that you can pick up and throw.",
      "Books link the games: a Western about New Austin from Red Dead Redemption (one is in Jacob's Tavern in Millport) and a Liberty City crime memoir on the table by Jason's back door in Chapter 1.",
      "The UFO house from a photo in GTA: The Trilogy – The Definitive Edition is real: a cream bungalow with two palm trees in Belville. By day, walk into the garage for a wall that reads \"IT'S A SIMULATION\". There's also a crab research outpost with codes to crack and a missing tourists mystery in Port Gellhorn.",
      "Three hidden events: a giant Kraken wrapped around a shipwreck on the seabed south-east of Gloriana Key, a Backrooms-style trip from a container east of Lake Tallaloko, and a Saw-style hunt on Hyde Island that rewards a unique sniper rifle. More are still being found.",
      "Two spooky ones: the Marbelle Hotel in Crosstown turns Vice City into Silent Hill, with fog, red symbols and a safe (code 955214), and at night ghosts haunt St. Lucia Lighthouse off Millport, where a ghost ship shows at 1:30 AM and a wreck hides the Cursed Knife.",
      "Rapper Freddie Gibbs has a cameo as Freddie, a doomsday prepper whose compound in North Leonard County is guarded by an electric fence, landmines and drones. Break in twice and he lets you into his bunker.",
      "The biggest so far: a 12-substation puzzle built on Vice City's LIFE IS PASSING ME BY cheat opens a portal to a PS2-style Malibu Club, with Kent Paul upstairs, and rewards Tommy Vercetti's shirt and motorcycle. In Port Gellhorn, two metalheads take you to Hell for a fight with Satan and the Hellspawn Comshot 12. The UFO story also goes further, to an alien base south of Hamlet.",
    ],
    facts: [
      { label: "Monsters", value: "Bigfoot, the UFO" },
      { label: "Film and TV", value: "Fast and Furious car, Dexter's apartment" },
      { label: "Animals", value: "A dog on a jet ski" },
      { label: "Series nods", value: "Red Dead and Liberty City books, the UFO house" },
      { label: "Mysteries", value: "Crab outpost, missing tourists" },
      { label: "Hidden events", value: "The Kraken, the Backrooms, the Hyde Island hunt" },
      { label: "Spooky", value: "Silent Hill hotel, ghost ship" },
      { label: "Vice City", value: "The Malibu Club portal, Tommy's shirt" },
      { label: "Boss fights", value: "Satan in Hell" },
    ],
    faqs: [
      { question: "What Easter eggs are in GTA 6?", answer: "So far: Bigfoot, a UFO, Paul Walker's Fast and Furious car on Vespucci Island, Dexter's apartment on Washington Island, a dog on a jet ski out at sea, an egg on top of Vice City's tallest tower, and books that nod to Red Dead Redemption and Liberty City." },
      { question: "Is Bigfoot in GTA 6?", answer: "Yes. Bigfoot has a full encounter in the swamps. See the Bigfoot guide for where to go." },
      { question: "Is there a Red Dead Redemption easter egg in GTA 6?", answer: "Yes. A Western novel tells the story of a cowboy in New Austin, a place from Red Dead Redemption. One copy is in Jacob's Tavern in Millport, and you can read excerpts." },
      { question: "Is there a dog on a jet ski in GTA 6?", answer: "Yes. Swim in open water away from boats and islands and Cool Dog rides up on a jet ski. He takes you to Dog Island and digs up a wallet with $1,218." },
      { question: "Is there a Silent Hill Easter egg in GTA 6?", answer: "Yes. Climb the stairs of the Marbelle Hotel in south Crosstown and fog and red symbols take over. The note on the roof gives the safe code, 955214." },
      { question: "Is there a ghost ship in GTA 6?", answer: "Yes. Climb St. Lucia Lighthouse off Millport around 1:30 AM and a glowing ghost ship appears out at sea." },
      { question: "Is there a Kraken in GTA 6?", answer: "Yes. A giant Kraken is wrapped around a sunken ship on the seabed south-east of Gloriana Key. Dive down with scuba gear to see it." },
      { question: "Is there a Tommy Vercetti Easter egg in GTA 6?", answer: "Yes. Start at the Badger R&D radio tower in Key Lento, use the marked switches at 12 LPL substations in order, then take the portal at Reactor 2 to a PS2-style Malibu Club. You come back with Tommy's shirt and his motorcycle." },
      { question: "Can you fight Satan in GTA 6?", answer: "Yes. Meet Beelzebub and Dave at the Hellhole garage in north Port Gellhorn between midnight and 4:00 AM, ride to their campfire and stare into the fire. Beat Satan for the Hellspawn Comshot 12 and a max health upgrade." },
      { question: "Where is the UFO house in GTA 6?", answer: "In Belville. It's the cream bungalow with two palm trees from the UFO photo in GTA: The Trilogy – The Definitive Edition. Its garage has a wall that reads \"IT'S A SIMULATION\"." },
    ],
    related: [L.vercetti, L.hellspawn, L.alienBase, L.bigfoot, L.ufo, L.kraken, L.backrooms, L.hydeIsland, L.marbelleHotel, L.ghostShip, L.jetSkiDog, L.freddieGibbs, L.fastFurious, L.dexter, L.jetSki, L.crabLab, L.missingTourists, L.magazines, L.millportMap, L.belvilleMap, L.jasonsPlace, L.cowboyHat],
  },
  {
    slug: "rob-police-car",
    title: "GTA 6 How to Rob a Police Car (Trunk Loot)",
    heading: "Rob a police car",
    description:
      "How to rob a police car in GTA 6: use the Slim Jim on a parked cop car, sit inside to switch off the trunk alarm, then loot guns, ammo and body armor. Unofficial.",
    keywords: ["GTA 6 rob police car", "GTA 6 police car trunk", "GTA 6 steal from police car", "GTA 6 cop car loot", "GTA 6 police car weapons"],
    kind: "weapon",
    answer: [
      "You need the Slim Jim, which Moses gives you in Chapter 2. Find a parked police car with no officers close by.",
      "Use the Slim Jim on the driver's door to get in without the alarm. Sitting inside switches off the trunk alarm.",
      "Get out, open the trunk and take everything. Cop cars usually carry a gun, most often an assault rifle and sometimes a shotgun, plus ammo, body armor and other police gear.",
    ],
    facts: [
      { label: "Needs", value: "Slim Jim (Chapter 2)" },
      { label: "Trunk alarm", value: "Off once you sit inside" },
      { label: "Loot", value: "Assault rifles, shotguns, ammo, armor" },
    ],
    faqs: [
      { question: "How do you rob a police car in GTA 6?", answer: "Use the Slim Jim on the driver's door of a parked cop car with no officers nearby, sit inside to switch off the trunk alarm, then open the trunk and loot it." },
      { question: "What's in a police car trunk in GTA 6?", answer: "Usually a gun, most often an assault rifle and sometimes a shotgun, plus ammo, body armor and other police gear." },
      { question: "Do you need the Slim Jim to rob a police car in GTA 6?", answer: "Yes. It opens the door without the alarm. Moses gives it to you in Chapter 2." },
    ],
    related: [L.slimJim, L.moses, L.armor, L.weapons, L.wanted, L.loseWanted, L.carTrackers],
  },
  {
    slug: "pet-animals",
    title: "GTA 6 How to Pet Dogs and Cats",
    heading: "Pet animals",
    description:
      "How to pet animals in GTA 6: focus on a dog or cat, praise it until the Pet option shows, and get a small Focus boost. Where to find a pettable gator. Unofficial.",
    keywords: ["GTA 6 pet animals", "GTA 6 pet dog", "GTA 6 pet cat", "GTA 6 how to pet", "GTA 6 pet treats", "GTA 6 pet gator"],
    kind: "animal",
    answer: [
      "Walk up to a dog or cat and focus on it with L2 (PS5) or LT (Xbox). Choose Praise a few times and the Pet option appears. It doesn't work on every animal.",
      "The same menu lets you Study an animal you haven't logged yet, which adds it to your animal log, or Scold it. Wild animals can't be petted.",
      "Petting gives a small Focus boost. Pet treats from convenience stores can be given too, and with a dog it's best to have the owner's OK first.",
      "There's reported to be a gator you can pet at the yard sale round the corner from Jason's house, and a store cat in the Key Lento Mini Mart.",
    ],
    facts: [
      { label: "How", value: "Focus (L2 or LT), Praise, then Pet" },
      { label: "Who", value: "Dogs, cats and other tame animals" },
      { label: "Reward", value: "Small Focus boost" },
    ],
    faqs: [
      { question: "How do you pet a dog in GTA 6?", answer: "Focus on it with L2 or LT, choose Praise a few times, then pick Pet when it appears." },
      { question: "Can you pet cats in GTA 6?", answer: "Yes. Same as dogs: focus, praise, then pet. It gives a small Focus boost." },
      { question: "Does petting animals do anything in GTA 6?", answer: "It gives a small Focus boost. Use Study in the same menu to add new animals to your log." },
      { question: "Can you pet an alligator in GTA 6?", answer: "There's reported to be one pettable gator, at the yard sale round the corner from Jason's house in Key Lento." },
    ],
    related: [L.focus, L.snake, L.animals, L.convenienceStores, L.characterStats, L.keyLento],
  },
  {
    slug: "car-trackers",
    title: "GTA 6 Car Trackers Explained: Standard vs Advanced",
    heading: "Car trackers",
    description:
      "GTA 6 car trackers explained: standard and advanced trackers, why the police find you when you slow down, and how registering a car turns its tracker off. Unofficial.",
    keywords: ["GTA 6 trackers", "GTA 6 tracker", "GTA 6 remove tracker", "GTA 6 advanced tracker", "GTA 6 standard tracker", "GTA 6 how to disable tracker"],
    kind: "vehicle",
    answer: [
      "Nicer cars can have a standard tracker or an advanced tracker. An icon above the minimap shows which one your car has. Scan a car with WAiNK first to check.",
      "You can't rip a tracker out. Registering the car switches it off. A standard tracker stops you modding the car until it's registered, and from Chapter 3 any Pay 'n' Spray registers cars with one.",
      "An advanced tracker sends your location to the police if you slow down or stop for a few seconds. Keep your speed up, freeways help, and ditch the car well away from where you're going.",
      "Guides differ on whether you can ever keep an advanced-tracker car, so for now treat it as a getaway car only. Keyless high-end cars also need the key cloner from Chapter 3.",
    ],
    facts: [
      { label: "Kinds", value: "Standard, advanced" },
      { label: "Turn it off", value: "Register the car" },
      { label: "Standard", value: "No mods until registered" },
      { label: "Advanced", value: "Pings police when you slow down" },
    ],
    faqs: [
      { question: "How do you remove a tracker in GTA 6?", answer: "You can't take it out. Registering the car at a Pay 'n' Spray switches a standard tracker off. From Chapter 3 any Pay 'n' Spray registers standard-tracker cars." },
      { question: "What does an advanced tracker do in GTA 6?", answer: "It tells the police where you are if you slow down or stop for a few seconds. Keep driving fast and ditch the car far from where you're headed." },
      { question: "Why can't I mod my stolen car in GTA 6?", answer: "It has a tracker. Register it first, which switches the tracker off." },
    ],
    related: [L.register, L.scanCar, L.keyCloner, L.payNSpray, L.sellCars, L.loseWanted, L.randy, L.randyList, L.infernus],
  },
  {
    slug: "jet-ski",
    title: "GTA 6 How to Ride the Jet Ski at Jason's House",
    heading: "Jet ski",
    description:
      "How to ride the jet ski at Jason's house in GTA 6: hitch its trailer to Jason's truck, back it down the ramp into the water, unhook it and swim out. Unofficial.",
    keywords: ["GTA 6 jet ski", "GTA 6 jet ski Jason's house", "GTA 6 how to ride jet ski", "GTA 6 jet ski trailer", "GTA 6 jet ski location"],
    image: JET_SKIS,
    imageAlt: "Jet skis among boats in the Leonida Keys, official Rockstar still",
    kind: "vehicle",
    answer: [
      "A jet ski sits on a metal trailer by the driveway at Jason's house in Key Lento. You can't ride it while it's on the trailer.",
      "Get in Jason's Vapid Ganado and reverse up to the trailer. The hitch connects on its own when you're close.",
      "Drive forward in a straight line until the trailer faces the ramp, then reverse without steering to back it into the water. Press O (PS5) or B (Xbox) to unhook it.",
      "Park the truck out of the way, swim to the jet ski and climb on.",
    ],
    facts: [
      { label: "Where", value: "Jason's house, Key Lento" },
      { label: "Tow with", value: "Jason's Vapid Ganado" },
      { label: "Unhook", value: "O (PS5) or B (Xbox)" },
    ],
    faqs: [
      { question: "Where is the jet ski in GTA 6?", answer: "On a metal trailer by the driveway at Jason's house in Key Lento." },
      { question: "Why can't I get on the jet ski in GTA 6?", answer: "It's on a trailer. Hitch the trailer to Jason's truck, back it into the water and unhook it, then swim out and climb on." },
      { question: "How do you unhook the jet ski trailer in GTA 6?", answer: "Back the trailer into the water, then press O on PS5 or B on Xbox." },
    ],
    related: [L.boat, L.jetSkiDog, L.jasonsPlace, L.jasonsPlaceMap, L.swimming, L.boating, L.easterEggs, L.crabLab],
  },
  {
    slug: "crab-lab",
    title: "GTA 6 Crab Research Outpost Codes: CLEAVES, 0072 and 0212 (Crabshack VF5)",
    heading: "Crab outpost codes",
    description:
      "GTA 6 Pelican Valley crab research outpost solution: power switch, computer password CLEAVES, safe code 0072, dock code 0212, the Crabshack VF5 SMG and $10,000. Unofficial.",
    keywords: ["GTA 6 crab lab", "GTA 6 Pelican Valley outpost", "GTA 6 CLEAVES password", "GTA 6 safe code 0072", "GTA 6 code 0212", "GTA 6 Crabshack VF5", "GTA 6 giant crab"],
    kind: "weapon",
    answer: [
      "Take a boat into the Pelican Valley swamp in Gullet Marsh and look for the research outpost with tall antennas. You can go as soon as you can roam as Jason; it isn't far from his house.",
      "Flip the power switch on the outside wall of the main house first. Inside, examine the writing on the bedroom floor and use CLEAVES as the computer password. The note says the safe code is \"double success\". A giant crab jumps you when you leave the computer, so mash Square or X.",
      "In the shed with the crab tanks, the clipboard marks specimen 0036 as the success. Double it: the safe code is 0072. The safe holds about $1,100 and the door code 0212.",
      "Enter 0212 at the shack at the end of the dock for the Crabshack VF5 SMG and a stash bag of $10,000 in marked bills. You can't sell marked bills until Chapter 3, so leave the bag until then if you like. A jet ski sits behind the water door.",
    ],
    facts: [
      { label: "Computer", value: "CLEAVES" },
      { label: "Safe", value: "0072 (double 0036)" },
      { label: "Dock shack", value: "0212" },
      { label: "Loot", value: "Crabshack VF5 SMG, $10,000 marked bills, about $1,100" },
    ],
    faqs: [
      { question: "What is the computer password at the crab lab in GTA 6?", answer: "CLEAVES. It's written on the bedroom floor. Turn the power on outside first." },
      { question: "What is the safe code at the Pelican Valley outpost in GTA 6?", answer: "0072. The note says \"double success\", and the clipboard in the crab shed marks specimen 0036 as the success." },
      { question: "What is the dock door code at the crab lab in GTA 6?", answer: "0212. It's inside the safe and opens the shack at the end of the dock, where the Crabshack VF5 SMG and $10,000 in marked bills are." },
      { question: "Where is the Crabshack VF5 in GTA 6?", answer: "In the locked shack at the end of the dock at the crab research outpost in Pelican Valley. The code is 0212." },
    ],
    related: [L.bankJobs, L.loadout, L.weapons, L.boat, L.jetSki, L.easterEggs, L.missingTourists, L.silencedPistol, L.uniqueWeapons],
  },
  {
    slug: "silenced-pistol",
    title: "GTA 6 Silenced Pistol Location: Assassin Nipper .38",
    heading: "Silenced pistol",
    description:
      "Where to get the silenced pistol in GTA 6 in Chapter 1: the Assassin Nipper .38, hidden in a hatch on the Derelict Spy Vessel wreck in the Permit Keys. Unofficial.",
    keywords: ["GTA 6 silenced pistol", "GTA 6 Assassin Nipper", "GTA 6 suppressed pistol", "GTA 6 silencer early", "GTA 6 Derelict Spy Vessel", "GTA 6 unique weapons"],
    kind: "weapon",
    answer: [
      "The Assassin Nipper .38 is a unique version of the Nipper .38 that comes with a silencer fitted. You can get it in Chapter 1 as Jason.",
      "Go to Southwind, west of Abismo Key. There's a dock with boats and a helipad with a helicopter. Head for the south-eastern island of the Permit Keys, where the Derelict Spy Vessel wreck is grounded at the tip.",
      "Climb onto the wreck and use Focus to spot a hatch in the floor near the middle. Open it to take the pistol.",
      "It stays in your arsenal, so if you lose it, take it out again at a weapon locker. Scan the wreck with WAiNK while you're there.",
    ],
    facts: [
      { label: "Weapon", value: "Assassin Nipper .38, silencer fitted" },
      { label: "Where", value: "Derelict Spy Vessel, Permit Keys" },
      { label: "When", value: "Chapter 1, as Jason" },
      { label: "Get there", value: "Boat or helicopter from Southwind" },
    ],
    faqs: [
      { question: "How do you get a silenced pistol in GTA 6?", answer: "Take the Assassin Nipper .38 from a floor hatch on the Derelict Spy Vessel wreck in the Permit Keys. Use Focus to find the hatch." },
      { question: "Where is the Derelict Spy Vessel in GTA 6?", answer: "Grounded at the tip of the south-eastern island in the Permit Keys. Take a boat or the helicopter from Southwind." },
      { question: "Can you get the silenced pistol early in GTA 6?", answer: "Yes. It's there in Chapter 1, so Jason can grab it as soon as he can roam." },
    ],
    related: [L.nipper, L.stealth, L.focus, L.helicopter, L.southwindMap, L.wainkLocations, L.loadout, L.sniperRifle, L.uniqueWeapons],
  },
  {
    slug: "sniper-rifle",
    title: "GTA 6 Sniper Rifle Location: SM-69 in the Key Lento Radio Tower",
    heading: "Sniper rifle in Key Lento",
    description:
      "Where to get a sniper rifle early in GTA 6: the Shrewsbury SM-69 on the balcony of the radio tower near Nifty Threads in Key Lento, plus a parachute on the roof. Unofficial.",
    keywords: ["GTA 6 sniper rifle location", "GTA 6 SM-69", "GTA 6 sniper rifle early", "GTA 6 Key Lento radio tower", "GTA 6 how to get a sniper rifle", "GTA 6 parachute location"],
    kind: "weapon",
    answer: [
      "A Shrewsbury SM-69 sits on the balcony of the tall radio tower near Nifty Threads Island Wear in Key Lento, a short drive from Jason's house. It's there from Chapter 1 and nobody guards it.",
      "Hop the chain-link fence by the Badger building and go in through the grey door with the electrical warning signs, not the smaller door next to it.",
      "Take the stairs and two ladders up to the control room, then step out onto the balcony. The rifle leans on the railing, with cigarettes and Zombix next to it. Grab the Thelma card on the control room desk too.",
      "Climb the ladder above the balcony for a parachute on the roof. Put the rifle in your trunk so it stays in your loadout. It saves you $1,850 at an Expanded Ammu-Nation.",
    ],
    facts: [
      { label: "Rifle", value: "Shrewsbury SM-69" },
      { label: "Where", value: "Radio tower near Nifty Threads, Key Lento" },
      { label: "When", value: "Chapter 1 onward" },
      { label: "Also", value: "Parachute on the roof, Thelma card" },
    ],
    faqs: [
      { question: "Where do you get a sniper rifle early in GTA 6?", answer: "On the balcony of the radio tower near Nifty Threads Island Wear in Key Lento. Climb the stairs and two ladders to the control room and step outside." },
      { question: "How much is the SM-69 in GTA 6?", answer: "It costs $1,850 at an Expanded Ammu-Nation, but you can pick one up at the Key Lento radio tower in Chapter 1." },
      { question: "Is there a parachute at the Key Lento tower in GTA 6?", answer: "Yes. Climb the ladder above the balcony where the rifle is and the parachute is on the roof." },
    ],
    related: [L.sm69, L.parachute, L.gunStores, L.loadout, L.cardsHub, L.wainkLocations, L.jasonsPlaceMap, L.silencedPistol, L.uniqueWeapons, L.hydeIsland],
  },
  {
    slug: "missing-tourists",
    title: "GTA 6 Missing Tourists: Investigate the Photos (Port Gellhorn)",
    heading: "Missing tourists mystery",
    description:
      "How to start and finish the missing tourists mystery in GTA 6: the Starlet Motel poster, the warehouse across from Moses and where all three photos are. No ending spoilers. Unofficial.",
    keywords: ["GTA 6 investigate the photos", "GTA 6 missing tourists", "GTA 6 serial killer", "GTA 6 missing person poster", "GTA 6 Port Gellhorn warehouse", "GTA 6 photo locations"],
    kind: "mission",
    answer: [
      "In Chapter 2, look at the missing person poster in the Starlet Motel reception (aim the camera at it with L2). That points you to the abandoned warehouse across the street from Moses' garage in Port Gellhorn.",
      "The front shutter won't open. Go around the side and crawl through the gap in the wall. In the back room behind the plastic curtains, look at all three photos.",
      "Find the places in any order: the abandoned trailer park under the big rusted water tower in north Port Gellhorn (lift the loose floorboard), a mostly sunken car in the small marsh lake on the west side of town by a broken leaning tree, and a pink car with the plate PRTYGRL in the junkyard next to the Pay 'n' Spray (open the trunk).",
      "Your character calls the hotline after each one. If the call doesn't start, examine it again. After all three, go back to the warehouse alone.",
    ],
    facts: [
      { label: "Chapter", value: "2" },
      { label: "Start", value: "Poster, Starlet Motel reception" },
      { label: "Warehouse", value: "Across from Moses' garage, Port Gellhorn" },
      { label: "Photos", value: "Trailer park, marsh lake, junkyard" },
    ],
    faqs: [
      { question: "How do you start the missing tourists mission in GTA 6?", answer: "In Chapter 2, examine the missing person poster at the Starlet Motel reception, then go to the abandoned warehouse across from Moses' garage in Port Gellhorn and look at the photos inside." },
      { question: "How do you get into the warehouse in GTA 6?", answer: "The front shutter stays shut. Go around the side of the building and crawl through the gap in the wall." },
      { question: "Where are the photo locations in GTA 6?", answer: "Under the water tower at the north Port Gellhorn trailer park (floorboard), a sunken car in the marsh lake on the west side of town, and the pink PRTYGRL car in the junkyard next to the Pay 'n' Spray (trunk)." },
      { question: "Why won't the last photo complete in GTA 6?", answer: "Each find needs the hotline call. If your character didn't call, examine the spot again." },
    ],
    related: [L.moses, L.starletMotelMap, L.portGellhornMap, L.payNSprayGellhornMap, L.easterEggs, L.ufo, L.crabLab],
  },
  {
    slug: "motorcycle",
    title: "GTA 6 How to Get a Motorcycle: Dirt Bikes and Street Bikes",
    heading: "Get a motorcycle",
    description:
      "How to get a motorcycle in GTA 6: rent a dirt bike in Thrillbillies, keep Billy's Highwayman Sanchez after Twist Wrist, Smash, Grab, or steal and register a street bike. Unofficial.",
    keywords: ["GTA 6 motorcycle", "GTA 6 how to get a motorcycle", "GTA 6 dirt bike", "GTA 6 Sanchez", "GTA 6 street bike", "GTA 6 best getaway vehicle"],
    kind: "vehicle",
    answer: [
      "Your first dirt bike comes in Thrillbillies, the Chapter 2 job at the Thrillbilly Mud Club that opens after Coffee Break. Rent a Manchez or a Sanchez at Rooster's Rentals for the race. The Sanchez costs more but is faster, and first place pays $2,500.",
      "To own one, do Billy's next job, Twist Wrist, Smash, Grab, when he texts a few in-game hours later. He brings you a Highwayman Sanchez and you keep it. Park it in a garage and register it with Moses.",
      "For roads, steal a street bike, register it (usually a few thousand dollars) and upgrade it at Two Wheel Fury Motorsport, the sports-bike shop. Dirt Merchants in Port Gellhorn does dirt bikes.",
      "Street bikes cut through traffic and make great getaway rides. They have no trunk, so you can't stash loot bags or change clothes from them, but you can still change your loadout.",
    ],
    facts: [
      { label: "First dirt bike", value: "Rental in Thrillbillies (Chapter 2)" },
      { label: "Keep one", value: "Highwayman Sanchez, Twist Wrist, Smash, Grab" },
      { label: "Street bike shop", value: "Two Wheel Fury Motorsport" },
      { label: "Dirt bike shop", value: "Dirt Merchants, Port Gellhorn" },
    ],
    faqs: [
      { question: "How do you get a motorcycle in GTA 6?", answer: "Keep the Highwayman Sanchez Billy gives you in the Chapter 2 job Twist Wrist, Smash, Grab, or steal a street bike and register it to keep it." },
      { question: "Where do you rent a dirt bike in GTA 6?", answer: "At Rooster's Rentals in the Thrillbilly Mud Club, during the Chapter 2 job Thrillbillies. Pick the Manchez or the faster Sanchez." },
      { question: "What is the best getaway vehicle in GTA 6?", answer: "A street bike. It slips through traffic and corners hard, though it has no trunk for loot bags or clothes." },
    ],
    related: [L.thrillbillies, L.twistWrist, L.register, L.modShops, L.garages, L.moses, L.loseWanted, L.stuntJumps, L.vercetti],
  },
  {
    slug: "rob-atm",
    title: "GTA 6 How to Rob an ATM: Winch and Tow It",
    heading: "Rob an ATM",
    description:
      "How to rob an ATM in GTA 6: fit a winch to a truck at a Mod Shop, hook the ATM, rip it out of the wall, then blow it open or drag it until it breaks. Unofficial.",
    keywords: ["GTA 6 rob ATM", "GTA 6 how to rob an ATM", "GTA 6 ATM theft", "GTA 6 winch", "GTA 6 tow hook", "GTA 6 steal ATM"],
    kind: "money",
    answer: [
      "Get a pickup or flatbed truck and take it to any Mod Shop. Under Bodywork, then Towing, buy The Winch. It adds a towing hook to the back.",
      "Reverse into an ATM until it hooks on, then accelerate hard to rip it out of the wall.",
      "Blow it open with an explosive and grab the cash, or keep dragging it around until it breaks.",
      "The story shows you ATM theft in Yasmani's jobs in Chapter 3, but you can do it as soon as you can afford the winch. The map's Robberies tab lists more targets.",
    ],
    facts: [
      { label: "Need", value: "Truck with The Winch" },
      { label: "Fit it", value: "Any Mod Shop, Bodywork > Towing" },
      { label: "Open it", value: "Explosive, or drag it until it breaks" },
    ],
    faqs: [
      { question: "How do you rob an ATM in GTA 6?", answer: "Put The Winch on a truck at a Mod Shop, reverse into an ATM to hook it, rip it out of the wall, then blow it open or drag it until it breaks." },
      { question: "Where do you get a winch in GTA 6?", answer: "Any Mod Shop. Choose Bodywork, then Towing, then The Winch. It works on trucks like pickups and flatbeds." },
      { question: "When can you rob ATMs in GTA 6?", answer: "Yasmani's jobs teach it in Chapter 3, but you can do it earlier once you have a truck with a winch." },
    ],
    related: [L.modShops, L.explosives, L.robStore, L.bankJobs, L.armoredTruck, L.loseWanted, L.money],
  },
  {
    slug: "armored-truck",
    title: "GTA 6 How to Rob an Armored Truck",
    heading: "Rob an armored truck",
    description:
      "How to rob an armored truck in GTA 6: get ahead of it, block the road, stick bombs on the back doors, take the cash and escape for A Classic Blitz Play. Unofficial.",
    keywords: ["GTA 6 armored truck", "GTA 6 rob armored truck", "GTA 6 security van", "GTA 6 A Classic Blitz Play", "GTA 6 sticky bomb", "GTA 6 armored van"],
    kind: "money",
    answer: [
      "Bring sticky bombs (Ammu-Nation sells explosives) and keep an eye out for an armored truck. Guides report they're most common around banks in Vice City.",
      "Get ahead of it and block the road with a vehicle. If it tries to drive off, use Focus and shoot out the tires.",
      "Stick a bomb on the back doors, step back, set it off and loot the cash.",
      "Expect a few stars, so don't do it next to a police station. Get out of the red search area to escape, which is what unlocks A Classic Blitz Play.",
    ],
    facts: [
      { label: "Need", value: "Sticky bombs and a vehicle to block it" },
      { label: "Open", value: "Bomb on the back doors" },
      { label: "Trophy", value: "A Classic Blitz Play: rob one and escape" },
    ],
    faqs: [
      { question: "How do you rob an armored truck in GTA 6?", answer: "Block it with a vehicle, put a sticky bomb on the back doors, blow them and take the cash. Then escape the police." },
      { question: "How do you stop an armored truck in GTA 6?", answer: "Get ahead of it and park across the road. If it keeps going, use Focus and shoot the tires." },
      { question: "Why didn't A Classic Blitz Play unlock in GTA 6?", answer: "You have to escape too. Get out of the red search area after the robbery." },
    ],
    related: [L.blitzTrophy, L.explosives, L.loseWanted, L.focus, L.twistWrist, L.robAtm, L.bankJobs, L.viceCity],
  },
  {
    slug: "safe-codes",
    title: "GTA 6 Safe Codes: Kingpin Bowling 0300 and Every Gang Hideout Code",
    heading: "All safe codes",
    description:
      "GTA 6 safe codes: Kingpin Bowling 0300, Brooks Boatworks 6823, La Cascara Motel 6969, JanJak's Garage 4444 and more, plus where the clues are. Unofficial.",
    keywords: ["GTA 6 safe codes", "GTA 6 Kingpin Bowling safe code", "GTA 6 bowling alley safe code", "GTA 6 Brooks Boatworks code", "GTA 6 La Cascara Motel code", "GTA 6 JanJak's Garage code", "GTA 6 illegal operations safe codes"],
    kind: "money",
    answer: [
      "The three Kolt & Associates hideouts in Port Gellhorn open in Chapter 2: Kingpin Bowling is 0300, Brooks Boatworks is 6823 and La Cascara Motel is 6969.",
      "All three codes are on one map of Port Gellhorn in the Brooks Boatworks office. Slip in through the hole in the fence, climb the outside stairs of the small grey building on the east side and inspect the wall map with L2 or LT. The note by the bowling alley safe points you there.",
      "You don't have to find a clue first. Type a code you already know and the safe opens. Once you've read a clue, the game shows the code when you're at the safe.",
      "No code? Sticky bombs open most safes, but they bring the police. Bank vault codes are different in every game, so those come from the staff instead.",
      "A few open-world safes also use fixed codes: 44017 in an abandoned trailer by Cottonmouth Lake (a Los Santos Pounders trading card), 62412 in the abandoned laundry in Belville, Ambrosia, and 9256 in the Leonida Carrier Warehouse in Balsero.",
    ],
    facts: [
      { label: "Kingpin Bowling", value: "0300 (Port Gellhorn)" },
      { label: "Brooks Boatworks", value: "6823 (Port Gellhorn)" },
      { label: "La Cascara Motel", value: "6969 (Port Gellhorn)" },
      { label: "JanJak's Garage", value: "4444 (note on the fridge)" },
      { label: "Sunrise RV Park", value: "6769 (dock building)" },
      { label: "Nova Auto Junkyard", value: "7777" },
      { label: "Farm Fix Meth Lab", value: "2121" },
      { label: "Illegal Sneaker Trade", value: "4124" },
      { label: "Casa Guardia", value: "1965" },
      { label: "Saber Shipping Yard", value: "8046" },
      { label: "Saber Shipping Facility", value: "Sources differ" },
      { label: "Crab outpost", value: "Safe 0072, dock 0212" },
      { label: "Lab Fees", value: "Lab door 0420, Brian's lockup 7700" },
      { label: "Marbelle Hotel", value: "955214 (note on the roof)" },
      { label: "Southside Storage", value: "1010 (garage, after the 1010 Murals)" },
      { label: "Black Eagle warehouse", value: "Door 789987, safe 031462 (Balsero)" },
      { label: "La Perle garage", value: "92665 (Vanessa's Growler)" },
      { label: "Red Apple Orchard", value: "360782 (garage)" },
      { label: "Vamos garage", value: "2727 (Grayson, for Moses)" },
      { label: "Cottonmouth Lake trailer", value: "44017 (Pounders card)" },
      { label: "Belville laundry", value: "62412" },
      { label: "Leonida Carrier Warehouse", value: "9256 (Balsero)" },
    ],
    faqs: [
      { question: "What is the Kingpin Bowling safe code in GTA 6?", answer: "0300. The clue is on the wall map in the Brooks Boatworks office, but you can type the code straight away." },
      { question: "Where is the bowling alley safe code in GTA 6?", answer: "On a map of Port Gellhorn on the wall of the Brooks Boatworks office, in the small grey building on the east side. Inspect it with L2 or LT." },
      { question: "What is the Brooks Boatworks safe code in GTA 6?", answer: "6823. The same wall map also gives La Cascara Motel (6969) and Kingpin Bowling (0300)." },
      { question: "What is the La Cascara Motel safe code in GTA 6?", answer: "6969." },
      { question: "What is the JanJak's Garage safe code in GTA 6?", answer: "4444. It's on a note stuck to the fridge, and the safe holds around $2,200." },
      { question: "What is the Marbelle Hotel safe code in GTA 6?", answer: "955214. The safe is on the ground floor of the hotel in south Crosstown, and the code is on a note on the roof." },
      { question: "What is the Black Eagle safe code in GTA 6?", answer: "031462, and the office door is 789987. The warehouse is next to the Black Eagle gun store in Balsero, and the safe holds the unique Black Eagle Import Kalinga." },
      { question: "What are the garage codes in GTA 6?", answer: "92665 in La Perle, 360782 at the Red Apple Orchard, 092319 for the Key Lento party house (Spiderweb Coquette), 2727 for the Vamos in Grayson and 1010 at Southside Storage. See the garage codes guide for what's inside each." },
      { question: "Do you need to find the clue to open a safe in GTA 6?", answer: "No. Enter a code you already know and the safe opens. Without a code, sticky bombs work but draw the police." },
      { question: "What is the Cottonmouth Lake trailer safe code in GTA 6?", answer: "44017. The abandoned trailer is by Cottonmouth Lake, and the safe holds a Los Santos Pounders trading card." },
    ],
    related: [L.gangHideouts, L.gangOps, L.portGellhornMap, L.laPerleMap, L.crabLab, L.marbelleHotel, L.murals1010, L.garageCodes, L.blackEagle, L.laPerleGarage, L.vamos, L.labFees, L.robStore, L.bankJobs, L.uniqueWeapons, L.partyHouseGarage, L.redAppleOrchard, L.collectibleCards],
    sources: [...safeCodesSources, ...safeCodesExtraSources],
  },
  {
    slug: "unique-weapons",
    title: "GTA 6 Unique Weapons: Where to Find the Early Gold Guns",
    heading: "Unique weapons",
    description:
      "Where to find GTA 6 unique weapons early: Smuggler Gorse 425, Swamp Bait Akulus, Cruel Huntsman's SM-69, Drug Mule KZ-59, Turnt Nipper .38 and more. Unofficial.",
    keywords: ["GTA 6 unique weapons", "GTA 6 legendary weapons", "GTA 6 gold guns", "GTA 6 unique weapon locations", "GTA 6 Swamp Bait Akulus", "GTA 6 Cruel Huntsman SM-69", "GTA 6 Drug Mule KZ-59", "GTA 6 Turnt Nipper"],
    kind: "weapon",
    answer: [
      "Unique weapons are one-off versions of normal guns with their own name, look and fixed attachments. You can't modify them, but once you pick one up it's yours: if you lose it, Jason or Lucia can take it back out of a weapon locker at any Ammu-Nation.",
      "Permit Keys: the Smuggler Gorse 425 shotgun lies on the sand by a tilted smuggler boat on the northernmost island, and the Assassin Nipper .38 is in the Derelict Spy Vessel. Off the north coast of the Riquezas Keys, dive under the sunken speedboat marked by floating drug packages for the Drug Mule KZ-59. In north-west Key Lento, the Unpacked Comshot 12 is behind an upstairs bathroom door.",
      "Pelican Valley swamp: one ruined hunter's cabin holds two, the Swamp Bait Akulus revolver on the floor and the Cruel Huntsman's SM-69 sniper on the boardwalk. The Crabshack VF5 is at the crab outpost. In Wetman Bay, the Kingfishers Fishing Shacks hideout has the Kingfishers W-22 with a scope and suppressor, and the Manatee Motel hideout has the Kingfishers Laird 350.",
      "Elsewhere: the Conspiracist Type 9 is in the trailer bunker in Balsero, and the Black Eagle Import Kalinga is in the office safe of the Black Eagle warehouse there (door 789987, safe 031462). The Turnt Nipper .38 is in a crashed paramotor stuck in a tree at Bobcat Bight; shoot it down. Near Hamlet, drive a wounded hunter to the hospital for the Hunter's Laird 350. In Chapter 1's Don Gone, open the trunk of Donnie's car for Donnie's H&L .38 before you get rid of the car, or it's gone.",
      "Beat Satan in the late-night Hell event in north Port Gellhorn and the Hellspawn Comshot 12 shotgun waits at the ritual throne where you wake up.",
      "Port Gellhorn (Chapter 2): the Gutterball Moreland 850 is on the pool table at Kingpin Bowling, the Scrapper VF5C on the top floor of La Cascara Motel and the Clunker 556 at Brooks Boatworks. Shoot down the couch hanging from a tree off Tanglewood Lane and sit on it for the Couch Potato Mustang .357.",
    ],
    facts: [
      { label: "Keep them?", value: "Yes, back out of any weapon locker" },
      { label: "Modify?", value: "No, attachments are fixed" },
      { label: "Missable", value: "Donnie's H&L .38 (Don Gone)" },
      { label: "Two in one trip", value: "Pelican Valley hunter's cabin" },
    ],
    faqs: [
      { question: "Do you keep unique weapons in GTA 6?", answer: "Yes. Once picked up they stay yours. If you lose one, take it back out of a weapon locker at any Ammu-Nation." },
      { question: "Can you modify unique weapons in GTA 6?", answer: "No. They come with fixed attachments, like the scope and suppressor on the Kingfishers W-22." },
      { question: "Where is the Swamp Bait Akulus in GTA 6?", answer: "On the floor of a ruined hunter's cabin in the Pelican Valley swamp. The Cruel Huntsman's SM-69 is on the boardwalk of the same cabin." },
      { question: "Where is the Drug Mule KZ-59 in GTA 6?", answer: "Underwater, under a sunken speedboat off the north coast of the Riquezas Keys. Floating drug packages mark the spot." },
      { question: "Where is the Turnt Nipper .38 in GTA 6?", answer: "In a crashed paramotor caught in a tree at Bobcat Bight. Shoot the lines to bring it down, then search the wreck." },
      { question: "Where is the Black Eagle Import Kalinga in GTA 6?", answer: "In the office safe of the Black Eagle warehouse in Balsero, Vice City. The office door is 789987 and the safe is 031462." },
      { question: "Where is the Hellspawn Comshot 12 in GTA 6?", answer: "It's the reward for beating Satan. Meet Beelzebub and Dave at the Hellhole garage in north Port Gellhorn between midnight and 4:00 AM; after the fight the shotgun is at the throne you wake up on." },
      { question: "Which unique weapon can you miss in GTA 6?", answer: "Donnie's H&L .38. It's in the trunk of Donnie's car during Don Gone in Chapter 1. Take it before you get rid of the car." },
    ],
    related: [L.silencedPistol, L.crabLab, L.shotgun, L.hellspawn, L.rocketLauncher, L.sniperRifle, L.hydeIsland, L.ghostShip, L.blackEagle, L.safeCodes, L.gunStores, L.southwindMap, L.balseroMap, L.portGellhornMap, L.meleeWeapons],
    sources: uniqueWeaponsSources,
  },
  {
    slug: "shotgun",
    title: "GTA 6 Shotgun Location: Get One Early Without Buying It",
    heading: "Early shotguns",
    description:
      "Where to get a shotgun early in GTA 6 without paying: the Smuggler Gorse 425 in the Permit Keys and the Unpacked Comshot 12 in Key Lento. Unofficial.",
    keywords: ["GTA 6 shotgun location", "GTA 6 shotgun early", "GTA 6 Smuggler Gorse 425", "GTA 6 Unpacked Comshot 12", "GTA 6 best shotgun early", "GTA 6 where to find shotgun"],
    kind: "weapon",
    answer: [
      "Take a boat from Southwind to the northernmost island of the Permit Keys, east of Mile Zero Air Station. The Smuggler Gorse 425, a unique stubby shotgun, lies on the sand next to a tilted, abandoned smuggler boat. It saves the $850 a Gorse 425 costs at Ammu-Nation.",
      "For a semi-auto, go to a house on the north-west coast of Key Lento. The Unpacked Comshot 12 is behind the door of the upstairs en-suite bathroom; a note on the kitchen counter hints at it. The store Comshot 12 costs $3,825.",
      "In Chapter 2, the Kingpin Bowling hideout in Port Gellhorn has the Gutterball Moreland 850 pump shotgun on its pool table. Also in Port Gellhorn, beat Satan in the late-night Hell event for the Hellspawn Comshot 12.",
      "All three are unique weapons, so you keep them. If you lose one, take it back out of a weapon locker at any Ammu-Nation.",
    ],
    facts: [
      { label: "Smuggler Gorse 425", value: "Northernmost Permit Keys island" },
      { label: "Unpacked Comshot 12", value: "North-west Key Lento house" },
      { label: "Gutterball Moreland 850", value: "Kingpin Bowling, Chapter 2" },
      { label: "Hellspawn Comshot 12", value: "Beat Satan, north Port Gellhorn" },
    ],
    faqs: [
      { question: "Where can you get a shotgun early in GTA 6?", answer: "The Smuggler Gorse 425 is on the sand by an abandoned smuggler boat on the northernmost Permit Keys island, east of Mile Zero Air Station." },
      { question: "Where is the Unpacked Comshot 12 in GTA 6?", answer: "Behind the upstairs en-suite bathroom door of a house on the north-west coast of Key Lento." },
      { question: "Where is the Gutterball shotgun in GTA 6?", answer: "On the pool table at the Kingpin Bowling hideout in Port Gellhorn, from Chapter 2. The safe there is 0300." },
    ],
    related: [L.uniqueWeapons, L.hellspawn, L.gorse425, L.comshot12, L.moreland850, L.southwindMap, L.boat, L.safeCodes, L.silencedPistol],
    sources: shotgunSources,
  },
  {
    slug: "melee-weapons",
    title: "GTA 6 Melee Weapons: All 9 Prices and Unique Knife Locations",
    heading: "Melee weapons",
    description:
      "All 9 GTA 6 melee weapons with prices, where to buy them, and where to find the unique Shark, Tallaloko, Soldier's and Explorer's knives and the Dino Golf bat. Unofficial.",
    keywords: ["GTA 6 melee weapons", "GTA 6 knife", "GTA 6 brass knuckles", "GTA 6 baton", "GTA 6 Shark Knife", "GTA 6 Tallaloko Knife", "GTA 6 Explorer's Knife", "GTA 6 Brontasaurus Bat", "GTA 6 baseball bat location"],
    image: CHUCKS,
    imageAlt: "Ammu-Nation sign at Chuck's Tackle & Shot",
    kind: "weapon",
    answer: [
      "There are 9 standard melee weapons, and they count toward the weapons list like guns do. Ammu-Nation sells them: Brass Knuckles $95, Hunting Knife $125, Baton $160, Bushcraft Knife $230, EDC Knife $275, Combat Knife $285, Switchblade $290, Diving Knife $300 and Survival Knife $315.",
      "Big Shots in Hamlet stocks all nine. Chuck's Tackle & Shot in Key Lento also sells the Hunting, Bushcraft and Diving knives.",
      "Unique melee weapons are hidden in the world instead. The Buntosaurus Bat is in one of the batting cages on the right at Dino Golf, off SR-32 in Frogswater. The Soldier's Combat Knife is inside the hatch of a half-sunken tank on the west shore between Bobcat Bight and Bobcat Key.",
      "The Shark Knife is stuck in the seabed beside a shark cage, in an underwater ravine north of the Saint Attaway Islands. The Tallaloko Knife is behind a locked door upstairs in the Evergreen cabin on the west side of Lake Tallaloko.",
      "For the Explorer's Knife, go to Selkie Hole west of Emerald Springs, take the scuba gear and flashlight there, and follow the yellow guide line through the flooded cave. Unique weapons can't be modified, and you can take them back out of a weapon locker.",
    ],
    facts: [
      { label: "Standard melee", value: "9, from $95 to $315" },
      { label: "Cheapest", value: "Brass Knuckles, $95" },
      { label: "All nine", value: "Big Shots, Hamlet" },
      { label: "Unique", value: "A bat, plus the Shark, Soldier's, Tallaloko, Explorer's and Cursed knives" },
    ],
    faqs: [
      { question: "How many melee weapons are in GTA 6?", answer: "9 standard melee weapons: Brass Knuckles, Hunting Knife, Baton, Bushcraft Knife, EDC Knife, Combat Knife, Switchblade, Diving Knife and Survival Knife. Unique knives and a bat are extra." },
      { question: "Where do you buy knives in GTA 6?", answer: "At Ammu-Nation. Big Shots in Hamlet has all nine melee weapons, and Chuck's Tackle & Shot in Key Lento sells the Hunting, Bushcraft and Diving knives." },
      { question: "Where is the Shark Knife in GTA 6?", answer: "On the seabed north of the Saint Attaway Islands, stuck in the ground beside a shark cage in an underwater ravine." },
      { question: "Where is the Tallaloko Knife in GTA 6?", answer: "Behind a locked door on the upper floor of the Evergreen cabin, on the west side of Lake Tallaloko in East Lummox County." },
      { question: "Where is the bat at Dino Golf in GTA 6?", answer: "The Buntosaurus Bat is in one of the batting cages on the right at Dino Golf, off SR-32 in Frogswater." },
      { question: "Where is the Cursed Knife in GTA 6?", answer: "In a small sunken boat on the seabed off the east side of Little Hardin Island, near St. Lucia Lighthouse off Millport. Dive with scuba gear and use the metal detector." },
    ],
    related: [L.uniqueWeapons, L.ghostShip, L.explosives, L.gunStores, L.weapons, L.hamlet, L.bobcatKeyMap, L.scuba, L.stealth],
    sources: meleeWeaponsSources,
  },
  {
    slug: "equipment",
    title: "GTA 6 Equipment: All 12 Items and When You Unlock Them",
    heading: "All 12 equipment items",
    description:
      "All 12 pieces of equipment in GTA 6 and when you get them, from the binoculars in Gone Fishing to the Pry Bar, Cut-Off Tool and Snap Gun in Chapter 3. Unofficial.",
    keywords: ["GTA 6 equipment", "GTA 6 cut-off tool", "GTA 6 snap gun", "GTA 6 pry bar", "GTA 6 how to open SCOOP containers", "GTA 6 how to open locked doors", "GTA 6 how to open crates", "GTA 6 equipment list"],
    kind: "activity",
    answer: [
      "There are 12 pieces of equipment, and most of them come with the story. You can see them in the Equipment tab under Progress.",
      "Chapter 1: the Binoculars and Flashlight in Gone Fishing, the Duffel Bag for loot in Lab Fees, and the Metal Detector in Island Dreams. Headphones and masks are bought in stores once Gear Up lets you roam.",
      "Chapter 2: Moses gives you the Slim Jim, which opens locked cars without the alarm.",
      "Chapter 3: Meet the Heders gives you the Pry Bar for sealed wooden crates and the Cut-Off Tool for yellow SCOOP containers. Yasmani gives you the Snap Gun for his jewelry jobs after Boobie Time; it opens locked doors without the alarm. The Key Cloner comes in Steal The Zorrusso For Randy and the Dye Pack Jammer in Credit Check.",
      "To use the Cut-Off Tool, hold R2 or RT and keep the indicator in the highlighted part until the lock breaks.",
    ],
    facts: [
      { label: "Total", value: "12 items" },
      { label: "Chapter 1", value: "Binoculars, Flashlight, Duffel Bag, Metal Detector" },
      { label: "Buy", value: "Headphones and masks" },
      { label: "Chapter 2", value: "Slim Jim" },
      { label: "Chapter 3", value: "Pry Bar, Cut-Off Tool, Snap Gun, Key Cloner, Dye Pack Jammer" },
    ],
    faqs: [
      { question: "How many pieces of equipment are in GTA 6?", answer: "12: Binoculars, Flashlight, Duffel Bag, Headphones, Pry Bar, Masks, Metal Detector, Slim Jim, Snap Gun, Cut-Off Tool, Key Cloner and Dye Pack Jammer." },
      { question: "How do you get the Cut-Off Tool in GTA 6?", answer: "It comes in the Chapter 3 mission Meet the Heders. Use it on yellow SCOOP containers: hold R2 or RT and keep the indicator in the highlighted part." },
      { question: "How do you get the Snap Gun in GTA 6?", answer: "Yasmani gives it to you for his jewelry jobs, after the Chapter 3 mission Boobie Time. It opens locked doors without setting off the alarm." },
      { question: "How do you open wooden crates in GTA 6?", answer: "With the Pry Bar, which you get in the Chapter 3 mission Meet the Heders. It comes out by itself when you walk up to a sealed crate." },
    ],
    related: [L.meetTheHeders, L.boobieTime, L.slimJim, L.keyCloner, L.bankJobs, L.goneFishing, L.islandDreams, L.headphones, L.mask, L.loadout],
    sources: equipmentSources,
  },
  {
    slug: "wyman-cars",
    title: "GTA 6 Wyman Car Locations: Transgressor, Riata and Mamba GT",
    heading: "Wyman's classic cars",
    description:
      "Where to find the wrecks for Wyman's Classic Car Collection in GTA 6 (Ultimate Edition): 3 Transgressors, 3 Riatas and 4 Mamba GTs to scan with WAiNK. Unofficial.",
    keywords: ["GTA 6 Wyman", "GTA 6 Wyman car locations", "GTA 6 Transgressor locations", "GTA 6 Riata locations", "GTA 6 Mamba GT locations", "GTA 6 classic car collection", "GTA 6 Ultimate Edition cars"],
    image: WYMAN_CARS,
    imageAlt: "Wyman's Classic Car Collection, official Rockstar image",
    kind: "vehicle",
    answer: [
      "Wyman's Classic Car Collection is Ultimate Edition content. It starts in Chapter 2: after Thrillbillies, pick up the '67 Dominator from Paradise Garage in Watson Bay, and Wyman texts you about the first car. Track it on the map under Exploration, Find Cars for Wyman.",
      "Scan each wreck with the WAiNK app: hold Up on the D-pad, then press R1 or RB. After the last scan, Wyman asks for $1,500 through BuckMe. Pay it, then collect the car at his scrapyard.",
      "'67 Transgressor, all in Port Gellhorn: in the trailer park just north of Sarena's Bargain Store; in the open garage behind the blue house with a metal sunflower in the yard, opposite the Kolt & Associates stash house; and behind Dirt Merchants at the south tip of town, down the dirt track to the back fence.",
      "'70 Riata, in the Keys: under a stilt house in Key Lento near the police; under a house at the end of a road near the Xero Gas station in Southwind; and behind the abandoned gas station just north of Grassrivers Cafe & Deli in Shoeless Keys.",
      "'64 Mamba GT: in a farmhouse garage north of Leonida State Prison; in a garage down the alley beside the Xero Gas station in Ambrosia, next to a big blue garage door; half sunk in the pond just east of the Thrillbilly Mud Club dirt track; and under a collapsed bridge on the north coast near Bonanza and Buck Creek Country Store.",
      "Register each car at a Pay 'n' Spray for $100 to keep it in your garage. If you don't, it goes back to Wyman's scrapyard, so you can't lose it. More cars follow after the Mamba GT.",
    ],
    facts: [
      { label: "Edition", value: "Ultimate Edition" },
      { label: "Starts", value: "Chapter 2, after the '67 Dominator" },
      { label: "Wrecks to scan", value: "Transgressor 3, Riata 3, Mamba GT 4" },
      { label: "Wyman's fee", value: "$1,500 per car, through BuckMe" },
      { label: "Keep it", value: "Register at Pay 'n' Spray, $100" },
    ],
    faqs: [
      { question: "How do you start Wyman's car collection in GTA 6?", answer: "You need the Ultimate Edition. In Chapter 2, after Thrillbillies, collect the '67 Dominator from Paradise Garage in Watson Bay. Wyman then texts you about the first car." },
      { question: "Where are the Transgressor locations in GTA 6?", answer: "All three are in Port Gellhorn: the trailer park north of Sarena's Bargain Store, the garage behind the blue house with a metal sunflower opposite the Kolt & Associates stash house, and behind Dirt Merchants." },
      { question: "Where are the Riata locations in GTA 6?", answer: "Under a stilt house in Key Lento near the police, under a house at the end of a road near the Xero Gas station in Southwind, and behind the abandoned gas station north of Grassrivers Cafe & Deli." },
      { question: "Where are the Mamba GT locations in GTA 6?", answer: "A farmhouse garage north of Leonida State Prison, a garage in an alley by the Xero Gas station in Ambrosia, the pond east of the Thrillbilly Mud Club dirt track, and a collapsed bridge on the north coast near Bonanza." },
      { question: "How much does Wyman charge in GTA 6?", answer: "$1,500 per car, paid through BuckMe once every wreck for that car is scanned. Registering the car at a Pay 'n' Spray costs another $100." },
    ],
    related: [L.ultimateEdition, L.wymanChar, L.paradiseGarage, L.wainkScans, L.buckMe, L.register, L.thrillbillies, L.portGellhornMap, L.southwindMap, L.ambrosiaMap, L.paradiseGarageMap],
    sources: wymanCarsSources,
  },
  {
    slug: "arthur-morgan-hat",
    title: "GTA 6 Arthur Morgan Hat Location: The Cowboy Hat Yard Sale",
    heading: "Arthur Morgan hat",
    description:
      "Where to find the Arthur Morgan hat in GTA 6: a yard sale in southern Port Gellhorn sells the Genuine Cowboy Hat, sitting on a guitar case by the couch. Unofficial.",
    keywords: ["GTA 6 Arthur Morgan hat", "GTA 6 cowboy hat", "GTA 6 Genuine Cowboy Hat", "GTA 6 Red Dead hat", "GTA 6 yard sale", "GTA 6 RDR2 easter egg"],
    kind: "clothing",
    answer: [
      "Drive to the south of Port Gellhorn and follow the roadside Yard Sale signs with balloons. The sale is in a small neighbourhood north-west of the Dirt Merchants shop.",
      "Walk to the couch at the back of the driveway. The hat sits on a guitar case there. Buy it from the seller and it stays in your wardrobe.",
      "The game calls it the Genuine Cowboy Hat, but it looks just like Arthur Morgan's hat from Red Dead Redemption 2. It's cheap, though the price can differ between games.",
      "Port Gellhorn opens up in Chapter 2, so that's when you can grab it.",
    ],
    facts: [
      { label: "In-game name", value: "Genuine Cowboy Hat" },
      { label: "Where", value: "Yard sale, southern Port Gellhorn" },
      { label: "Spot", value: "On a guitar case, on the couch" },
      { label: "From", value: "Chapter 2" },
    ],
    faqs: [
      { question: "Where is the Arthur Morgan hat in GTA 6?", answer: "At a yard sale in southern Port Gellhorn, north-west of Dirt Merchants. Follow the Yard Sale signs; the hat is on a guitar case on the couch at the back." },
      { question: "Is it really Arthur Morgan's hat?", answer: "The game calls it the Genuine Cowboy Hat. It looks just like Arthur Morgan's hat from Red Dead Redemption 2, but the game doesn't say it was his." },
      { question: "How much is the cowboy hat in GTA 6?", answer: "It's cheap, but players have seen different prices, so it may change between games." },
    ],
    related: [L.portGellhornMap, L.easterEggs, L.clothes, L.clothingHub, L.safeCodes, L.payNSprayGellhornMap],
    sources: cowboyHatSources,
  },
  {
    slug: "final-flush",
    title: "GTA 6 The Final Flush: How to Get the Stamina Upgrade",
    heading: "The Final Flush stamina upgrade",
    description:
      "How to get a permanent stamina upgrade in GTA 6: scan a No Flusher poster, reply TRUTH, meet Dr. Merle at Frank's Waffles and finish The Final Flush. Unofficial.",
    keywords: ["GTA 6 stamina upgrade", "GTA 6 how to increase stamina", "GTA 6 The Final Flush", "GTA 6 No Flusher poster", "GTA 6 Dr. Merle", "GTA 6 Frank's Waffles"],
    kind: "mission",
    answer: [
      "The Final Flush is a Strangers & Freaks side mission you can do from Chapter 1. It ends with a permanent boost to your maximum stamina.",
      "Find a No Flusher poster with a QR code. They hang in and near public bathrooms, for example the men's toilet on Corsair Key, north-east of Key Lento, or the campground on the east side of Watson Bay. Scan it with the WAiNK app and reply TRUTH to the text.",
      "Meet Dr. Merle at Frank's Waffles in Tequesta, Vice City. If he isn't there, come back at night. Drive his van where he tells you, to a sewage plant, and use Defuse on the worker who stops at the gate.",
      "Inside, go up the stairs to the control panel, turn all three lights green and pull the lever to open the way down. Press the red button to flush Dr. Merle, then step into the chamber yourself. You wake up at home with more stamina.",
    ],
    facts: [
      { label: "Start", value: "Scan a No Flusher poster, reply TRUTH" },
      { label: "Meet", value: "Frank's Waffles, Tequesta" },
      { label: "From", value: "Chapter 1" },
      { label: "Reward", value: "Permanent stamina boost" },
    ],
    faqs: [
      { question: "How do you increase stamina permanently in GTA 6?", answer: "Finish The Final Flush. Scan a No Flusher poster, reply TRUTH, meet Dr. Merle at Frank's Waffles and see it through. Cardio training also raises stamina." },
      { question: "How do you start The Final Flush in GTA 6?", answer: "Scan a No Flusher poster with the WAiNK app, for example in the men's toilet on Corsair Key, then reply TRUTH to the text you get." },
      { question: "Where is Frank's Waffles in GTA 6?", answer: "In Tequesta, Vice City. Dr. Merle waits in a booth there; if he isn't around, come back at night." },
      { question: "Should you get in the chamber in The Final Flush?", answer: "Yes. After you flush Dr. Merle, step into the chamber yourself. You wake up at home with the stamina boost." },
    ],
    related: [L.characterStats, L.workout, L.wainkLocations, L.waink, L.tequestaMap, L.viceCity, L.swimming],
    sources: finalFlushSources,
  },
  {
    slug: "radio-stations-list",
    title: "GTA 6 Radio Stations List: Every Station, DJ and Host",
    heading: "Every radio station and host",
    description:
      "Every GTA 6 radio station and who hosts it: Weird Al on Vice City FM, Jeremy Irons on Kaleidoscope FM, Bad Bunny, Lana Del Rey, Keith Richards and more. Unofficial.",
    keywords: ["GTA 6 radio stations", "GTA 6 radio stations list", "GTA 6 radio hosts", "GTA 6 radio DJs", "GTA 6 Weird Al", "GTA 6 Jeremy Irons", "GTA 6 Vice City FM", "GTA 6 celebrity voices"],
    image: FLASH_FM,
    imageAlt: "Flash FM, official Rockstar art",
    kind: "radio",
    answer: [
      "Rockstar kept most of the radio hosts secret until launch. The game's credits name them all, and the list below gives each station's on-air DJs with the real person behind each voice.",
      "The biggest surprises: \"Weird Al\" Yankovic hosts Vice City FM's non-stop '80s as DJ Al, with Brigitte Nielsen as Madame Brigitte, and Jeremy Irons is DJ Dicky on Kaleidoscope FM, where singers from around the world cover pop classics.",
      "Music legends host too: Keith Richards and Buddy Guy on Gloriana Blues Radio, Lindsey Buckingham and Michael McDonald on V-Rock, Gloria and Emilio Estefan on Radio La Ola, and PinkPantheress and The Dare on Stockyard FM.",
      "There are two talk stations. Jason Sudeikis and Stavros Halkias play hosts on WKTT, and Anitta hosts The Wipe. Kodak Black hosts the hidden playlist The Sniper of La Perle, which you unlock by scanning posters.",
      "Listen in any vehicle, or on foot with headphones connected to Jason's or Lucia's phone.",
    ],
    facts: [
      { label: "AfroBank FM", value: "Burna (Burna Boy) and Palmsy (Palms Trax). African music" },
      { label: "Back Country Radio", value: "MW (Morgan Wallen), Delta Dawne (Lana Del Rey), Mud Dog Mike (Jeremy Dufrene). Country" },
      { label: "The Chamber 106.6", value: "DJ Kerry (Kerry King), DJ Tom (Tom Araya), Big Fan Brian (Brian Posehn). Metal" },
      { label: "CircoLoco Records Radio", value: "DJ Seth (Seth Troxler) and DJ Antonio (Antonio Carbonaro). Electronic" },
      { label: "Cocoteo FM", value: "El Martillo (Bad Bunny) and La Gata (RaiNao). Modern Latin" },
      { label: "Dirty South Classics", value: "Trick (Trick Daddy) and Trina. Southern rap" },
      { label: "Emotion 98.3", value: "Doug Van Dyke (Doug Stanhope). Soft rock" },
      { label: "Flash FM", value: "Robyn and Alex (Alex Consani). Pop" },
      { label: "Gloriana Blues Radio", value: "DJ Buddy (Buddy Guy) and DJ Keith (Keith Richards). Blues" },
      { label: "Honey FM", value: "Chilli and T-Boz of TLC. R&B. Craig Robinson hosts Honey FM: Liquid City" },
      { label: "Kaleidoscope FM", value: "DJ Dicky (Jeremy Irons). Pop covers from around the world" },
      { label: "Leonida Jazz Radio", value: "DJ Randy (Randy Brecker) and DJ Stanley (Stanley Clarke). Jazz" },
      { label: "Radio La Ola", value: "Gloria and Emilio Estefan. Classic Latin" },
      { label: "Radio On-U", value: "Adrian Sherwood. Reggae and dub" },
      { label: "Stockyard FM", value: "Victoria (PinkPantheress) and Harrison (The Dare). Electronic and indie" },
      { label: "Symphony FM", value: "Yuja (Yuja Wang). Classical" },
      { label: "V-Rock", value: "The Buck (Lindsey Buckingham) and Skipper McD (Michael McDonald). Classic rock" },
      { label: "Vice City FM", value: "DJ Al (\"Weird Al\" Yankovic) and Madame Brigitte (Brigitte Nielsen). '80s" },
      { label: "Vice City Rap Radio", value: "DJ JT (JT) and DJ Stevie (DJ Stevie J). Hip-hop. Early AF with Charlamagne tha God and Ivy Rivera" },
      { label: "Worldwide FM", value: "Gilles Peterson. Jazz, funk and soul" },
      { label: "WKTT (talk)", value: "Richard Bastion (Jason Sudeikis) and Dominic \"The Brick\" Brizzolato (Stavros Halkias)" },
      { label: "The Wipe (talk)", value: "Anitta" },
    ],
    faqs: [
      { question: "What radio stations are in GTA 6?", answer: "AfroBank FM, Back Country Radio, The Chamber 106.6, CircoLoco Records Radio, Cocoteo FM, Dirty South Classics, Emotion 98.3, Flash FM, Gloriana Blues Radio, Honey FM, Kaleidoscope FM, Leonida Jazz Radio, Radio La Ola, Radio On-U, Stockyard FM, Symphony FM, V-Rock, Vice City FM, Vice City Rap Radio and Worldwide FM, plus the talk stations WKTT and The Wipe." },
      { question: "Is Weird Al in GTA 6?", answer: "Yes. \"Weird Al\" Yankovic hosts Vice City FM, the '80s station, as DJ Al, alongside Brigitte Nielsen as Madame Brigitte." },
      { question: "Who is DJ Dicky in GTA 6?", answer: "Jeremy Irons. He hosts Kaleidoscope FM, where singers from around the world cover pop classics." },
      { question: "Who hosts Back Country Radio in GTA 6?", answer: "MW, voiced by Morgan Wallen, and Delta Dawne, voiced by Lana Del Rey. Her husband Jeremy Dufrene calls in as Mud Dog Mike." },
      { question: "Who hosts V-Rock in GTA 6?", answer: "Lindsey Buckingham as The Buck and Michael McDonald as Skipper McD. It plays classic rock." },
      { question: "Can you listen to the radio on foot in GTA 6?", answer: "Yes. Connect headphones to Jason's or Lucia's phone and the radio and podcasts play on foot." },
    ],
    related: [L.radioHub, L.radio, L.headphones, L.uniquePlaylists, L.podcasts, L.easterEggs],
    sources: radioListSources,
  },
  {
    slug: "hyde-island",
    title: "GTA 6 Hyde Island Hunt: How to Get the Island Poacher FF-50 Sniper",
    heading: "Hyde Island hunt and the Island Poacher FF-50",
    description:
      "How to trigger the GTA 6 Hyde Island hunt, the Saw and Hunger Games style secret, survive the hunter and take his unique Island Poacher FF-50 sniper rifle. Unofficial.",
    keywords: ["GTA 6 Hyde Island", "GTA 6 Island Poacher FF-50", "GTA 6 Hunger Games easter egg", "GTA 6 Saw easter egg", "GTA 6 hunter island", "GTA 6 unique sniper rifle", "GTA 6 Manhunt easter egg"],
    kind: "weapon",
    answer: [
      "Hyde Island is out at sea in the north of the map, with no road to it, so take a boat. Go on your own as Jason or Lucia, step ashore and walk around. After a while a tranquilizer dart hits you in the neck. There's no marker or mission to accept.",
      "You wake up in a shipping container with your weapons gone and an explosive collar on your neck. A voice on a TV explains the game, a countdown runs, and the doors open. A hunter with night-vision goggles, a sniper rifle and a dog comes after you. Don't try to swim off while the collar is on.",
      "Run to the lit shack ahead for a pistol with only two bullets, then on to the next lit shack for a shotgun and more ammo. Small lit stations along the way hold more. Stay in cover, let the hunter come close, then use Focus and hit him with the shotgun.",
      "When he's down, take the Island Poacher FF-50 from his body. It's a unique version of the FF-50 sniper. Then head to the boathouse on the west side of the island: your gear is on the boat there, along with a cash prize, and the boat is your way out.",
    ],
    facts: [
      { label: "Where", value: "Hyde Island, by boat" },
      { label: "Trigger", value: "Explore alone until a dart hits you" },
      { label: "Best weapon", value: "The shotgun in the second lit shack" },
      { label: "Reward", value: "Island Poacher FF-50 sniper and cash" },
      { label: "Exit", value: "Boathouse, west side" },
    ],
    faqs: [
      { question: "How do you start the Hyde Island hunt in GTA 6?", answer: "Take a boat to Hyde Island, go alone as Jason or Lucia, and walk around the shore. A tranquilizer dart knocks you out and you wake up in a shipping container." },
      { question: "Where is the Island Poacher FF-50 in GTA 6?", answer: "The hunter on Hyde Island carries it. Survive the hunt, take him down and pick the rifle up from his body." },
      { question: "What is the Hunger Games easter egg in GTA 6?", answer: "The Hyde Island hunt. You're kidnapped, fitted with an explosive collar and hunted by a man with night-vision goggles. Players compare it to Saw, The Hunger Games and Rockstar's own Manhunt." },
      { question: "How do you beat the Hyde Island hunter?", answer: "Grab the pistol and then the shotgun from the lit shacks, stay in cover, let him get close and use Focus to finish him with the shotgun." },
      { question: "How do you get your weapons back on Hyde Island?", answer: "After the hunter is dead, go to the boathouse on the west side. Your gear is on the boat, and the boat takes you off the island." },
    ],
    related: [L.uniqueWeapons, L.sniperRifle, L.focus, L.cover, L.boat, L.easterEggs, L.backrooms, L.kraken, L.mapHub],
    sources: hydeIslandSources,
  },
  {
    slug: "backrooms",
    title: "GTA 6 Backrooms Location: The Lake Tallaloko Container Trip",
    heading: "The Backrooms container",
    description:
      "Where to find the GTA 6 Backrooms: the container at the dig site east of Lake Tallaloko, north of Millport. Use the ??? item and follow the trip to the end. Unofficial.",
    keywords: ["GTA 6 Backrooms", "GTA 6 Backrooms location", "GTA 6 Lake Tallaloko container", "GTA 6 another dimension", "GTA 6 ??? item", "GTA 6 excavation site", "GTA 6 secret dimension"],
    kind: "location",
    answer: [
      "Drive north of Millport in Lummox County to the east side of Lake Tallaloko. Take the dirt road to a dig site with shipping containers and crates. It opens up early in the story.",
      "Walk into the open orange container. By day a few people drink outside it; ignore them. Interact with the box on the table marked \"???\" and your character is pulled into a Backrooms-style maze.",
      "Every exit leads deeper in. Climb over the floating containers and logs to the top, keep going through the hallways, then drop into the water and swim down toward the light. Watch your air.",
      "Keep following the light through the strange rooms that come after. When the prompt to jump down appears, take it to end the trip. Back outside, a lot of in-game time has passed.",
    ],
    facts: [
      { label: "Where", value: "Dig site, east side of Lake Tallaloko" },
      { label: "Nearest town", value: "Millport, to the south" },
      { label: "Start", value: "The ??? box in the orange container" },
      { label: "End", value: "Take the jump-down prompt" },
    ],
    faqs: [
      { question: "Where is the Backrooms in GTA 6?", answer: "In a container at a dig site on the east side of Lake Tallaloko, north of Millport in Lummox County. Interact with the ??? box on the table inside." },
      { question: "How do you get out of the Backrooms in GTA 6?", answer: "Keep moving forward: climb the containers to the top, swim down toward the light in the flooded part, and take the jump-down prompt at the end." },
      { question: "What does the ??? item do in GTA 6?", answer: "It starts the Backrooms trip. Your character uses it and wakes up in a maze of containers and hallways that you have to get through." },
      { question: "Does time pass in the Backrooms?", answer: "Yes. When you walk out of the container, a lot of in-game time has gone by." },
    ],
    related: [L.millportMap, L.easterEggs, L.kraken, L.hydeIsland, L.swimming, L.climbing, L.skipTime, L.ufo],
    sources: backroomsSources,
  },
  {
    slug: "kraken",
    title: "GTA 6 Kraken Location: Where to Find the Sea Monster",
    heading: "Where to find the Kraken",
    description:
      "Where to find the Kraken in GTA 6: dive into the deep water south-east of Gloriana Key and look for a sunken ship with giant tentacles wrapped around it. Unofficial.",
    keywords: ["GTA 6 Kraken", "GTA 6 Kraken location", "GTA 6 sea monster", "GTA 6 underwater easter egg", "GTA 6 Gloriana Key", "GTA 6 sunken ship"],
    kind: "location",
    answer: [
      "The Kraken is on the seabed south-east of Gloriana Key. Find Gloriana Key on your map, then take a boat out into the deep open water south-east of it.",
      "Put on scuba gear before you jump in, because it's a long way down. Dive to the bottom and look for a large sunken ship: the Kraken's giant tentacles are wrapped around it.",
      "It isn't marked on the map and isn't part of a mission. It's a giant figure, not a living monster, so it won't attack. Sharks swim in the area, though.",
    ],
    facts: [
      { label: "Where", value: "Seabed south-east of Gloriana Key" },
      { label: "Look for", value: "A sunken ship with tentacles around it" },
      { label: "You need", value: "A boat and scuba gear" },
      { label: "Marked?", value: "No" },
    ],
    faqs: [
      { question: "Is there a Kraken in GTA 6?", answer: "Yes, as an underwater Easter egg. A giant Kraken is wrapped around a sunken ship on the seabed south-east of Gloriana Key." },
      { question: "Where is the Kraken in GTA 6?", answer: "In deep water south-east of Gloriana Key. Take a boat out, dive with scuba gear and look for the shipwreck on the seabed." },
      { question: "Can the Kraken attack you in GTA 6?", answer: "No. It's a giant figure, not a living creature. Watch out for sharks around it instead." },
      { question: "Do you need scuba gear to see the Kraken?", answer: "Yes. The wreck sits deep below the surface, so wear scuba gear to have enough air." },
    ],
    related: [L.scuba, L.swimming, L.boat, L.shipwrecks, L.treasureDiving, L.shark, L.easterEggs, L.hydeIsland, L.mapHub],
    sources: krakenSources,
  },
  {
    slug: "marbelle-hotel",
    title: "GTA 6 Marbelle Hotel Safe Code (955214) and Silent Hill Easter Egg",
    heading: "Marbelle Hotel safe code",
    description:
      "The GTA 6 Marbelle Hotel safe code is 955214. Where the haunted Silent Hill hotel is in Crosstown, how to trigger the fog and what's in the safe. Unofficial.",
    keywords: ["GTA 6 Marbelle Hotel safe code", "GTA 6 955214", "GTA 6 Silent Hill easter egg", "GTA 6 haunted hotel", "GTA 6 Marbelle Hotel", "GTA 6 fog easter egg", "GTA 6 Crowex Ambassador watch", "GTA 6 Crosstown safe"],
    kind: "location",
    answer: [
      "The Marbelle Hotel safe code is 955214. The hotel is a rundown, boarded-up building in south Crosstown, Vice City, near the NINE1NINE club and a block east of Pawn & Gun – Crosstown. The front door is locked, so go round the back and use the unlocked door.",
      "The safe is on the ground floor, but the code is upstairs. Climb the stairs until a door opens by itself, go through it and take the small staircase towards the roof. The lights go out, red symbols cover the walls and ceiling, whispers start and thick fog rolls over the area. Nothing attacks you.",
      "When the roof door opens, step outside and pick up the Old Note on the ground. The code 955214 is circled on it. If the roof door stays locked, go back down and climb up again.",
      "Head back down and open the safe for cash and the Crowex Ambassador \"Breakfast\" watch, which Jason or Lucia can wear. Opening the safe clears the fog. Before you go, take the Ratface comic card from the cabinet opposite the stairs.",
    ],
    facts: [
      { label: "Safe code", value: "955214" },
      { label: "Where", value: "South Crosstown, Vice City" },
      { label: "Way in", value: "The back door" },
      { label: "In the safe", value: "Cash and the Crowex Ambassador \"Breakfast\" watch" },
      { label: "Also inside", value: "A Ratface comic card" },
      { label: "Fog", value: "Clears when you open the safe" },
    ],
    faqs: [
      { question: "What is the Marbelle Hotel safe code in GTA 6?", answer: "955214. It's circled on the Old Note on the roof, which you reach after the haunting on the stairs. You can type it straight in if you already know it." },
      { question: "Where is the Silent Hill hotel in GTA 6?", answer: "It's the Marbelle Hotel in south Crosstown, Vice City, near NINE1NINE. The front is locked, so use the back door." },
      { question: "What's in the Marbelle Hotel safe in GTA 6?", answer: "Cash and the Crowex Ambassador \"Breakfast\" watch, which Jason or Lucia can wear." },
      { question: "How do you get rid of the fog in GTA 6?", answer: "Open the safe on the Marbelle Hotel's ground floor. Leaving the area, or switching to your partner somewhere else, also clears it." },
      { question: "Is the Silent Hill hotel dangerous in GTA 6?", answer: "No. The lights go out and symbols and whispers fill the stairwell, but nothing attacks you." },
    ],
    related: [L.crosstownMap, L.safeCodes, L.easterEggs, L.ghostShip, L.collectibleCards, L.clothes, L.viceCity, L.ufo],
    sources: marbelleHotelSources,
  },
  {
    slug: "ghost-ship",
    title: "GTA 6 Ghost Ship Easter Egg: Lighthouse Ghosts and the Cursed Knife",
    heading: "Ghost ship and Cursed Knife",
    description:
      "How to see the GTA 6 ghost ship: the haunted St. Lucia Lighthouse off Millport, the keeper's logbook, the Cursed Knife in the wreck and the 1:30 AM ship. Unofficial.",
    keywords: ["GTA 6 ghost ship", "GTA 6 Cursed Knife", "GTA 6 lighthouse ghost", "GTA 6 St. Lucia Lighthouse", "GTA 6 Little Hardin Island", "GTA 6 ghost easter egg", "GTA 6 haunted lighthouse", "GTA 6 1:30 AM"],
    kind: "weapon",
    answer: [
      "It all happens at St. Lucia Lighthouse on Little Hardin Island, across the water from Millport on Leonida's east coast. Go at night: two ghostly keepers fight on the top balcony and one goes over the railing. Watch with binoculars, or climb up for a closer look.",
      "Break into the keeper's house next to the lighthouse and read the Old Logbook inside. It tells how the keeper Godfrey grew obsessed with a chest that washed ashore after a storm, how a ship appears off the coast at 1:30 AM, and how the keeper Frank took the chest back out to sea.",
      "Now find Frank's boat. Take the boat with scuba gear from the pier, head out off the island's east side and dive. Use the flashlight and the metal detector to find a small sunken wooden boat on the seabed. The Cursed Knife, a unique knife, is in it. It's very dark down there at night, so turn the brightness up.",
      "Then climb back to the top of the lighthouse around 1:30 AM and look out to sea. A glowing green ghost ship sits on the horizon. It's small, so zoom in with binoculars or your phone's camera. Missed it? Sleep and come back the next night.",
    ],
    facts: [
      { label: "Where", value: "St. Lucia Lighthouse, Little Hardin Island (off Millport)" },
      { label: "When", value: "At night. The ship shows at 1:30 AM" },
      { label: "Reward", value: "The Cursed Knife" },
      { label: "You need", value: "A boat and scuba gear" },
    ],
    faqs: [
      { question: "Where is the ghost ship in GTA 6?", answer: "Out at sea off St. Lucia Lighthouse on Little Hardin Island, across the water from Millport. Climb to the top of the lighthouse around 1:30 AM and look out to sea." },
      { question: "What time does the ghost ship appear in GTA 6?", answer: "At 1:30 AM. The keeper's logbook in the house next to the lighthouse gives the time. If you miss it, sleep and go back the next night." },
      { question: "Where is the Cursed Knife in GTA 6?", answer: "In a small sunken boat on the seabed off the east side of Little Hardin Island. Dive with scuba gear and use the metal detector to find it." },
      { question: "Is there a haunted lighthouse in GTA 6?", answer: "Yes. At night two ghostly keepers fight on the balcony of St. Lucia Lighthouse and one falls over the railing." },
    ],
    related: [L.millportMap, L.scuba, L.meleeWeapons, L.uniqueWeapons, L.easterEggs, L.kraken, L.marbelleHotel, L.skipTime, L.swimming],
    sources: ghostShipSources,
  },
  {
    slug: "1010-murals",
    title: "GTA 6 1010 Murals: All 5 Locations and the 1010 Cheetah (Code 1010)",
    heading: "1010 Murals and the 1010 Cheetah",
    description:
      "All 5 GTA 6 1010 Mural locations in Vice City and Ocean Beach, and how to unlock the 1010 Cheetah and the Southside Storage garage with code 1010. Unofficial.",
    keywords: ["GTA 6 1010 murals", "GTA 6 1010 Cheetah", "GTA 6 1010 mural locations", "GTA 6 Southside Storage", "GTA 6 garage code 1010", "GTA 6 unique car", "GTA 6 secret garage", "GTA 6 murals"],
    kind: "vehicle",
    answer: [
      "The 1010 Murals are 5 artworks in Vice City and Ocean Beach. Photograph each one with your phone's camera, the same way you scan WAiNK locations. They're their own list: they don't count toward the 100 WAiNK locations and aren't needed for 100%. After the first, track them under Progress > Collections > 1010 Murals.",
      "Three are on rooftops. Loophole Architecture is on the Parlor Apartments roof in Rockridge: take the lift up and photograph the round building on the west side. Compliance Theater is on that building's roof in Downtown: take the lift or land a helicopter, mind the security, climb the southern antenna and photograph the roof below. Extraction Service is on that building's roof in Downtown: take the lift and photograph the roof below from the north-west corner.",
      "Two are at street level. Privatized Pains Socialized Gains is painted under the parking garage south-east of Effluvia Bar in Ocean Beach. You Signed the Terms & Conditions is a painted train at the Crosstown Mule City Line stop: stand on the sidewalk south of the station and wait until the train is stopped there, or the photo won't count.",
      "Photograph all five and you get a clue to the prize: Southside Storage, a garage at the south tip of Salton just north of Slator Towing Inc. Enter 1010 on the keypad. The garage is yours to use and the 1010 Cheetah is inside. Register the car to keep it, or sell it.",
    ],
    facts: [
      { label: "Murals", value: "5" },
      { label: "Areas", value: "Rockridge, Downtown, Ocean Beach, Crosstown" },
      { label: "Reward", value: "The 1010 Cheetah and the Southside Storage garage" },
      { label: "Garage code", value: "1010" },
      { label: "Needed for 100%?", value: "No" },
    ],
    faqs: [
      { question: "How many 1010 Murals are in GTA 6?", answer: "5: Loophole Architecture in Rockridge, Compliance Theater and Extraction Service in Downtown, Privatized Pains Socialized Gains in Ocean Beach, and You Signed the Terms & Conditions in Crosstown." },
      { question: "What do you get for the 1010 Murals in GTA 6?", answer: "The 1010 Cheetah and the Southside Storage garage in Salton. Enter 1010 on the garage keypad. Register the car to keep it." },
      { question: "What is the Southside Storage code in GTA 6?", answer: "1010. The garage is at the south tip of Salton, just north of Slator Towing Inc." },
      { question: "Do the 1010 Murals count as WAiNK locations?", answer: "No. You photograph them the same way, but they're a separate list and don't count toward the 100 WAiNK locations or 100%." },
      { question: "Why won't the train mural count in GTA 6?", answer: "The painted train has to be stopped at the Crosstown Mule City Line station when you take the photo. Wait for it to pull in." },
    ],
    related: [L.redQueenDubsta, L.hiddenCars, L.wainkLocations, L.wainkScans, L.register, L.garages, L.downtownMap, L.oceanBeachMap, L.crosstownMap, L.saltonMap, L.safeCodes, L.vehiclesHub],
    sources: murals1010Sources,
  },
  {
    slug: "jet-ski-dog",
    title: "GTA 6 Jet Ski Dog: How to Find Cool Dog and Dog Island ($1,218)",
    heading: "Jet ski dog and Dog Island",
    description:
      "How to find the GTA 6 jet ski dog: swim in open water until Cool Dog picks you up, ride to Dog Island and play with the dogs for a wallet with $1,218. Unofficial.",
    keywords: ["GTA 6 jet ski dog", "GTA 6 Cool Dog", "GTA 6 Dog Island", "GTA 6 dog easter egg", "GTA 6 dog wallet", "GTA 6 easy money", "GTA 6 Gambit Bay"],
    kind: "animal",
    answer: [
      "Leave your boat and swim out into open water, away from other boats and islands. After a minute or a few, Cool Dog turns up riding a jet ski. Gambit Bay works well, and you can do it early in the game.",
      "Climb on the back. Cool Dog drives you to a small island where more dogs hang out, with toys like a frisbee and a football lying around.",
      "Play fetch, then praise and pet the dogs. Before long Cool Dog digs up a wallet with $1,218 in it. If it doesn't turn up, pet the dogs near the holes by the shore, next to the upside-down canoe.",
    ],
    facts: [
      { label: "Trigger", value: "Swim in open water" },
      { label: "Good spot", value: "Gambit Bay" },
      { label: "Reward", value: "A wallet with $1,218" },
      { label: "Takes", value: "A few minutes" },
    ],
    faqs: [
      { question: "How do you find the jet ski dog in GTA 6?", answer: "Swim in open water away from boats and islands. After a minute or a few, Cool Dog rides up on a jet ski. Climb on the back." },
      { question: "Where is Dog Island in GTA 6?", answer: "It's the small island Cool Dog takes you to on his jet ski after he picks you up at sea. Just stay on and let him drive." },
      { question: "How much money does the jet ski dog give you in GTA 6?", answer: "$1,218, in a wallet Cool Dog digs up after you play fetch and pet the dogs on the island." },
      { question: "Where is the best place to find the jet ski dog?", answer: "Gambit Bay. Leave your boat and swim away from other boats and islands, then wait." },
    ],
    related: [L.jetSki, L.swimming, L.boat, L.petAnimals, L.easterEggs, L.money, L.mapHub],
    sources: jetSkiDogSources,
  },
  {
    slug: "patch-notes",
    title: "GTA 6 Patch Notes: Update 01.002.002 Fixes and Download Size",
    heading: "Patch notes",
    description:
      "GTA 6 update 01.002.002 patch notes: crash, weather, autosave, phone call, wanted level, deadlift and fence bag fixes, plus the PS5 and Xbox download size. Unofficial.",
    keywords: ["GTA 6 patch notes", "GTA 6 update", "GTA 6 update 01.002.002", "GTA 6 update 1.0.2.2", "GTA 6 new update", "GTA 6 phone call bug", "GTA 6 autosave fix", "GTA 6 weather not changing"],
    kind: "activity",
    answer: [
      "The first update after launch is version 01.002.002 on PS5 and 1.0.2.2 on Xbox Series X|S. It came out on November 23, 2026 and rolled out in stages through the day, so it may take a while to show up.",
      "Rockstar's notes list seven fixes: crashes, weather that stayed the same for long stretches, autosaves that didn't save properly, phone calls that didn't come through (including calls that move the story on or unlock missions), a wanted level you couldn't lose, the gym deadlift bar you couldn't use, and partners not handing over bags to sell to fences.",
      "The download is 603.8 MB on PS5 and 1.6 GB on Xbox Series X|S.",
      "Stuck waiting for a call to start the next mission? Install the update first, then load your save. The notes don't say whether a missed call comes through on its own.",
    ],
    facts: [
      { label: "Version", value: "01.002.002 (Xbox 1.0.2.2)" },
      { label: "Released", value: "November 23, 2026" },
      { label: "PS5 size", value: "603.8 MB" },
      { label: "Xbox size", value: "1.6 GB" },
      { label: "Fixes", value: "7, all bug fixes" },
    ],
    faqs: [
      { question: "What does the new GTA 6 update fix?", answer: "Update 01.002.002 fixes crashes, weather that didn't change, autosaves, phone calls that didn't trigger, wanted levels you couldn't lose, the gym deadlift bar and partners not handing over bags to sell to fences." },
      { question: "How big is the GTA 6 update?", answer: "603.8 MB on PS5 and 1.6 GB on Xbox Series X|S." },
      { question: "Does the GTA 6 update fix the phone call bug?", answer: "Yes. It fixes several phone calls that didn't trigger, including ones that move the story on or unlock missions. Install it before you load your save again." },
      { question: "Why haven't I got the GTA 6 update yet?", answer: "It rolled out in stages through November 23, 2026, so it can take a while to appear. It downloads automatically once it's there." },
    ],
    related: [L.loseWanted, L.workout, L.gyms, L.save, L.fences, L.weather, L.callPartner, L.fileSize, L.platforms],
    sources: patchNotesSources,
  },
  {
    slug: "la-perle-garage",
    title: "GTA 6 La Perle Garage Code (92665), Laptop Password and Vanessa's Growler",
    heading: "La Perle garage code",
    description:
      "The GTA 6 La Perle garage code is 92665. The laptop password (Muffins, Queen, 15), where Auntie's Place is and how to get Vanessa's Pfister Growler. Unofficial.",
    keywords: ["GTA 6 La Perle garage code", "GTA 6 92665", "GTA 6 laptop password", "GTA 6 Muffins Queen 15", "GTA 6 Auntie's Place", "GTA 6 Vanessa's Growler", "GTA 6 Del Rio Boulevard Garage", "GTA 6 secret garage"],
    kind: "vehicle",
    answer: [
      "The La Perle garage code is 92665. It comes from the locked laptop in the bedroom of your Vice City apartment in Chapter 3. The password is Muffins, Queen, 15: pick the three words in that order.",
      "The clues are in the apartment. A framed tribute to a dog called Muffins sits on a table near the entrance. On the bedside table is a drawing of a dog wearing a crown (Queen), and the back of it says \"Class of '15\".",
      "Open the messages on the laptop and read the thread from Unknown. It points to a garage next to Auntie's Place in La Perle and gives the code 92665. Read it before you go, because the keypad only takes the code once you've seen it.",
      "Auntie's Place has no map icon, so head for Twa Ponya Tattoo or Aline's Thrift Store on Del Rio Boulevard in southern La Perle. Turn into the small parking lot by the closed Auntie's Place takeout. The grey garage with a pink bow painted beside the door is in the corner. Enter 92665 on the keypad.",
      "Inside is Vanessa's Pfister Growler, and the Del Rio Boulevard Garage is yours to keep as extra storage. If the car doesn't show as yours, register it at a Pay 'n' Spray. Do this before finishing Chapter 3, otherwise you won't be able to get the garage or Vanessa's Pfister Growler.",
    ],
    notice:
      "Do this before finishing Chapter 3, otherwise you won't be able to get the garage or Vanessa's Pfister Growler.",
    facts: [
      { label: "Garage code", value: "92665" },
      { label: "Laptop password", value: "Muffins, Queen, 15" },
      { label: "Where", value: "Del Rio Boulevard, southern La Perle" },
      { label: "Landmark", value: "The pink bow by the door" },
      { label: "Reward", value: "Vanessa's Pfister Growler and the garage" },
      { label: "When", value: "Before you finish Chapter 3" },
    ],
    faqs: [
      { question: "What is the La Perle garage code in GTA 6?", answer: "92665. It's in the messages from Unknown on the laptop in your Chapter 3 apartment. Read the message first, then enter the code on the keypad by the pink bow." },
      { question: "What is the laptop password in GTA 6?", answer: "Muffins, Queen, 15. Muffins is the dog in the framed tribute near the entrance, Queen is the crowned dog drawing on the bedside table, and 15 is from \"Class of '15\" on the back of it." },
      { question: "Where is Auntie's Place in GTA 6?", answer: "On Del Rio Boulevard in southern La Perle, Vice City, near Twa Ponya Tattoo and Aline's Thrift Store. It's a closed takeout with no map icon. The garage is in the corner of the parking lot beside it." },
      { question: "What's in the La Perle garage in GTA 6?", answer: "Vanessa's Pfister Growler. The Del Rio Boulevard Garage also becomes yours as extra car storage." },
      { question: "Can you miss the La Perle garage in GTA 6?", answer: "Yes. Do this before finishing Chapter 3, otherwise you won't be able to get the garage or Vanessa's Pfister Growler." },
      { question: "When do you have to get the La Perle garage in GTA 6?", answer: "Do this before finishing Chapter 3, otherwise you won't be able to get the garage or Vanessa's Pfister Growler." },
    ],
    related: [L.redQueenDubsta, L.hiddenCars, L.laPerleMap, L.garageCodes, L.garages, L.register, L.safeCodes, L.viceCity, L.payNSpray, L.vamos, L.murals1010],
    sources: laPerleGarageSources,
  },
  {
    slug: "declasse-vamos",
    title: "GTA 6 Declasse Vamos Garage Code (2727) and Location in Grayson",
    heading: "Declasse Vamos code",
    description:
      "The GTA 6 Declasse Vamos garage code is 2727. Where the Vamos for Moses is in Grayson, where the clue is in the trailer and how to get the car out. Unofficial.",
    keywords: ["GTA 6 Declasse Vamos code", "GTA 6 Vamos garage code", "GTA 6 2727", "GTA 6 Grayson garage", "GTA 6 Moses Vamos", "GTA 6 Moses car list", "GTA 6 74 Vamos"],
    kind: "vehicle",
    answer: [
      "The Declasse Vamos garage code is 2727, and it's the same in every game. The Vamos is one of the cars Moses asks for in Chapter 2, after you've brought him the first three.",
      "The car is locked in a standalone garage on the eastern edge of Grayson. A few armed people hang around the property, some asleep inside and some talking out back, so sneak in or clear the area first.",
      "The clue is a licence plate on the wall inside the trailer beside the garage, next to the window and above a man asleep in a chair. It reads 2727. You don't have to find it: you can type the code straight in.",
      "Enter 2727 on the keypad by the garage's side door, then press the button inside to raise the main door. Break into the Vamos and drive off fast, because the people on the property shoot at you. Moses pays about $4,100 for it in top condition.",
    ],
    facts: [
      { label: "Garage code", value: "2727" },
      { label: "Where", value: "Eastern edge of Grayson" },
      { label: "Clue", value: "Licence plate in the trailer" },
      { label: "For", value: "Moses, Chapter 2" },
      { label: "Pays", value: "About $4,100 in top condition" },
    ],
    faqs: [
      { question: "What is the Declasse Vamos code in GTA 6?", answer: "2727. Enter it on the keypad by the side door of the garage in Grayson, then press the button inside to open the main door." },
      { question: "Where is the Declasse Vamos in GTA 6?", answer: "In a locked standalone garage on the eastern edge of Grayson. It's one of Moses' Chapter 2 car requests." },
      { question: "Where is the Vamos garage clue in GTA 6?", answer: "On a licence plate on the wall of the trailer next to the garage, by the window above a sleeping man. It reads 2727." },
      { question: "How much does Moses pay for the Vamos in GTA 6?", answer: "About $4,100 if you bring it back in top condition." },
    ],
    related: [L.redQueenDubsta, L.hiddenCars, L.moses, L.sellMoses, L.garageCodes, L.slimJim, L.hotwire, L.stealth, L.portGellhornMap, L.laPerleGarage, L.mapHub],
    sources: vamosSources,
  },
  {
    slug: "garage-codes",
    title: "GTA 6 Garage Codes: Every Hidden Garage Code and the Car Inside",
    heading: "All garage codes",
    description:
      "Every GTA 6 garage code found so far: La Perle 92665 (Vanessa's Growler), Vamos 2727, Red Apple Orchard 360782 (Applesauce Bobcat), the Key Lento party house 092319 (Spiderweb Coquette) and Southside Storage 1010. Unofficial.",
    keywords: ["GTA 6 garage codes", "GTA 6 garage code", "GTA 6 hidden garage", "GTA 6 secret garage", "GTA 6 360782", "GTA 6 Applesauce Bobcat", "GTA 6 Red Apple Orchard garage", "GTA 6 92665", "GTA 6 2727", "GTA 6 092319", "GTA 6 party house garage", "GTA 6 Spiderweb Coquette", "GTA 6 Father Scrumpy"],
    kind: "garage",
    answer: [
      "Garage codes are fixed, so they're the same in every game, unlike store and bank safes. You can type a code straight in without finding the clue first.",
      "92665, La Perle: the garage beside Auntie's Place on Del Rio Boulevard, from the laptop in your Chapter 3 apartment. Inside is Vanessa's Pfister Growler, and the garage becomes yours. Do this before finishing Chapter 3, otherwise you won't be able to get the garage or Vanessa's Pfister Growler.",
      "360782, Father Scrumpy's Red Apple Orchard, west of Manifest Canyon in Kelly County: look for the giant apple on a truck by the road. The locked farm garage holds the Declasse Applesauce Bobcat, a customised '55 Bobcat pickup in red and white. The clue is a ManlyGaze magazine in the loft of the big red barn: climb the blue tractor onto the roof and drop through the opening. Issue 36, dated July 1982, gives 360782.",
      "092319, south-east Key Lento: the party house garage holds the Invetero Spiderweb Coquette, a unique classic Invetero with a spiderweb finish. You can reach it in Chapter 1.",
      "2727, Grayson: the garage with the Declasse Vamos that Moses asks for in Chapter 2. 1010, Southside Storage in Salton: the garage with the 1010 Cheetah, after you photograph the five 1010 Murals.",
      "The Red Queen Dubsta is the hidden car with no keypad. It is the ruby gold Benefactor Dubsta in a locked garage at the south-shore mansion in Leaf Links. Climb the gate wall, finish the garage-door minigame, then lockpick it or clone the key and drive it out.",
    ],
    facts: [
      { label: "La Perle", value: "92665. Do this before finishing Chapter 3, otherwise you won't be able to get the garage or Vanessa's Pfister Growler." },
      { label: "Red Apple Orchard", value: "360782, Applesauce Bobcat (ManlyGaze issue 36, July 1982)" },
      { label: "Party house", value: "092319, Invetero Spiderweb Coquette (south-east Key Lento)" },
      { label: "Grayson", value: "2727, Declasse Vamos (for Moses)" },
      { label: "Southside Storage", value: "1010, 1010 Cheetah" },
      { label: "Same in every game?", value: "Yes" },
    ],
    faqs: [
      { question: "What are the garage codes in GTA 6?", answer: "92665 for the La Perle garage (Vanessa's Growler), 360782 for the Red Apple Orchard garage (Applesauce Bobcat), 092319 for the Key Lento party house (Invetero Spiderweb Coquette), 2727 for the Vamos garage in Grayson and 1010 for Southside Storage in Salton (1010 Cheetah)." },
      { question: "What is the Red Apple Orchard garage code in GTA 6?", answer: "360782. The orchard is west of Manifest Canyon in Kelly County, and the garage holds the Declasse Applesauce Bobcat." },
      { question: "Where is the Applesauce Bobcat in GTA 6?", answer: "In the locked garage at Father Scrumpy's Red Apple Orchard, west of Manifest Canyon in Kelly County. The code is 360782." },
      { question: "Are GTA 6 garage codes the same for everyone?", answer: "Yes. Garage codes are fixed. Only store, bank and jewelry safes change from game to game." },
      { question: "What is the party house garage code in GTA 6?", answer: "092319. The house is in the south-east corner of Key Lento, and the garage holds the Invetero Spiderweb Coquette." },
    ],
    related: [L.redQueenDubsta, L.hiddenCars, L.laPerleGarage, L.vamos, L.murals1010, L.safeCodes, L.garages, L.register, L.laPerleMap, L.saltonMap, L.fastFurious, L.vehiclesHub, L.partyHouseGarage, L.redAppleOrchard],
    sources: [...garageCodesSources, ...partyHouseSources, ...redAppleOrchardSources],
  },
  {
    slug: "freddie-gibbs",
    title: "GTA 6 Freddie Gibbs: Where to Find the Prepper Bunker and Get Inside",
    heading: "Freddie Gibbs' bunker",
    description:
      "Where to find Freddie Gibbs in GTA 6: the prepper compound in North Leonard County, how to get past the fence, mines and drones twice, and what staying gets you. Unofficial.",
    keywords: ["GTA 6 Freddie Gibbs", "GTA 6 Freddie Gibbs location", "GTA 6 prepper bunker", "GTA 6 doomsday compound", "GTA 6 prepper outpost", "GTA 6 stay or leave Freddie", "GTA 6 bunker"],
    kind: "character",
    answer: [
      "Rapper Freddie Gibbs plays Freddie, a doomsday prepper, in an optional encounter. His compound is in the west of North Leonard County, about halfway up, on the north shore of Lake Leonida. Snapmatic posts about a fortified outpost point you to it, and it's hard to miss once you're nearby.",
      "First visit: don't touch the electric fence. Climb the tower that stands outside the fence and jump onto the barn roof inside. Watch the ground for landmines, which beep faster as you get close, and shoot down the drones. Focus mode highlights the mines and gives you time to shoot the drones, and the pipes and cables are a safe path. Reach the bunker door and Freddie tells you to come back after he upgrades his defences. He adds you as a contact and turns off the mines so you can walk out of the gate.",
      "A few in-game days later he calls you back, and the tower trick no longer works. Take the bulldozer on the north side, drive it along the east fence to the gap in the top, climb onto it and jump over. Another way: park the tractor and trailer at the fence and lift the trailer with the bulldozer to make a ramp. Get past the mines and drones to the door again.",
      "This time Freddie lets you in. His bunker is also where he records his podcast. A hurricane warning comes on the news and you choose to stay or leave. Staying gets you his own car, but several in-game days pass and your relationship with your partner drops a little. You also get cash, though the amount reported differs.",
    ],
    facts: [
      { label: "Where", value: "North Leonard County, Lake Leonida's north shore" },
      { label: "Visits", value: "Two" },
      { label: "Defences", value: "Electric fence, landmines, drones" },
      { label: "Stay reward", value: "Freddie's car, plus cash" },
      { label: "Downside", value: "Partner relationship drops a little" },
    ],
    faqs: [
      { question: "Where is Freddie Gibbs in GTA 6?", answer: "In a fortified prepper compound in the west of North Leonard County, on the north shore of Lake Leonida. Snapmatic posts about the outpost point you there." },
      { question: "How do you get into Freddie's compound in GTA 6?", answer: "Climb the tower outside the fence and jump onto the barn roof, then avoid the mines and shoot the drones on the way to the bunker door. On the second visit, use the bulldozer at the east fence to jump over." },
      { question: "Should you stay with Freddie in GTA 6?", answer: "Staying gets you Freddie's own car and some cash. The catch is that several in-game days pass and your partner relationship drops a little." },
      { question: "Why won't Freddie let me in GTA 6?", answer: "The first time you reach the door he sends you away. Wait a few in-game days for his call, then break in again with the bulldozer." },
    ],
    related: [L.lakeLeonidaMap, L.easterEggs, L.focus, L.relationship, L.register, L.usePhone, L.characters, L.bigfoot, L.ufo],
    sources: freddieGibbsSources,
  },
  {
    slug: "black-eagle-kalinga",
    title: "GTA 6 Black Eagle Warehouse Safe Code (031462) and Unique Kalinga",
    heading: "Black Eagle safe code",
    description:
      "The GTA 6 Black Eagle warehouse codes: office door 789987 and safe 031462. Where the warehouse is in Balsero and how to get the unique Black Eagle Import Kalinga. Unofficial.",
    keywords: ["GTA 6 Black Eagle safe code", "GTA 6 Black Eagle door code", "GTA 6 031462", "GTA 6 789987", "GTA 6 Black Eagle Import Kalinga", "GTA 6 Kalinga", "GTA 6 unique pistol", "GTA 6 Black Eagle warehouse"],
    kind: "weapon",
    answer: [
      "The Black Eagle warehouse is next to the Black Eagle gun store in Balsero, north-west Vice City. The office door code is 789987 and the office safe code is 031462, with the leading zero. Both are fixed, so you can type them straight in.",
      "Go in through the loading bay, turn right and head for the locked office door. Enter 789987 on the keypad beside it.",
      "The safe is in the office, and its code is on the office computer if you want to find it yourself. Enter 031462.",
      "Inside is the Black Eagle Import Kalinga, a unique version of the Kalinga .50 pistol: seven rounds of .50 Magnum, semi-automatic. Like other unique weapons, it stays yours once you pick it up.",
    ],
    facts: [
      { label: "Door code", value: "789987" },
      { label: "Safe code", value: "031462" },
      { label: "Where", value: "Black Eagle warehouse, Balsero" },
      { label: "Reward", value: "Black Eagle Import Kalinga" },
      { label: "Ammo", value: ".50 Magnum, 7 rounds" },
    ],
    faqs: [
      { question: "What is the Black Eagle safe code in GTA 6?", answer: "031462, with the leading zero. The safe is in the office of the Black Eagle warehouse in Balsero, and the code is on the office computer." },
      { question: "What is the Black Eagle door code in GTA 6?", answer: "789987. It opens the locked office inside the warehouse, to the right of the loading bay." },
      { question: "Where is the Black Eagle Import Kalinga in GTA 6?", answer: "In the office safe of the Black Eagle warehouse next to the Black Eagle gun store in Balsero, Vice City." },
      { question: "Is the Black Eagle Import Kalinga a unique weapon?", answer: "Yes. It's a unique version of the Kalinga .50 pistol, and it stays yours once you pick it up." },
    ],
    related: [L.balseroMap, L.uniqueWeapons, L.safeCodes, L.gunStores, L.weapons, L.silencedPistol, L.garageCodes, L.viceCity],
    sources: blackEagleSources,
  },
  {
    slug: "randys-wish-list",
    title: "GTA 6 Randy's Wish List: All 20 Cars and Where to Find Them",
    heading: "Randy's wish list",
    description:
      "Every car on Randy's wish list in GTA 6: all 20 names, the fixed spots for the Vitello, Furia, Gauntlet Hellfire, Infernus, Toros and Growler, plus the Mamba GT and Truffade Thrax jobs. Unofficial.",
    keywords: ["GTA 6 Randy's wish list", "GTA 6 Randy wish list cars", "GTA 6 Randy list locations", "GTA 6 wish list all cars", "GTA 6 Supply & Demand", "GTA 6 Mamba GT", "GTA 6 Truffade Thrax location", "GTA 6 Pegassi Vitello", "GTA 6 Piccia Furia"],
    kind: "vehicle",
    answer: [
      "Randy's wish list has 20 high-end cars. The first is the Granforma Zorrusso, which you deliver in the Chapter 3 story mission that gives you the key cloner. The other 19 are optional, and you need all of them for the Supply & Demand trophy.",
      "The 20 cars: Granforma Zorrusso, Pegassi Vitello, Pegassi Infernus, Pegassi Tempesta, Pegassi Toros, Piccia Furia, Bravado Gauntlet Hellfire, Bravado Banshee, Buckingham Windsor Drop, Buckingham Jubilee, Grotti Itali RSX, Grotti Carbonizzare, Pfister Growler, Pfister Neon, Benefactor Dubsta, Gallivanter Baller ST-D, Invetero Coquette D10, Ubermacht Cypher, Ascot Paragon and Ocelot Jugular.",
      "Randy marks some cars as purple jobs at fixed spots. Pegassi Vitello: in a villa garage on Flamingo Pkwy, Waning Sands, east of Belville. Piccia Furia: in the garage of a mansion on Palladia Ln, Peacock Estates. Bravado Gauntlet Hellfire: at the back of an M7 gang junkyard in Hamlet, east of Boone Speedway. Pegassi Infernus: Level 7 of the Crosstown Police Station car park. Pegassi Toros: outside the Pegassi Residences on Bayside Dr, Tequesta Retreat. Pfister Growler: a multi-storey car park on Fig St, or the roads of Capri.",
      "The rest spawn at random. The wealthy streets of Capri are the best place to look, as many listed cars sit outside the houses there. If you can't find one, save and reload to reshuffle the parked cars. A listed car counts wherever you steal it.",
      "Two extra jobs come on top of the 20. After several deliveries Randy asks for a Mamba GT from a guarded mansion in Leaf Links, Vice Beach: get the key from a bowl on the table behind the sofa in the main house (the Snap Gun opens the doors). Once every other car is in, he finds a Truffade Thrax at the Dalton Island Club. Take the ferry over, deal with the guards quietly, bring it back on the ferry and lose the police waiting on the other side.",
    ],
    facts: [
      { label: "Cars", value: "20, plus the Mamba GT and Truffade Thrax jobs" },
      { label: "Unlocks", value: "Chapter 3, with the key cloner" },
      { label: "Best area", value: "Capri's wealthy streets" },
      { label: "Trophy", value: "Supply & Demand" },
      { label: "Tip", value: "Repair dents before you deliver" },
    ],
    faqs: [
      { question: "How many cars are on Randy's wish list in GTA 6?", answer: "20. The first, the Granforma Zorrusso, comes with a Chapter 3 story mission. The Mamba GT and the Truffade Thrax are two extra jobs on top." },
      { question: "Where do Randy's wish list cars spawn in GTA 6?", answer: "Some are fixed jobs Randy marks on the map. The rest are random, and Capri's wealthy streets are the best place to look. Save and reload to reshuffle the parked cars." },
      { question: "Where is the Truffade Thrax for Randy in GTA 6?", answer: "At the Dalton Island Club. Randy finds it once you've delivered every other car. Take the ferry over, steal it quietly and lose the police after the ferry ride back." },
      { question: "Where is the Mamba GT key in GTA 6?", answer: "In a bowl on the table behind the sofa in the main house of the Leaf Links mansion in Vice Beach. Use the Snap Gun on the doors and keep out of sight of the guards." },
      { question: "Does damage lower Randy's pay in GTA 6?", answer: "Yes. Repair the car at the gas station across the street from Randy's before you hand it over." },
    ],
    related: [L.infernus, L.randy, L.keyCloner, L.carTrackers, L.zorrusso, L.thraxCar, L.hellfireCar, L.capriMap, L.waningSandsMap, L.peacockBayMap, L.hamletMap, L.tequestaMap, L.sellCars, L.repairCar],
    sources: randyWishListSources,
  },
  {
    slug: "pegassi-infernus",
    title: "GTA 6 Pegassi Infernus: Police Station Door Code (5270) for Randy",
    heading: "Pegassi Infernus",
    description:
      "How to steal the Pegassi Infernus for Randy in GTA 6: the Crosstown Police Station door code 5270, which level it's on and the stunt jump out of the car park. Unofficial.",
    keywords: ["GTA 6 Pegassi Infernus", "GTA 6 Infernus location", "GTA 6 police station code", "GTA 6 5270", "GTA 6 Crosstown Police Station", "GTA 6 Randy Infernus", "GTA 6 Infernus door code"],
    kind: "vehicle",
    answer: [
      "The Pegassi Infernus is the first supercar Randy asks for. It's locked in the car park of the Crosstown Police Station on NW 9th St, Crosstown, Vice City.",
      "Find the side door to the right of the guard booth. It's behind a couple of trees and easy to miss. The door code is 5270. Another way in: wait for a police car to leave and slip in through the gate.",
      "Sneak up the stairs to Level 7, where the Infernus is parked. If it isn't there, check the levels above. Open it with the key cloner.",
      "Drive up to the top floor, Level 9, and take the stunt jump off the roof to get out. The car has a tracker, so keep your speed up all the way to Randy. If it's damaged, repair it at the gas station across the street from Randy's first, as dents lower the pay.",
    ],
    facts: [
      { label: "Where", value: "Crosstown Police Station, NW 9th St" },
      { label: "Door code", value: "5270" },
      { label: "Level", value: "7" },
      { label: "Way out", value: "Stunt jump on the top floor" },
      { label: "Tool", value: "Key cloner" },
    ],
    faqs: [
      { question: "What is the police station code in GTA 6?", answer: "5270. It opens the side door to the right of the guard booth at the Crosstown Police Station, where Randy's Pegassi Infernus is parked." },
      { question: "Where is the Pegassi Infernus in GTA 6?", answer: "On Level 7 of the Crosstown Police Station car park on NW 9th St, Crosstown, Vice City." },
      { question: "How do you steal the Infernus without the cops in GTA 6?", answer: "Use the side door code 5270, sneak up the stairs, clone the key, then take the stunt jump off the top floor and keep your speed up so the tracker doesn't give you away." },
    ],
    related: [L.crosstownMap, L.randyList, L.randy, L.keyCloner, L.carTrackers, L.stuntJumps, L.stealth, L.loseWanted, L.repairCar],
    sources: infernusSources,
  },
  {
    slug: "halifax-statue",
    title: "GTA 6 Halifax: Should You Give Him the Statue? (Dubious Provenance)",
    heading: "Halifax statue choice",
    description:
      "Dubious Provenance in GTA 6: should you give Benedict Halifax the statue, trust him at the motel, and kill or spare him? What each choice changes and the missable rewards. Unofficial.",
    keywords: ["GTA 6 Halifax", "GTA 6 give statue to Halifax", "GTA 6 Dubious Provenance", "GTA 6 trust Halifax", "GTA 6 kill or spare Halifax", "GTA 6 Benedict Halifax", "GTA 6 Vapid Hustler", "GTA 6 Bobby Ambrose watch"],
    kind: "mission",
    answer: [
      "Dubious Provenance is an early Chapter 3 story mission. After Cal's visit to Boobie's Bayside apartment, pick up the statue from the closet (the statue Jason and Lucia took in Chapter 1). Evelyn Andrews' antiques store in Capri won't touch it, but art dealer Benedict Halifax follows you out and offers to have it appraised.",
      "Give him the statue. You get his Crowex Octane \"Bobby Ambrose\" watch as collateral, and the job carries on. He then dodges your calls for a few in-game days until Jason and Lucia go looking for him, so just play on.",
      "If you refuse, the job pauses and you later get an optional objective to call Halifax and hand it over. Do it before the end of Chapter 3, or the rest of the job and its rewards are gone for good. Reports differ on whether you still get the watch that way, so give it straight away to be sure.",
      "You meet him again at a motel and choose whether to trust him. Reports differ on which answer is quicker, so make a manual save first. At the end you can kill or spare him. Sparing him moves your criminal profile towards Professional, killing him towards Violent. Either way you can loot his storage for cash, jewelry and his Vapid '32 Hustler, which sells for $5,825 or costs $21,900 to register.",
    ],
    notice: "Missable: if you refuse the statue at first, call Halifax before the end of Chapter 3.",
    facts: [
      { label: "Mission", value: "Dubious Provenance, Chapter 3" },
      { label: "Best choice", value: "Give him the statue" },
      { label: "Watch", value: "Crowex Octane \"Bobby Ambrose\"" },
      { label: "Car", value: "Vapid '32 Hustler" },
      { label: "Spare him", value: "Criminal profile towards Professional" },
    ],
    faqs: [
      { question: "Should you give the statue to Halifax in GTA 6?", answer: "Yes. You get the Crowex Octane \"Bobby Ambrose\" watch and the job carries on. Refusing only pauses it, and you have to call him before the end of Chapter 3 to finish it." },
      { question: "Should you kill or spare Halifax in GTA 6?", answer: "Spare him if you want a Professional criminal profile. Killing him moves it towards Violent. You can loot his storage and take the Vapid '32 Hustler either way." },
      { question: "Is Dubious Provenance missable in GTA 6?", answer: "Yes, if you refuse the statue at first and never call Halifax back. Do it before Chapter 3 ends or you lose the rest of the job and its rewards." },
      { question: "Why won't Halifax answer in GTA 6?", answer: "He dodges your calls on purpose. Keep playing for a few in-game days and Jason and Lucia will go looking for him." },
    ],
    related: [L.dubiousProvenance, L.capriMap, L.criminalProfile, L.register, L.sellCars, L.save, L.missions, L.chapters],
    sources: halifaxSources,
  },
  {
    slug: "jasons-stash",
    title: "GTA 6 Jason's Stash: How to Get the $5,000 Rainy Day Fund Back",
    heading: "Jason's stash",
    description:
      "Can you go back to Jason's house in GTA 6? Yes: the $5,000 Rainy Day Fund survives under the bedroom floor in Key Lento. How to sneak in during Chapter 2, or walk in later. Unofficial.",
    keywords: ["GTA 6 Jason's stash", "GTA 6 Rainy Day Fund", "GTA 6 go back to Jason's house", "GTA 6 Key Lento house", "GTA 6 stash money", "GTA 6 burned house", "GTA 6 Dolores eggs"],
    kind: "money",
    answer: [
      "Yes, you can go back to Jason's burned house in Key Lento. The lockbox under the bedroom floorboards survived the fire, with Jason's $5,000 Rainy Day Fund and some photos inside. Cash you put in the stash yourself in Chapter 1 is gone.",
      "During Chapter 2 the house is watched by police, at the front and on the dock. Take a RydeMe to Chuck's Tackle and Shot or The Rusty Anchor nearby, put on a hat, sunglasses and a bandana, and sneak through the gardens to the house just north of Jason's.",
      "Swim across the small canal to the boat ramp by Jason's basketball hoop. Skip the stairs right in front of the ramp, as they're close to the police. Go round the north side and climb the other stairs, then open the floorboards in the bedroom.",
      "Or just wait. A few story missions into Chapter 3 the police leave, and you can drive up and walk straight in. The money doesn't go anywhere. While you're there, look under the stairs: Dolores the snake made it out and has a nest of eggs.",
    ],
    facts: [
      { label: "Cash", value: "$5,000 Rainy Day Fund" },
      { label: "Where", value: "Bedroom floorboards, Jason's house" },
      { label: "Chapter 2", value: "Sneak in past the police" },
      { label: "Later", value: "Walk in once the police leave in Chapter 3" },
      { label: "Missable", value: "No" },
    ],
    faqs: [
      { question: "Can you go back to Jason's house in GTA 6?", answer: "Yes. During Chapter 2 it's watched by police, so sneak in from the canal on the north side. A few missions into Chapter 3 the police leave and you can walk in." },
      { question: "Where is the Rainy Day Fund in GTA 6?", answer: "In the lockbox under the bedroom floorboards of Jason's burned house in Key Lento. It holds $5,000 and some photos." },
      { question: "Is the money in Jason's stash gone in GTA 6?", answer: "Your own deposits are gone, but Jason's $5,000 Rainy Day Fund survived and is yours to take." },
      { question: "Did Dolores survive the fire in GTA 6?", answer: "Yes. Look under the stairs of the burned house and you'll find her nest with eggs." },
    ],
    related: [L.jasonsPlaceMap, L.rustyAnchorMap, L.jasonsPlace, L.keyLento, L.snake, L.rydeMe, L.mask, L.swimming, L.bank],
    sources: jasonsStashSources,
  },
  {
    slug: "tommy-vercetti-shirt",
    title: "GTA 6 Tommy Vercetti Easter Egg: All 12 Substations, Shirt and Motorcycle",
    heading: "Tommy Vercetti's shirt",
    description:
      "How to get Tommy Vercetti's shirt and motorcycle in GTA 6: start at the Badger R&D radio tower, hit all 12 LPL substations in order, then take the Reactor 2 portal to the Malibu Club. Unofficial.",
    keywords: ["GTA 6 Tommy Vercetti shirt", "GTA 6 Tommy Vercetti easter egg", "GTA 6 Malibu Club", "GTA 6 Vice City easter egg", "GTA 6 LPL substations order", "GTA 6 Reactor 2 portal", "GTA 6 American Glory", "GTA 6 Angel motorcycle", "GTA 6 life is passing me by", "GTA 6 Kent Paul"],
    kind: "clothing",
    answer: [
      "The biggest Easter egg found so far sends you back to 2002's Vice City. Climb to the control room at the top of the Badger R&D radio tower in Key Lento, pull the lever, then press the button on the machine across the room. The TV flashes the old Malibu Club logo with a Vice City sound: the puzzle is now running.",
      "Next, visit 12 Leonida Power & Light (LPL) substations in a fixed order. The blue letters painted on them spell LIFE IS PASSING ME BY, Vice City's clock cheat. Each has three or four buttons or levers; use only the one with purple tape marked D, A, W or a dot (the PS2 Circle, Square, Triangle and L1 inputs of that cheat). Nothing confirms a correct switch until the very end.",
      "The order: 1. Downtown Vice City, under the highway just north of Tequesta (D). 2. Balsero (D). 3. North Key Lento, along the road (dot; opening the door sets off an alarm, so be quick). 4. Penmarch Isle at the north end of Vice Beach, on the coast north of the hospital (A). 5. North-west edge of Bayside by a construction site: the levers outside, don't go in (dot). 6. Central Port Gellhorn (lever A). 7. East Hamlet by the river (A). 8. The east side of the big Gloriana Key plant (A). 9. West Hamlet, behind the station by the picnic tables (dot lever). 10. The southern tip of Port Gellhorn, on a hill: lever W under \"ME\". 11. South Hamlet: lever D under \"B\", right next to another lever. 12. Near Breakwater Quarry: lever W under the blue \"Y\".",
      "After the 12th switch a text arrives from an unknown number: \"U-235 REACTOR2 19-06\". Go to Reactor 2 in the middle of the LPL Turtle Head (T.H.) Power Station east of Hamlet between 7 PM and 6 AM, and pull the lever beside the purple portal. The plant is guarded and an alarm or a police chase stops the portal, so parachuting in from a helicopter is the cleanest way in.",
      "The portal drops you into a Malibu Club in blocky PS2-era graphics. Head upstairs to meet Kent Paul, then step through the portal he opens to get back to Leonida. Tommy's palm-print Hawaiian shirt is now in your wardrobe, and his chopper, the American Glory (fans call it the Angel, after the Vice City bike), is yours.",
    ],
    notice: "Don't fast travel or switch characters between substations: either one resets the puzzle back to the radio tower.",
    facts: [
      { label: "Start", value: "Badger R&D radio tower, Key Lento" },
      { label: "Steps", value: "12 LPL substations in order" },
      { label: "Switches", value: "D, D, dot, A, dot, A, A, A, dot, W, D, W" },
      { label: "Portal", value: "Reactor 2, T.H. Power Station, 7 PM to 6 AM" },
      { label: "Rewards", value: "Tommy's shirt and the American Glory motorcycle" },
      { label: "Best ride", value: "A helicopter or a fast motorbike" },
      { label: "When", value: "Plan on Chapter 3, when the whole map is open" },
    ],
    faqs: [
      { question: "How do you get Tommy Vercetti's shirt in GTA 6?", answer: "Turn on the TV at the top of the Badger R&D radio tower in Key Lento, use the marked switch at all 12 LPL substations in order, then go through the portal at Reactor 2 of the T.H. Power Station between 7 PM and 6 AM. Meet Kent Paul in the Malibu Club and come back to unlock the shirt and the motorcycle." },
      { question: "What is the LPL substation order in GTA 6?", answer: "Downtown Vice City, Balsero, north Key Lento, Penmarch Isle, Bayside, central Port Gellhorn, east Hamlet, Gloriana Key, west Hamlet, south Port Gellhorn, south Hamlet, then near Breakwater Quarry. The switches go D, D, dot, A, dot, A, A, A, dot, W, D, W." },
      { question: "What does U-235 REACTOR2 19-06 mean in GTA 6?", answer: "It's the text you get after the 12th substation. Go to Reactor 2 at the LPL Turtle Head Power Station east of Hamlet between 19:00 and 06:00, and the portal to the Malibu Club opens there." },
      { question: "What motorcycle do you get from the Tommy Vercetti Easter egg?", answer: "Tommy's chopper with star decals, the American Glory. Fans call it the Angel, the name of the bike in Vice City." },
      { question: "Why didn't the Tommy Vercetti Easter egg work?", answer: "Fast travel or a character switch resets it, and so does using the wrong switch. Start again at the radio tower. At the reactor, don't trip the alarm or bring the police, or the portal won't open." },
    ],
    related: [L.keyLento, L.downtownMap, L.balseroMap, L.portGellhornMap, L.hamletMap, L.helicopter, L.parachute, L.motorcycle, L.clothes, L.easterEggs],
    sources: vercettiSources,
  },
  {
    slug: "hellspawn-shotgun",
    title: "GTA 6 Satan Easter Egg: How to Get the Hellspawn Comshot 12 Shotgun",
    heading: "Satan and the Hellspawn shotgun",
    description:
      "Where to find Satan in GTA 6: the Hellhole garage in north Port Gellhorn between midnight and 4 AM, how to beat him, and the Hellspawn Comshot 12, max health and tattoo rewards. Unofficial.",
    keywords: ["GTA 6 Satan", "GTA 6 Hellspawn shotgun", "GTA 6 Hellspawn Comshot 12", "GTA 6 Satan easter egg", "GTA 6 hell event", "GTA 6 Beelzebub and Dave", "GTA 6 Welcome to the Hellhole", "GTA 6 Circles of Hell", "GTA 6 max health upgrade"],
    kind: "weapon",
    answer: [
      "From Chapter 2, go to the north side of Port Gellhorn between midnight and 4:00 AM. Look for a corner house with \"Welcome to the Hellhole\" sprayed on the wall. When the event is on, the garage door is open and two metalheads, Beelzebub and Dave, are drinking beer to loud metal. If it's shut, leave the area and come back another night.",
      "Walk in, talk to them and hang out; take the beer if you like. They're waiting for their friend Steve the Serpent, and when his van pulls up, follow them outside and climb into the back. You end up at a campfire in the woods with the group chanting around it.",
      "Walk up to the fire and hold L2/LT to stare into the flames. You wake up in Hell with a shotgun. Blast through the demons and portals to Satan's throne. To hurt him, kill the exploding demons that spawn in the arena: his health bar turns red for a short time, so unload on him then. Black goats charge in from the sides of the throne; dodge them or shoot them. Repeat until he falls.",
      "You come round on the ritual throne in the real world. The Hellspawn Comshot 12, a unique shotgun, is right at the throne, so pick it up before you leave. Beating Satan also gives you a permanent max health upgrade, a new tattoo design at the tattoo parlours and the Circles of Hell top.",
    ],
    facts: [
      { label: "Where", value: "\"Welcome to the Hellhole\" garage, north Port Gellhorn" },
      { label: "When", value: "Midnight to 4:00 AM, from Chapter 2" },
      { label: "Weak spot", value: "Kill the exploding demons, then shoot him while his bar is red" },
      { label: "Weapon", value: "Hellspawn Comshot 12 (unique)" },
      { label: "Also", value: "Max health upgrade, a tattoo design, the Circles of Hell top" },
    ],
    faqs: [
      { question: "Where is Satan in GTA 6?", answer: "Meet Beelzebub and Dave in the open garage of the \"Welcome to the Hellhole\" house in north Port Gellhorn between midnight and 4:00 AM. Ride in Steve's van to the campfire and hold L2/LT to stare into the fire to reach Hell." },
      { question: "How do you get the Hellspawn shotgun in GTA 6?", answer: "Beat Satan in the Hell event. When you wake up on the ritual throne, the Hellspawn Comshot 12 is right there. Pick it up before you leave." },
      { question: "How do you beat Satan in GTA 6?", answer: "Kill the exploding demons that appear in the arena. That turns his health bar red for a short time, so shoot him then. Dodge the black goats and repeat until he dies." },
      { question: "Why is the Hellhole garage closed in GTA 6?", answer: "The event only runs late at night, between midnight and 4:00 AM. If the door is shut, leave the area and come back. You also need to be in Chapter 2 or later." },
      { question: "What do you get for beating Satan in GTA 6?", answer: "The Hellspawn Comshot 12 shotgun, a permanent max health upgrade, a new tattoo design and the Circles of Hell top." },
    ],
    related: [L.portGellhornMap, L.comshot12, L.uniqueWeapons, L.shotgun, L.tattoos, L.characterStats, L.skipTime, L.easterEggs, L.marbelleHotel, L.backrooms],
    sources: hellspawnSources,
  },
  {
    slug: "alien-base",
    title: "GTA 6 Alien Base: UFO Dream House Location, Keypad Code and Rewards",
    heading: "The alien base",
    description:
      "GTA 6 UFO part 2: where the dream house is (South Point Airfield, south of Hamlet), how to get in, the keypad code, the light and door puzzle, and the permanent Health, Stamina and Focus boosts. Unofficial.",
    keywords: ["GTA 6 alien base", "GTA 6 UFO dream house", "GTA 6 UFO dream location", "GTA 6 South Point Airfield", "GTA 6 alien keypad code", "GTA 6 UFO part 2", "GTA 6 alien rescue", "GTA 6 milk puzzle", "GTA 6 UFO rewards"],
    kind: "activity",
    answer: [
      "This is the second half of the UFO story. Once you've been abducted, keep going to bed as the character the aliens took. After a few nights they dream of the ship: spin the planet Earth in the orb room to see a place in Leonida (a fenced, angular building by a tall radio tower), count the lines above the keypad for its code, then solve the light puzzle and the three doors.",
      "The code differs between games, so write yours down. In the light room, press the four buttons until every light shows the same colour, then pull the lever. Of the three doors, the middle one is full of radiation; take the bottle of milk from the left room and put it in the machine behind the right door. Then you wake up in bed.",
      "The place from the dream is the South Point Airfield in the Pelican Valley swamp, south of Hamlet and north of Gambit Bay, just off the main road north from Key Lento. Turn at the brown Grassrivers Pelican Valley sign. The gate stays locked: go round to the left and climb the fence where there's no barbed wire (or park a truck at the back and climb over). Your character says it's the place from the orb.",
      "Climb the ladder to the roof and drop through the open hatch. Enter your dream code on the keypad and take the elevator down. In the control room, play the tape if you like, set the lights again, pull the lever, then do the doors exactly as in the dream: skip the radiation room, fetch the milk from the left and load it into the capsule on the right. An alien is inside.",
      "Pick it up and move fast, as gas starts to fill the lab. Ride the elevator up and carry it outside. A UFO beams it home and deals with the agents who arrive to arrest you. As thanks, the aliens give you permanent boosts to Health, Stamina and Focus.",
    ],
    notice: "You need the first UFO abduction before the dream comes. Sleep as the character who was taken.",
    facts: [
      { label: "Where", value: "South Point Airfield, Pelican Valley, south of Hamlet" },
      { label: "Code", value: "The lines above the keypad in your dream (differs per game)" },
      { label: "Don't", value: "Go through the middle door: radiation" },
      { label: "Puzzle", value: "Milk from the left room into the machine on the right" },
      { label: "Way in", value: "Fence on the left, then the roof hatch" },
      { label: "Rewards", value: "Permanent Health, Stamina and Focus boosts" },
    ],
    faqs: [
      { question: "Where is the UFO dream house in GTA 6?", answer: "At the South Point Airfield in the Pelican Valley swamp, south of Hamlet and north of Gambit Bay. Turn at the brown Grassrivers Pelican Valley sign. Climb the fence on the left where there's no barbed wire, then use the roof hatch." },
      { question: "What is the alien keypad code in GTA 6?", answer: "It's the number of lines above the keypad in your UFO dream, and it differs between games. Players have reported 2431, 2134, 2341 and 2314, so use the one from your own dream." },
      { question: "How do you do the light puzzle in the GTA 6 alien base?", answer: "Press the four buttons until every light shows the same colour, then pull the lever. Some buttons change two lights at once. A reliable route is to turn all four lights to the first colour, then press the second and fourth buttons." },
      { question: "Which door do you take in the GTA 6 alien base?", answer: "Not the middle one, which is full of radiation. Take the bottle of milk from the left room and put it in the machine behind the right door." },
      { question: "What do you get for saving the alien in GTA 6?", answer: "Permanent boosts to Health, Stamina and Focus. The UFO also deals with the agents who turn up when you bring the alien outside." },
    ],
    related: [L.ufo, L.hamletMap, L.grassriversMap, L.grassrivers, L.characterStats, L.focus, L.bigfoot, L.easterEggs, L.climbing, L.skipTime],
    sources: alienBaseSources,
  },
  {
    slug: "weather",
    title: "GTA 6 Weather: Rain, Storms and the Weather App",
    heading: "Weather",
    description:
      "GTA 6 weather: Leonida has changing, local weather, including rain and storms. Check the Weather app on your phone for the conditions around you. Unofficial.",
    keywords: ["GTA 6 weather", "GTA 6 rain", "GTA 6 storms", "GTA 6 weather app", "GTA 6 rainstorm"],
    image: VICE_CITY,
    imageAlt: "Vice City, official Rockstar still",
    kind: "location",
    answer: [
      "Weather in Leonida changes as you play, and it can differ from one area to another. Rain and storms are part of that system.",
      "Open the Weather app on your in-game phone to check the conditions around you.",
    ],
    facts: [
      { label: "System", value: "Changing, and local" },
      { label: "Includes", value: "Rain and storms" },
      { label: "Check", value: "Weather app on the phone" },
    ],
    faqs: [
      { question: "Does GTA 6 have dynamic weather?", answer: "Yes. Weather changes as you play and can differ from place to place, including rain and storms." },
      { question: "How do you check the weather in GTA 6?", answer: "Open the Weather app on your in-game phone." },
    ],
    related: [L.usePhone, L.skipTime, L.locationsHub, L.whatup],
  },
  {
    slug: "bank-jobs",
    title: "GTA 6 Bank Jobs: Dye Pack Jammer and Chapter 3 Unlocks",
    heading: "Bank jobs",
    description:
      "How to unlock bank jobs in GTA 6: they open in Chapter 3 after the mission Credit Check, when you get the Dye Pack Jammer you need to fence marked bills. Unofficial.",
    keywords: ["GTA 6 bank heist", "GTA 6 rob a bank", "GTA 6 bank jobs", "GTA 6 Dye Pack Jammer", "GTA 6 payday loans", "GTA 6 Credit Check"],
    image: STORE_ROBBERY,
    imageAlt: "A store robbery, official Rockstar still",
    kind: "money",
    answer: [
      "Bank jobs and payday loan robberies open in Chapter 3 after Credit Check, when you meet Raul's crew.",
      "That mission also gives you the Dye Pack Jammer, which you need to fence marked bills from banks and payday loan shops.",
      "The jobs then show up on the map. A typical job means threatening the teller, taking the counter cash and robbing the back-room safe, then losing the cops.",
    ],
    facts: [
      { label: "Unlocks", value: "Credit Check, Chapter 3" },
      { label: "Need", value: "Dye Pack Jammer, for marked bills" },
      { label: "On the map", value: "Banks and payday loan shops" },
    ],
    faqs: [
      { question: "How do you unlock bank jobs in GTA 6?", answer: "They open in Chapter 3 after the mission Credit Check, when you meet Raul's crew and get the Dye Pack Jammer." },
      { question: "What is the Dye Pack Jammer in GTA 6?", answer: "It is the tool you need to fence marked bills taken from banks and payday loan shops. You get it in Credit Check." },
    ],
    related: [L.paydayLoans, L.creditCheck, L.robStore, L.jewelryGuide, L.money, L.armoredTruck, L.robAtm],
  },
  {
    slug: "relationship",
    title: "GTA 6 Relationship Status: How to Raise or Ruin It",
    heading: "Relationship status",
    description:
      "How Jason and Lucia's relationship works in GTA 6: there are four statuses, from Running on Empty to Hot Together. Spend time together to raise it. You can't romance anyone else. Unofficial.",
    keywords: ["GTA 6 relationship", "GTA 6 romance", "GTA 6 relationship status", "GTA 6 Hot Together", "GTA 6 can you romance Mandy", "GTA 6 hold hands"],
    image: JASON_AND_LUCIA,
    imageAlt: "Jason and Lucia, official Rockstar artwork",
    kind: "character",
    answer: [
      "Jason and Lucia have four relationship statuses: Running on Empty, Partners in Crime, Crazy in Love and Hot Together. Check them in the Jason & Lucia menu, or hold Right on the D-pad.",
      "Spend time together, do jobs and activities as a pair, and show affection — hold hands, talk, and offer food or a drink. A heart icon appears when something helps.",
      "Ignoring calls and messages, or leaving one of them out of the story, will lower the status. You can't romance other characters.",
    ],
    facts: [
      { label: "Statuses", value: "Four, from Running on Empty to Hot Together" },
      { label: "Check", value: "Jason & Lucia menu, or hold D-pad Right" },
      { label: "Other romances", value: "No" },
    ],
    faqs: [
      { question: "How do you improve Jason and Lucia's relationship in GTA 6?", answer: "Spend time together, do activities and jobs as a pair, and show affection. Check the status in the Jason & Lucia menu." },
      { question: "Can you romance other characters in GTA 6?", answer: "No. You can raise or neglect the relationship between Jason and Lucia, but you can't romance anyone else." },
    ],
    related: [L.callPartner, L.switchChar, L.charactersHub, L.criminalProfile],
  },
  {
    slug: "call-partner",
    title: "GTA 6 How to Call Jason or Lucia",
    heading: "Call your partner",
    description:
      "How to call your partner in GTA 6: open Contacts on the phone, or hold Right on the D-pad and ask them to meet up. They will come to you. Unofficial.",
    keywords: ["GTA 6 how to call Lucia", "GTA 6 how to call Jason", "GTA 6 meet up", "GTA 6 summon partner", "GTA 6 Contacts app"],
    image: JASON_AND_LUCIA,
    imageAlt: "Jason and Lucia, official Rockstar artwork",
    kind: "phone",
    answer: [
      "Open the Contacts app on your phone and call your partner, or hold Right on the D-pad and ask them to meet up.",
      "They will come to your location. If you have a waypoint set, they can meet you there instead.",
      "You can also message them on WhatUp. Answering their messages helps the relationship.",
    ],
    facts: [
      { label: "Call", value: "Contacts app, or hold D-pad Right" },
      { label: "They go to", value: "You, or your waypoint" },
      { label: "Message", value: "WhatUp" },
    ],
    faqs: [
      { question: "How do you call your partner in GTA 6?", answer: "Open Contacts on the phone and call them, or hold Right on the D-pad and ask them to meet up. They will come to you." },
      { question: "How do you get Jason or Lucia to come to you?", answer: "Call them or use the partner menu to meet up. If a waypoint is set, they can meet you there." },
    ],
    related: [L.switchChar, L.whatup, L.relationship, L.partnerDrive],
  },
  {
    slug: "character-stats",
    title: "GTA 6 Stats: Health, Stamina and Focus",
    heading: "Health, stamina and Focus",
    description:
      "GTA 6 character stats: health, stamina and Focus are tracked in the Fitness app. Jason and Lucia each have their own levels. Train to raise them for good. Unofficial.",
    keywords: ["GTA 6 stats", "GTA 6 health bar", "GTA 6 stamina", "GTA 6 how to increase health", "GTA 6 fitness app", "GTA 6 gym"],
    image: GYM,
    imageAlt: "A gym workout, official Rockstar still",
    kind: "activity",
    answer: [
      "There are three main stats: health, stamina and Focus. The Fitness app on your phone tracks them. Jason and Lucia do not share levels.",
      "Food and drinks can give a short boost. Lasting upgrades come from training: strength work for health, cardio for stamina, and Focus activities for Focus.",
      "Find gyms on the map under Activities, then Fitness. At the start, Jason's balcony already has gear. See the workout and Focus guides for the details.",
    ],
    facts: [
      { label: "Stats", value: "Health, stamina and Focus" },
      { label: "Check", value: "Fitness app" },
      { label: "Shared?", value: "No, each character has their own" },
    ],
    faqs: [
      { question: "What stats are in GTA 6?", answer: "Health, stamina and Focus. Check them in the Fitness app. Jason and Lucia each have their own levels." },
      { question: "How do you increase health and stamina in GTA 6?", answer: "Train. Strength work raises health, and cardio raises stamina. Food and drinks only help for a short time. The Fitness app and the workout guide cover the windows." },
    ],
    related: [L.workout, L.focus, L.heal, L.basketball, L.finalFlush, L.alienBase, L.hellspawn],
  },

  {
    slug: "climbing",
    title: "GTA 6 How to Climb and Vault",
    heading: "How to climb",
    description:
      "How to climb in GTA 6: walk up to a fence, wall or ledge and press Cross on PS5 or A on Xbox. That button is jump and climb on the default scheme. Unofficial.",
    keywords: ["GTA 6 how to climb", "GTA 6 climb", "GTA 6 vault", "GTA 6 jump fence", "GTA 6 clamber"],
    kind: "activity",
    answer: [
      "Walk up to a fence, wall or ledge and press Cross on PS5 or A on Xbox to climb or vault it.",
      "On the default scheme, that button is jump and climb. If you switched to Classic, jump and climb moves to Square or X.",
    ],
    facts: [
      { label: "Default", value: "Cross / A" },
      { label: "Classic scheme", value: "Square / X" },
    ],
    faqs: [
      { question: "How do you climb in GTA 6?", answer: "Walk up to a fence, wall or ledge and press Cross on PS5 or A on Xbox." },
      { question: "Why can't I climb in GTA 6?", answer: "On the default scheme, climb is Cross or A, the same as jump. If you turned on Classic controls, it is Square or X instead." },
    ],
    related: [L.controls, L.cover, L.stealth, L.crouch],
  },
  {
    slug: "scan-car",
    title: "GTA 6 How to Scan a Car with WAiNK",
    heading: "Scan a car with WAiNK",
    description:
      "How to scan a car in GTA 6: use the WAiNK app on your phone. It shows if the car is locked, alarmed or keyless, whether it has a tracker, its value and the registration fee. Unofficial.",
    keywords: ["GTA 6 scan car", "GTA 6 WAiNK car", "GTA 6 vehicle scanner", "GTA 6 how to scan a vehicle", "GTA 6 car tracker", "GTA 6 Waink It"],
    kind: "vehicle",
    answer: [
      "Open the WAiNK app and scan the car in front of you. Cal adds it to Jason's phone during the Chapter 1 mission Unwanted Attention.",
      "The scan shows the make, whether it is locked, alarmed or keyless, if it has a tracker, what it can sell for and what it costs to register.",
    ],
    facts: [
      { label: "App", value: "WAiNK" },
      { label: "Unlock", value: "Unwanted Attention, Chapter 1" },
      { label: "Shows", value: "Locks, trackers, value and registration fee" },
    ],
    faqs: [
      { question: "How do you scan a car in GTA 6?", answer: "Use the WAiNK app on your phone. It is added during Unwanted Attention in Chapter 1." },
      { question: "What does a WAiNK car scan show in GTA 6?", answer: "Whether the car is locked, alarmed or keyless, if it has a tracker, its value and the cost to register it." },
    ],
    related: [L.waink, L.wainkScans, L.register, L.sellCars, L.slimJim],
  },
  {
    slug: "whatup",
    title: "GTA 6 WhatUp: The Messaging App",
    heading: "WhatUp",
    description:
      "WhatUp in GTA 6 is the phone messaging app. Use it for texts from characters, new missions, side-activity tips and to check in with your partner. Unofficial.",
    keywords: ["GTA 6 WhatUp", "GTA 6 What Up", "GTA 6 messaging app", "GTA 6 texts", "GTA 6 how to text"],
    kind: "phone",
    answer: [
      "WhatUp is the instant messaging app on your in-game phone. Open the phone with Up on the D-pad and tap it.",
      "Characters text you there with missions, tips and side activities. You can also message your partner to check in.",
    ],
    facts: [
      { label: "What it is", value: "The phone messaging app" },
      { label: "Open", value: "D-pad Up, then WhatUp" },
    ],
    faqs: [
      { question: "What is WhatUp in GTA 6?", answer: "It is the messaging app on your phone. Characters use it to send missions, tips and side-activity leads." },
      { question: "Can you text your partner in GTA 6?", answer: "Yes. Message them on WhatUp to check in. That also helps the relationship." },
    ],
    related: [L.usePhone, L.callPartner, L.gta6Apps, L.relationship],
  },
  {
    slug: "meditation",
    title: "GTA 6 Meditation: How It Works and Why to Do It",
    heading: "Meditation",
    description:
      "GTA 6 meditation: find meditation spots around Leonida and complete a session to raise Focus. Jason and Lucia can both use the spots. Unofficial.",
    keywords: ["GTA 6 meditation", "GTA 6 meditation spots", "GTA 6 how to meditate", "GTA 6 Positive Mental Attitude"],
    kind: "activity",
    answer: [
      "Meditation spots are around Leonida. Walk up, start a session and finish it to raise Focus.",
      "Jason and Lucia can both meditate. There is a trophy for meditating at every spot.",
    ],
    facts: [
      { label: "Raises", value: "Focus" },
      { label: "Who", value: "Jason and Lucia can both use the spots" },
      { label: "Trophy", value: "Meditate at every spot" },
    ],
    faqs: [
      { question: "Does meditation do anything in GTA 6?", answer: "Yes. Completing a session at a meditation spot raises Focus." },
      { question: "Can both characters meditate in GTA 6?", answer: "Yes. Jason and Lucia can both use the spots. There is a trophy for meditating at every one." },
    ],
    related: [L.meditationHub, L.focus, L.characterStats, L.collectiblesHub],
  },
  {
    slug: "handbrake",
    title: "GTA 6 How to Handbrake and Make a U-Turn",
    heading: "Handbrake and U-turn",
    description:
      "How to handbrake in GTA 6: hold Cross on PS5 or A on Xbox while driving. Add a hard steer to make a quick U-turn when you are losing the cops. Unofficial.",
    keywords: ["GTA 6 handbrake", "GTA 6 emergency brake", "GTA 6 U-turn", "GTA 6 how to drift", "GTA 6 e-brake"],
    kind: "vehicle",
    answer: [
      "Hold Cross on PS5 or A on Xbox to pull the handbrake.",
      "Steer hard left or right at the same time to make a sharp U-turn. That is a useful way to create space in a chase.",
    ],
    facts: [
      { label: "Handbrake", value: "Hold Cross / A" },
      { label: "U-turn", value: "Handbrake and a hard steer" },
    ],
    faqs: [
      { question: "How do you handbrake in GTA 6?", answer: "Hold Cross on PS5 or A on Xbox while driving." },
      { question: "How do you make a U-turn in GTA 6?", answer: "Hold the handbrake and steer hard left or right. It helps you create space when the cops are behind you." },
    ],
    related: [L.loseWanted, L.controls, L.headlights, L.horn],
  },
  {
    slug: "loadout",
    title: "GTA 6 How to Open Your Loadout and Item Wheel",
    heading: "Loadout",
    description:
      "How to open your loadout in GTA 6: hold L1 on PS5 or LB on Xbox. Tap the button to holster. Use the loadout for weapons, items, hats and Zombix. Unofficial.",
    keywords: ["GTA 6 loadout", "GTA 6 weapon wheel", "GTA 6 item wheel", "GTA 6 inventory", "GTA 6 how to holster", "GTA 6 how to use items"],
    kind: "weapon",
    answer: [
      "Hold L1 on PS5 or LB on Xbox to open your loadout. Tap L1 or LB to holster your weapon.",
      "Press R1 or RB to move to the items tab for things like Zombix, hats and glasses.",
    ],
    facts: [
      { label: "Open loadout", value: "Hold L1 / LB" },
      { label: "Holster", value: "Tap L1 / LB" },
      { label: "Items tab", value: "R1 / RB" },
    ],
    faqs: [
      { question: "How do you open the weapon wheel in GTA 6?", answer: "Hold L1 on PS5 or LB on Xbox to open your loadout. Tap the same button to holster." },
      { question: "How do you use items in GTA 6?", answer: "Open the loadout, then press R1 or RB to reach the items tab. That is where Zombix, hats and glasses sit." },
    ],
    related: [L.controls, L.heal, L.armor, L.clothes, L.mask],
  },

  {
    slug: "hotwire",
    title: "GTA 6 How to Hotwire a Car",
    heading: "How to hotwire a car",
    description:
      "How to hotwire a car in GTA 6: after you break in, use both sticks to find the sweet spots and start the engine. Keyless cars cannot be hotwired. Unofficial.",
    keywords: ["GTA 6 hotwire", "GTA 6 how to hotwire", "GTA 6 start stolen car", "GTA 6 keyless car", "GTA 6 break into car"],
    kind: "vehicle",
    answer: [
      "If the car is locked, smash a window or use a slim jim, then climb in. Use both sticks to find the sweet spots and fill the bars to start the engine.",
      "Keyless cars cannot be hotwired. Those need the key cloner from Chapter 3. Smashing a window on an alarmed car will set the alarm off.",
    ],
    facts: [
      { label: "How", value: "Both sticks, find the sweet spots" },
      { label: "Keyless cars", value: "Need the key cloner, Chapter 3" },
    ],
    faqs: [
      { question: "How do you hotwire a car in GTA 6?", answer: "Get in, then use both sticks to find the sweet spots and start the engine." },
      { question: "Why can't I hotwire a car in GTA 6?", answer: "Keyless cars cannot be hotwired. You need the key cloner, which you get in Chapter 3." },
    ],
    related: [L.slimJim, L.keyCloner, L.scanCar, L.carjack],
  },
  {
    slug: "carjack",
    title: "GTA 6 How to Carjack and Pull a Driver Out",
    heading: "How to carjack",
    description:
      "How to carjack in GTA 6: walk up to a moving or stopped car and pull the driver out. Many drivers will fight back, and some are armed. Unofficial.",
    keywords: ["GTA 6 carjack", "GTA 6 hijack", "GTA 6 pull driver out", "GTA 6 steal a car from driver", "GTA 6 carjacking"],
    kind: "vehicle",
    answer: [
      "Walk up to an occupied car and pull the driver out. In a chase, this is often faster than breaking into a parked car.",
      "Many drivers fight back, so be ready to win that struggle. Some are armed. You can't use a slim jim on a car someone is already sitting in.",
    ],
    facts: [
      { label: "How", value: "Pull the driver out" },
      { label: "Watch for", value: "Drivers who fight back, and some who are armed" },
    ],
    faqs: [
      { question: "How do you carjack in GTA 6?", answer: "Walk up to an occupied car and pull the driver out. It is often faster than breaking into a parked car." },
      { question: "Do drivers fight back in GTA 6?", answer: "Yes. Many will struggle with you, and some are armed. You can't slim jim a car while someone is in it." },
    ],
    related: [L.hotwire, L.slimJim, L.loseWanted, L.scanCar],
  },
  {
    slug: "criminal-profile",
    title: "GTA 6 Criminal Profile: The Five Tiers Explained",
    heading: "Criminal profile",
    description:
      "GTA 6 criminal profile: Jason and Lucia each have a reputation with five tiers, from Professional to Irredeemable. The first four can change. Irredeemable stays. Unofficial.",
    keywords: ["GTA 6 criminal profile", "GTA 6 honor system", "GTA 6 reputation", "GTA 6 Irredeemable", "GTA 6 Professional profile", "GTA 6 how to change criminal profile"],
    kind: "activity",
    answer: [
      "Jason and Lucia each have a criminal profile. The five tiers are Professional, Hardened, Violent, Psycho and Irredeemable. Check them in the Jason & Lucia menu, or hold Right on the D-pad.",
      "You can move between the first four. Less violence and cleaner jobs push you toward Professional. More cruelty pushes you toward Psycho.",
      "Irredeemable is permanent. It can hurt your relationship, change how civilians and cops treat you, and block surrender.",
    ],
    facts: [
      { label: "Tiers", value: "Professional, Hardened, Violent, Psycho, Irredeemable" },
      { label: "Check", value: "Jason & Lucia menu, or hold D-pad Right" },
      { label: "Irredeemable", value: "Permanent" },
    ],
    faqs: [
      { question: "How do you check your criminal profile in GTA 6?", answer: "Open the Jason & Lucia menu, or hold Right on the D-pad. Jason and Lucia each have their own profile." },
      { question: "Can you change an Irredeemable criminal profile in GTA 6?", answer: "No. You can move between Professional, Hardened, Violent and Psycho, but Irredeemable stays." },
    ],
    related: [L.relationship, L.wanted, L.loseWanted, L.stealth, L.halifax],
  },
  {
    slug: "public-transport",
    title: "GTA 6 Buses and Trains: How to Ride and Skip the Trip",
    heading: "Buses and trains",
    description:
      "How to ride buses and trains in GTA 6: find a stop or station on the map, wait for the service, board and sit down. You can pay to skip the journey. Unofficial.",
    keywords: ["GTA 6 trains", "GTA 6 bus", "GTA 6 public transport", "GTA 6 metro", "GTA 6 how to ride the train", "GTA 6 skip bus"],
    image: VICE_CITY,
    imageAlt: "Vice City, official Rockstar still",
    kind: "location",
    answer: [
      "Leonida has buses and trains, but they are not on demand. Find a stop or station on the map under Vehicles, then Buses or Trains. Hold Down on the D-pad to see nearby stops.",
      "Wait for the service, hop on and sit down. Set a destination on the route, then hold Triangle or Y to skip the journey for a fee. Longer trips cost more, but they are cheaper than a RydeMe skip.",
    ],
    facts: [
      { label: "Find stops", value: "Map, Vehicles, then Buses or Trains" },
      { label: "Nearby", value: "Hold D-pad Down" },
      { label: "Skip", value: "Hold Triangle / Y, for a fee" },
    ],
    faqs: [
      { question: "Can you ride buses and trains in GTA 6?", answer: "Yes. Find a stop or station, wait for the service, board and sit down. They are not on demand like a taxi." },
      { question: "Can you skip a bus or train ride in GTA 6?", answer: "Yes. Once you are on board, set a destination and hold Triangle or Y to skip the journey for a fee. Longer trips cost more." },
    ],
    related: [L.fastTravel, L.minimap, L.mapFog, L.rydeMe],
  },
  {
    slug: "drive-by",
    title: "GTA 6 How to Shoot from a Car",
    heading: "Drive-by shooting",
    description:
      "How to shoot from a car in GTA 6: press R1 on PS5 or RB on Xbox while driving. Hold L1 or LB if you need to aim. You can also shoot from the passenger seat. Unofficial.",
    keywords: ["GTA 6 drive by", "GTA 6 shoot from car", "GTA 6 passenger shooting", "GTA 6 how to shoot while driving"],
    kind: "weapon",
    answer: [
      "While driving, press R1 on PS5 or RB on Xbox to shoot. Hold L1 or LB if you need to aim first.",
      "You can also sit in the passenger seat and shoot while your partner drives. Hold Circle or B to duck if someone is shooting back.",
    ],
    facts: [
      { label: "Shoot", value: "R1 / RB" },
      { label: "Aim", value: "Hold L1 / LB" },
      { label: "Duck", value: "Hold Circle / B" },
    ],
    faqs: [
      { question: "How do you shoot from a car in GTA 6?", answer: "Press R1 on PS5 or RB on Xbox while driving. Hold L1 or LB to aim." },
      { question: "Can the passenger shoot in GTA 6?", answer: "Yes. Let your partner drive and shoot from the passenger seat." },
    ],
    related: [L.partnerDrive, L.aimAssist, L.controls, L.headlights],
  },
  {
    slug: "crouch",
    title: "GTA 6 How to Crouch",
    heading: "How to crouch",
    description:
      "How to crouch in GTA 6: press Circle on PS5 or B on Xbox. Holding the button makes you rest on foot, or duck if you are in a car. Unofficial.",
    keywords: ["GTA 6 crouch", "GTA 6 how to crouch", "GTA 6 sneak", "GTA 6 duck", "GTA 6 stealth walk"],
    kind: "activity",
    answer: [
      "Press Circle on PS5 or B on Xbox to crouch.",
      "Hold the button to rest when you are on foot. In a car, a hold makes you duck.",
    ],
    facts: [
      { label: "Crouch", value: "Circle / B" },
      { label: "Hold, on foot", value: "Rest" },
      { label: "Hold, in a car", value: "Duck" },
    ],
    faqs: [
      { question: "How do you crouch in GTA 6?", answer: "Press Circle on PS5 or B on Xbox." },
      { question: "How do you duck in a car in GTA 6?", answer: "Hold Circle on PS5 or B on Xbox. A short tap of the same button toggles the headlights." },
    ],
    related: [L.stealth, L.cover, L.headlights, L.controls],
  },
  {
    slug: "100-percent-completion",
    title: "GTA 6 100% Completion Checklist: Everything You Need",
    heading: "100% completion checklist",
    description:
      "The full GTA 6 100% completion checklist for the A Long Road trophy: every requirement and how many you need, from 34 Smash 'n' Grabs to 300 stunts. Many lists only need part done. Unofficial.",
    keywords: [
      "GTA 6 100% completion",
      "GTA 6 100 percent checklist",
      "GTA 6 A Long Road",
      "GTA 6 100% requirements",
      "GTA 6 completion checklist",
      "GTA 6 what counts for 100%",
    ],
    kind: "trophy",
    answer: [
      "100% completion unlocks the A Long Road trophy. Progress counts from the start, but the checklist itself only shows up in Progress > Stats after you finish the story.",
      "Many lists only need part done, like 200 of the base model vehicles and 100 animals. Animals only need studying with binoculars, not hunting.",
      "Gang operations, bank jobs, Payday Loans, vaults, underwater discoveries, shooting ranges, drone races and Bret's target decks need every one. Nothing on the list can be missed for good.",
    ],
    facts: [
      { label: "Story", value: "Finish the story" },
      { label: "Optional tasks", value: "100" },
      { label: "Gang operations", value: "39 of 39" },
      { label: "Bank jobs", value: "22 of 22" },
      { label: "Payday Loans", value: "7 of 7" },
      { label: "Smash 'n' Grabs", value: "34 of 35" },
      { label: "Stick ups", value: "50" },
      { label: "Fenced", value: "$100,000 narcotics, $100,000 jewelry, $250,000 marked bills, $200,000 vehicles" },
      { label: "Vaults", value: "8 of 8" },
      { label: "Kenton sets", value: "5" },
      { label: "Card sets", value: "15 of 18" },
      { label: "WAiNK scans", value: "100" },
      { label: "Underwater discoveries", value: "33 of 33" },
      { label: "Magazines, books and comics", value: "30 (Book Swaps count)" },
      { label: "Meditations", value: "15 of 18" },
      { label: "Cocaine Flamingos", value: "100" },
      { label: "Unique playlists", value: "2 of 2" },
      { label: "Discovered styles", value: "70 of 79" },
      { label: "Unique races won", value: "30" },
      { label: "Race challenge golds", value: "10 of 13" },
      { label: "Shooting range golds", value: "42 of 42" },
      { label: "Video games", value: "4 of 4" },
      { label: "Pool opponents", value: "5 of 7" },
      { label: "Mini golf courses", value: "2 of 3" },
      { label: "Basketball hoops", value: "90" },
      { label: "Drone time trials", value: "42 of 42" },
      { label: "Stunts", value: "300 of 397" },
      { label: "Challenges", value: "70 of 80" },
      { label: "Bret's target decks", value: "15 of 15" },
      { label: "Base model vehicles scanned", value: "200" },
      { label: "Standard weapons", value: "50" },
      { label: "Animals studied", value: "100" },
    ],
    faqs: [
      {
        question: "What do you need for 100% in GTA 6?",
        answer: "Finish the story, then complete the checklist: robberies, fencing totals, collectibles, races, ranges, stunts, 70 challenges, 200 vehicle scans, 50 weapons and 100 animals. Many lists only need part done.",
      },
      {
        question: "Where is the 100% checklist in GTA 6?",
        answer: "Under Progress > Stats > 100% Completion. It only shows after you finish the story, but everything you do before that already counts.",
      },
      {
        question: "Can you miss anything for 100% in GTA 6?",
        answer: "No. Everything on the checklist can still be done after the story.",
      },
      {
        question: "How many Smash 'n' Grabs do you need for 100% in GTA 6?",
        answer: "34 of the 35 jewelry stores and pawn shops. Rob the back-room safe too or it may not count.",
      },
      {
        question: "How many discovered styles do you need for 100% in GTA 6?",
        answer: "Any 70 of the 79. They include magazine styles you scan with WAiNK, magazine tattoos and luxury watches.",
      },
    ],
    related: [
      { href: "/where-to-find/jewelry-stores-and-pawn-shops", title: "Jewelry stores and pawn shops", line: "34 of 35", kind: "money" },
      { href: "/where-to-find/payday-loans", title: "Payday Loans", line: "7 of 7", kind: "money" },
      { href: "/collectibles/pool-opponents", title: "Pool opponents", line: "5 of 7", kind: "collectible" },
      { href: "/collectibles/video-games", title: "Video games", line: "4 of 4", kind: "collectible" },
      { href: "/collectibles/book-swaps", title: "Book Swaps", line: "Count with magazines", kind: "collectible" },
      { href: "/collectibles/unique-playlists", title: "Unique playlists", line: "2 of 2", kind: "collectible" },
      { href: "/collectibles/waink-locations", title: "WAiNK locations", line: "100", kind: "collectible" },
      { href: "/collectibles/magazines-books-comics", title: "Magazines, books and comics", line: "30 of 34 with Book Swaps", kind: "collectible" },
      { href: "/collectibles/unique-races", title: "Unique races", line: "30 of 40", kind: "collectible" },
      { href: "/challenges", title: "Challenges", line: "70 of 80", kind: "challenge" },
      { href: "/collectibles", title: "Collectibles", kind: "collectible" },
      { href: "/pro", title: "Completion tracker", kind: "trophy" },
      { href: "/guides/discovered-styles", title: "Discovered styles", line: "70 of 79", kind: "clothing" },
      { href: "/guides/drone", title: "How to get a drone", line: "All 42 Top Fun trials", kind: "activity" },
      { href: "/collectibles/top-fun-drone-races", title: "Top Fun drone races", line: "14 locations", kind: "activity" },
    ],
  },
  {
    slug: "party-house-garage",
    title: "GTA 6 Party House Garage Code (092319) and the Invetero Spiderweb Coquette",
    heading: "Party house garage code",
    description:
      "The GTA 6 party house garage code in south-east Key Lento is 092319. Inside is the Invetero Spiderweb Coquette, a unique classic sports car. Unofficial.",
    keywords: [
      "GTA 6 party house garage",
      "GTA 6 092319",
      "GTA 6 Spiderweb Coquette",
      "GTA 6 Key Lento garage code",
      "GTA 6 Invetero Spiderweb Coquette",
      "GTA 6 unique Coquette",
    ],
    kind: "vehicle",
    answer: [
      "The party house garage code is 092319. The house is in the south-east corner of Key Lento, in the Leonida Keys, and you can get there in Chapter 1.",
      "Inside the house, a Los Santos Pounders Lionel Taber collectible card and a Pêche magazine confirm you're in the right place.",
      "Enter 092319 on the keypad by the garage door. Inside is the Invetero Spiderweb Coquette, a unique classic Invetero with a spiderweb finish. Register it if you want to keep it as yours.",
      "Garage codes are fixed, so 092319 is the same in every game. You can type it without finding a clue first.",
    ],
    facts: [
      { label: "Garage code", value: "092319" },
      { label: "Where", value: "South-east Key Lento" },
      { label: "Reward", value: "Invetero Spiderweb Coquette" },
      { label: "When", value: "Chapter 1" },
      { label: "Same in every game?", value: "Yes" },
    ],
    faqs: [
      {
        question: "What is the party house garage code in GTA 6?",
        answer: "092319. Enter it on the keypad by the garage of the party house in the south-east corner of Key Lento.",
      },
      {
        question: "Where is the Invetero Spiderweb Coquette in GTA 6?",
        answer: "In the locked garage of the party house in the south-east corner of Key Lento. The code is 092319.",
      },
      {
        question: "Can you get the Spiderweb Coquette in Chapter 1 of GTA 6?",
        answer: "Yes. The party house is in Key Lento, so you can reach it in Chapter 1.",
      },
    ],
    related: [L.redQueenDubsta, L.hiddenCars, L.keyLento, L.garageCodes, L.redAppleOrchard, L.laPerleGarage, L.vamos, L.register, L.collectibleCards, L.vehiclesHub],
    sources: partyHouseSources,
  },
  {
    slug: "red-apple-orchard",
    title: "GTA 6 Red Apple Orchard Garage Code (360782) and the Applesauce Bobcat",
    heading: "Red Apple Orchard garage",
    description:
      "The GTA 6 Red Apple Orchard garage code is 360782. The ManlyGaze magazine clue in the barn loft and how to get the Declasse Applesauce Bobcat. Unofficial.",
    keywords: [
      "GTA 6 Red Apple Orchard garage",
      "GTA 6 360782",
      "GTA 6 Applesauce Bobcat",
      "GTA 6 Father Scrumpy",
      "GTA 6 ManlyGaze",
      "GTA 6 orchard garage code",
    ],
    kind: "vehicle",
    answer: [
      "The Red Apple Orchard garage code is 360782. Father Scrumpy's Red Apple Orchard is west of Manifest Canyon in Kelly County; look for the giant apple on a truck by the road.",
      "The clue is a ManlyGaze magazine in the loft of the big red barn. Climb the blue tractor onto the roof and drop through the opening. The cover is issue 36, dated July 1982: 36, 07 and 82 make 360782.",
      "You can type the code without finding the magazine. The locked farm garage holds the Declasse Applesauce Bobcat, a customised '55 Bobcat pickup in red and white. Register it if you want to keep it.",
    ],
    facts: [
      { label: "Garage code", value: "360782" },
      { label: "Where", value: "West of Manifest Canyon, Kelly County" },
      { label: "Landmark", value: "The giant apple on a truck" },
      { label: "Clue", value: "ManlyGaze issue 36, July 1982, in the barn loft" },
      { label: "Reward", value: "Declasse Applesauce Bobcat" },
    ],
    faqs: [
      {
        question: "What is the Red Apple Orchard garage code in GTA 6?",
        answer: "360782. Father Scrumpy's orchard is west of Manifest Canyon in Kelly County, marked by a giant apple on a truck.",
      },
      {
        question: "Where is the Applesauce Bobcat in GTA 6?",
        answer: "In the locked farm garage at Father Scrumpy's Red Apple Orchard. The code is 360782.",
      },
      {
        question: "Where is the Red Apple Orchard garage clue in GTA 6?",
        answer: "A ManlyGaze magazine in the loft of the big red barn. Climb the blue tractor onto the roof and drop through the opening. Issue 36, dated July 1982, gives 360782.",
      },
    ],
    related: [L.redQueenDubsta, L.hiddenCars, L.garageCodes, L.partyHouseGarage, L.laPerleGarage, L.vamos, L.register, L.portGellhornMap, L.vehiclesHub, L.wainkLocations],
    sources: redAppleOrchardSources,
  },
  {
    slug: "discovered-styles",
    title: "GTA 6 Discovered Styles: Scan Magazines with WAiNK for Hair and Makeup",
    heading: "Discovered styles",
    description:
      "How Discovered Styles work in GTA 6: scan special magazines with WAiNK to unlock hairstyles and makeup, pick up luxury watches, and get 70 of 79 for 100%. Unofficial.",
    keywords: [
      "GTA 6 discovered styles",
      "GTA 6 magazine styles",
      "GTA 6 WAiNK hairstyles",
      "GTA 6 unlock makeup",
      "GTA 6 luxury watches",
      "GTA 6 scan magazine",
      "GTA 6 new hairstyles",
    ],
    kind: "clothing",
    answer: [
      "Discovered Styles are extra looks for Jason and Lucia. The magazines that unlock them are not the readable magazines, books and comics on the collectibles list: you scan the cover with WAiNK instead of picking it up.",
      "When you're close, WAiNK often prompts you. Hold Up on the D-pad to open the camera, then scan the cover with R1 or RB. That unlocks new hairstyles and, for Lucia, makeup, which then appear at salons. There are 13 magazine styles for Jason, 15 for Lucia, and 17 magazine tattoos.",
      "Luxury watches also count. Pick them up when you see a gold icon; many are in gang hideouts. There are 34 watches.",
      "There are 79 discovered styles in all. You need any 70 for 100%. Track them under Progress > Collections > Discovered Styles.",
    ],
    facts: [
      { label: "Jason magazine styles", value: "13" },
      { label: "Lucia magazine styles", value: "15" },
      { label: "Magazine tattoos", value: "17" },
      { label: "Luxury watches", value: "34" },
      { label: "Total / for 100%", value: "79 / any 70" },
      { label: "Track them", value: "Progress > Collections > Discovered Styles" },
    ],
    faqs: [
      {
        question: "How do you unlock new hairstyles in GTA 6?",
        answer: "Scan style magazines with WAiNK (hold Up on the D-pad, then R1 or RB). The new looks then appear at hair and beauty salons. These magazines are separate from the ones you pick up and read.",
      },
      {
        question: "How many discovered styles are in GTA 6?",
        answer: "79: 13 magazine styles for Jason, 15 for Lucia, 17 magazine tattoos and 34 luxury watches. You need any 70 for 100%.",
      },
      {
        question: "Do luxury watches count as discovered styles in GTA 6?",
        answer: "Yes. Pick them up when you see a gold icon. Many are in gang hideouts.",
      },
    ],
    related: [L.wainkScans, L.haircut, L.tattoos, L.hairSalons, L.magazines, L.waink, L.hundred, L.collectiblesHub, L.gangHideouts],
    sources: discoveredStylesSources,
  },
  {
    slug: "drone",
    title: "GTA 6 How to Get a Drone and Complete Top Fun Time Trials",
    heading: "How to get a drone",
    description:
      "How to get a drone in GTA 6: accept the Top Fun Drones post, pay $250 at the Watson Bay van, finish the three trials, then complete all 42 for 100%. Unofficial.",
    keywords: [
      "GTA 6 how to get a drone",
      "GTA 6 unlock drone",
      "GTA 6 Top Fun",
      "GTA 6 drone races",
      "GTA 6 drone time trials",
      "GTA 6 Watson Bay drone",
    ],
    kind: "activity",
    answer: [
      "Open your phone and scroll the feed until you see a sponsored post from Top Fun Drones. Open it and accept the challenge. A marker appears in Watson Bay, next to Hamlet.",
      "Go to the Top Fun Drones van and pay the $250 entry fee. These are time trials, not races against other drones. Finish all three Watson Bay courses to unlock the drone for open flying.",
      "Once unlocked, the drone can fly up to 2,500 metres from a Top Fun van. It has no weapons.",
      "There are 14 Top Fun spots and 42 time trials in all, and you need every one for 100%. At each spot, beat the par time in the first two trials to unlock the third; the third only needs a finish. Track them under Progress > Activities > Top Fun Drones, or open Map > Activities > Top Fun Drones.",
    ],
    facts: [
      { label: "Starts", value: "Top Fun Drones post on your phone" },
      { label: "First van", value: "Watson Bay, $250" },
      { label: "Unlock flying", value: "Finish the three Watson Bay trials" },
      { label: "Range", value: "2,500 metres from a Top Fun van" },
      { label: "Locations / trials", value: "14 / 42" },
      { label: "For 100%", value: "All 42" },
    ],
    faqs: [
      {
        question: "How do you get a drone in GTA 6?",
        answer: "Open the sponsored Top Fun Drones post on your phone, go to the van in Watson Bay, pay $250, and finish all three time trials there. You can then fly the drone around, up to 2,500 metres from a Top Fun van.",
      },
      {
        question: "How many Top Fun drone trials are in GTA 6?",
        answer: "42 trials across 14 locations. You need all 42 for 100%. Beat the par time in the first two at each spot to unlock the third.",
      },
      {
        question: "Does the GTA 6 drone have weapons?",
        answer: "No. It has no weapons.",
      },
    ],
    related: [L.topFunHub, L.usePhone, L.hundred, L.collectiblesHub, L.trophiesGuide, L.streetRaces, L.uniqueRaces],
    sources: droneSources,
  },
  ...searchGapGuides,
];

/** Story missions that have a quick guide (Chapters 1 to 3 only). */
export const missionGuides: Record<string, string> = {
  "lab-fees": "lab-fees-codes",
  pipework: "pipework",
  "hey-arnold": "hey-arnold",
  "feng-shui": "feng-shui",
  "island-dreams": "island-dreams",
  "coming-home": "fix-railing",
  "buck-me": "bank-account-atm",
  "down-to-earth": "focus",
  moses: "slim-jim",
  "steal-the-zorrusso-for-randy": "key-cloner",
  "unwanted-attention": "unwanted-attention",
  "just-a-scratch": "just-a-scratch",
  "credit-check": "bank-jobs",
};

export function findQuickGuide(slug: string) {
  return quickGuides.find((guide) => guide.slug === slug);
}

/** A long guide shown as a quick-guide card (for slugs folded into it). */
function longGuideCard(guide: LongGuide): QuickGuide {
  return {
    slug: guide.slug,
    href: guide.path,
    title: guide.title,
    heading: guide.heading,
    description: guide.description,
    keywords: guide.keywords,
    image: guide.image,
    imageAlt: guide.imageAlt,
    kind: guide.kind,
    answer: [],
    faqs: [],
    related: [],
  };
}

/**
 * Card links for hub pages. A slug that was folded into a long guide shows
 * the long guide's card instead, once per list.
 */
export function quickGuideCards(slugs: readonly string[]) {
  const seen = new Set<string>();
  const cards: QuickGuide[] = [];
  for (const slug of slugs) {
    const quick = findQuickGuide(slug);
    const long = quick ? undefined : longGuides.find((guide) => guide.replaces.includes(slug) || guide.slug === slug);
    const card = quick ?? (long ? longGuideCard(long) : undefined);
    if (!card) continue;
    const href = card.href ?? `/guides/${card.slug}`;
    if (seen.has(href)) continue;
    seen.add(href);
    cards.push(card);
  }
  return cards;
}
