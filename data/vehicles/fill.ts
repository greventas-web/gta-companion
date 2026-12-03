import type { Vehicle } from "@/types/vehicle";
import { fillSources as fs } from "@/src/data/launch/fill-sources";

/**
 * Launch-week facts for vehicles already in the catalog: in-game stat panel
 * values (0 to 10), where to find them, sale values and spelling fixes.
 * Only values a launch-week guide published are here. Stats are the in-game
 * panel bars as read by nettoge and collected in Timesaver's CC BY 4.0
 * dataset, not measured speeds. Field log: /workspace/launch-prep/fill-sources.md
 */
export type VehicleFill = Partial<
  Pick<Vehicle, "name" | "manufacturer" | "description" | "price" | "seats" | "stats" | "whereToFind">
> & { sources?: { label: string; href: string }[] };

const STAT = [fs.nettogeFastest, fs.timesaverCars];
const UE = [fs.powerpyxUltimate, fs.pushSquareUltimate];

export const vehicleFill: Record<string, VehicleFill> = {
  "bravado-banshee": {
    stats: { speed: 6, acceleration: 6.3, handling: 5.8 },
    price: "About $3,150 from Randy, in good condition",
    whereToFind:
      "On Randy's Wish List. WastedKit, citing Polygon, Push Square, GTABase, PowerPyx and VGC, places a blue one with a white stripe in the Sunrise Premium Autos showroom in Southside during the day. Driving it out through the window is tied to the Capital Offense trophy. Push Square also spotted one outside the Sweetbay Inn on East Buckley Dr, Capri, at about 3 AM.",
    sources: [...STAT, fs.gameChecklistsVehicles, fs.wastedKitCars],
  },
  "nagasaki-carbon-rs": {
    stats: { speed: 6.7, acceleration: 7.7, handling: 7.6 },
    sources: STAT,
  },
  "dinka-enduro": {
    stats: { speed: 3.9, acceleration: 5.7, handling: 5.2 },
    whereToFind: "Parked at Jason's house in Key Lento. You can only pick it up during Chapter 1.",
    sources: [...STAT, ...UE],
  },
  "crest-kayak": {
    whereToFind: "At the bottom of the ramp by Jason's house in Key Lento, during Chapter 1.",
    sources: UE,
  },
  "shitzu-squalo": {
    whereToFind: "Docked near Atlantic Ave in Washington Beach, just east of the Y Hotel. It only shows up later in the story (from Chapter 4).",
    sources: UE,
  },
  "vapid-dominator-buggy": {
    stats: { speed: 5, acceleration: 6.1, handling: 3.5 },
    whereToFind:
      "During Chapter 2 a message tells you it is ready at the Paradise garage in Watson Bay, Mariana County. Get in to register it.",
    sources: [...STAT, ...UE],
  },
  "vapid-ganado": {
    seats: 2,
    stats: { speed: 4.7, acceleration: 5.3, handling: 3.6 },
    whereToFind: "Jason's own car from the start. In Chapter 1 it is the only car you can keep.",
    sources: STAT,
  },
  "vapid-stanier-1955": {
    stats: { speed: 3.9, acceleration: 3.7, handling: 3.2 },
    whereToFind:
      "Soon after you reach Vice City in Chapter 3, a marker sends you to the Ocean View Hotel in Vice Beach. Getting in also gives you the Shore Court garage.",
    sources: [...STAT, ...UE],
  },
  "benefactor-schafter-v12": {
    description: "A Benefactor four-door with a V12. Some launch-week lists spell it Shafter; walkthroughs that quote the on-screen text use Schafter.",
    stats: { speed: 6, acceleration: 6.6, handling: 4.5 },
    sources: [...STAT, fs.gameChecklistsVehicles],
  },
  "grotti-cheetah-1995": {
    stats: { speed: 6.6, handling: 6.5 },
    whereToFind:
      "Parked on level B1 of the Pegassi Residences garage in Tequesta Retreat. It unlocks late in the story (Chapter 5).",
    sources: [...STAT, ...UE],
  },
  "maibatsu-boomazoom": {
    stats: { speed: 0.2, acceleration: 0.1, handling: 0.2 },
    sources: STAT,
  },
  "vapid-dominator-65": {
    stats: { speed: 5.1, acceleration: 5.6, handling: 3.7 },
    sources: STAT,
  },
  "progen-emerus": {
    stats: { speed: 8.3, acceleration: 8.3, handling: 8.4 },
    description:
      "One of the fastest cars by the in-game Speed bar (8.3 out of 10), second only to the Truffade Thrax (8.7). A cheat spawns one after the story. Unlock: complete all vehicle challenges.",
    sources: [...STAT, fs.gameChecklistsVehicles],
  },
  "maibatsu-sanchez": {
    stats: { speed: 3.9, handling: 5.2 },
    sources: STAT,
  },
  "western-zombie-bobber": {
    stats: { speed: 4.4, acceleration: 5.3 },
    sources: STAT,
  },
  "hauners-rhino-tank": {
    whereToFind: "Parked at Mile Zero Air Station on Goose Key. Taking it starts a wanted level.",
    sources: [fs.timesaverCars, fs.gameChecklistsVehicles],
  },
  "hauners-p-996-lazer": {
    whereToFind:
      "Parked on the north side of Mile Zero Air Station. Taking it brings a 4-star wanted level and two jets after you.",
    sources: [fs.timesaverCars, fs.gameChecklistsVehicles],
  },
  "pegassi-zorrusso": {
    name: "Granforma Zorrusso",
    manufacturer: "Granforma",
    price: "$21,250 from Randy",
    stats: { speed: 7.5, acceleration: 7.8, handling: 7.1 },
    whereToFind:
      "You steal one from the Hathaway Apartments in Ocean Beach in the Chapter 3 mission Clonin' Keys, Makin' GS. It has an advanced tracker, and Randy pays $21,250 for it.",
    sources: [...STAT, fs.gameChecklistsVehicles, fs.notebookVehicles],
  },
  "pegassi-tempesta": {
    description:
      "A Pegassi supercar on Randy's Wish List. Keyless cars like this need the Key Cloner from Chapter 3.",
    price: "About $16,300 from Randy, in good condition",
    stats: { speed: 7.6, acceleration: 7.8, handling: 6.9 },
    whereToFind:
      "WastedKit, citing Polygon, GTABase and VGC, places one at the Tallaloko resort in the north of the map, in the second cabin past the tennis court. The way in they describe is a gap in the wall where a stream flows. Deliver it to Randy.",
    sources: [...STAT, fs.gameChecklistsVehicles, fs.wastedKitCars],
  },
  "bravado-gauntlet-hellfire": {
    description:
      "The fastest muscle car by the in-game Speed bar so far (7.8 out of 10), and one of the cars on Randy's Wish List.",
    price: "About $9,200 from Randy, in good condition",
    stats: { speed: 7.8, acceleration: 7.8 },
    whereToFind:
      "WastedKit, citing Polygon, GTABase and VGC, places one on the south side of the Nova Auto Junkyard in Hamlet, an M7 hideout where members attack on sight. Push Square found one at the M7 junkyard east of Boone Speedway, on Galerina St. A second spot, from GTABase and PowerPyx via WastedKit, is covered parking at a hotel in Capri, southwest of Hair by Clair.",
    sources: [...STAT, fs.gameChecklistsVehicles, fs.wastedKitCars],
  },
  "pegassi-charred-toros": {
    description: "A Pegassi standout in the Donks set. Polygon lists it among the north Vice City cars you scan with WAiNK.",
    whereToFind:
      "Polygon's Dec 2 survey parks one outside a San4San house in La Perle, next door to the fire station. The same survey says some north Vice City standouts are not always there, so come back if the spot is empty.",
    sources: [fs.polygonNorthVice],
  },
  "truffade-thrax": {
    description:
      "Radio Times and GameSpot, as collected by WastedKit, call the Truffade Thrax the fastest car in GTA 6. A cheat also spawns one after the story. Unlock: complete all shopping challenges.",
    whereToFind:
      "Two spots that WastedKit says two guides agree on: Randy's Thrax in the Dalton Island Club car park on south Dalton Island, only after Randy calls about that job, and Andrew Node's Thrax in his mansion garage on Starfish Island. A Thrax can also show up at random on a trailer at the south side of Boone Speedway in Hamlet. That trailer is not always a Thrax.",
    sources: [fs.wastedKitCars, fs.gameChecklistsVehicles],
  },
  "buckingham-maverick": {
    description: "A civilian helicopter. Launch-week checklists place one in the Leonida Keys.",
    sources: [fs.gameChecklistsVehicles, fs.notebookVehicles],
  },
  "bravado-buffalo": {
    description:
      "A Bravado four-door. Launch-week checklists list two versions in the game: a 2019 muscle car and an older 2007 sports model.",
    sources: [fs.gameChecklistsVehicles, fs.notebookVehicles],
  },
};

/** Pre-launch names now confirmed in the released game by two launch-week guides. */
export const fillConfirmed = new Set([
  "pegassi-tempesta",
  "bravado-gauntlet-hellfire",
  "buckingham-maverick",
  "bravado-buffalo",
]);
