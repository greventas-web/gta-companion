import type { MapPlacement } from "@/lib/map/model";
import { ingamePlacements } from "@/lib/ingame";
import { confirmedPlacements } from "@/src/data/map/from-seed";

/**
 * Companion pins on the Leonida map.
 *
 * Confirmed places with gtadb meters are loaded from locations.json.
 * Append another object here to add a pin after launch. x and y are GTA
 * meters (east, north) in the gtadb.org frame, about -16000 to 16000.
 * entityType and entitySlug link the pin to a database page.
 *
 * Do not copy the old 0–100 illustration percentages from location records.
 * Do not add rows from unconfirmed.json here. Those stay pending until a
 * moderator approves them.
 *
 * Examples:
 *
 * { id: "weapon:pump-shotgun:shop", category: "weapons",
 *   entityType: "weapon", entitySlug: "pump-shotgun", role: "where to buy",
 *   title: "Ammu-Nation", x: 0, y: 0 }
 *
 * { id: "vehicle:vapid-dominator:spawn", category: "vehicles",
 *   entityType: "vehicle", entitySlug: "vapid-dominator", role: "spawn",
 *   x: 0, y: 0 }
 */
// Pins confirmed from our own gameplay live in src/data/gameplay/ingame.json
// (scripts/launch/add-data.mjs pin ...).
const EXACT_SOURCE = "https://gta6help.com/map/data/";

/**
 * Exact spots for two standout vehicles. Each position is the same on two
 * independent community maps (gtadb.org frame, CC BY 4.0) and matches our
 * own gameplay recording. Kamacho: GTA6Help and Open GTA 6 Map. Hung Carbon
 * RS: Open GTA 6 Map and gta6gps.com, then our Destination pin in the raw.
 */
const exactVehiclePins: MapPlacement[] = [
  {
    id: "vehicle:canis-gunrunner-kamacho:spawn",
    category: "vehicles",
    entityType: "vehicle",
    entitySlug: "canis-gunrunner-kamacho",
    title: "Canis Gunrunner Kamacho",
    role: "spawn",
    description:
      "A camo Kamacho pickup parked in the back garage of the Leonida Carrier arms warehouse in Balsero. The warehouse is the Gunrunner robbery site.",
    x: -2318,
    y: 680,
    sourceUrl: EXACT_SOURCE,
    sourceLabel: "Position: GTA6Help and Open GTA 6 Map (CC BY 4.0), checked against our own run",
    photo: {
      src: "/images/footage/vehicles/gunrunner-kamacho-warehouse-garage.webp",
      alt: "The camo Gunrunner Kamacho parked in the Leonida Carrier warehouse garage in Balsero, Vice City. Unofficial GTA 6 gameplay.",
      width: 1500,
      height: 718,
    },
    howTo: "Drive to Balsero and rob the Leonida Carrier warehouse. The truck is in the back garage.",
    shortUrl: "https://youtube.com/shorts/USYJ_hAntyI",
  },
  {
    id: "vehicle:nagasaki-hung-carbon-rs:spawn",
    category: "vehicles",
    entityType: "vehicle",
    entitySlug: "nagasaki-hung-carbon-rs",
    title: "Nagasaki Hung Carbon RS",
    role: "spawn",
    description:
      "A Carbon RS hanging by two chains from a lone tree east of Ambrosia and north of Belville, beside the elevated railway. The round tank yard is to the south-west.",
    x: -1865,
    y: 3786,
    sourceUrl: EXACT_SOURCE,
    sourceLabel: "Position: Open GTA 6 Map (CC BY 4.0) and the gta6gps.com community map, matches the Destination pin in our own recording",
    photo: {
      src: "/images/footage/vehicles/hung-carbon-rs-tree-approach.webp",
      alt: "The lone tree east of Ambrosia where the Hung Carbon RS hangs, with picnic tables below. Unofficial GTA 6 gameplay.",
      width: 1500,
      height: 996,
    },
    howTo: "Take the small road loop north-east of the tank yard, then follow the dirt path to the tree and shoot both chains.",
    shortUrl: "https://youtube.com/shorts/VGG4Bpvjaf4",
  },
];

export const mapPlacements: MapPlacement[] = [
  ...confirmedPlacements(),
  ...exactVehiclePins,
  ...ingamePlacements(),
];
