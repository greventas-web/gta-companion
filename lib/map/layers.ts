import { LAYER_DEFS, type LayerId } from "@/lib/map/layers-core";
import type { CompanionPin } from "@/lib/map/model";

/**
 * One row per pin: [layer, key, x, y, title, note].
 * x and y are gtadb.org game meters (east, north). The note is the county or
 * district, or "set|county" for cards and "gang|county" for gang operations.
 */
export type RawLayerPin = [string, string, number, number, string, string];

export type RawLayerData = {
  version: number;
  pins: RawLayerPin[];
};

const BY_ID = new Map<string, (typeof LAYER_DEFS)[number]>(LAYER_DEFS.map((def) => [def.id, def]));

export const LAYER_SOURCE_URL = "https://gta6help.com/map/data/";

/** Credit shown on every layer pin. Names for some layers come from Open GTA 6 Map. */
const SOURCE_LABEL: Partial<Record<LayerId, string>> = {
  "knife-flights": "Positions: GTA6Help, GTAVIMap. Names: Open GTA 6 Map (CC BY 4.0)",
  "base-jumps": "Positions: GTA6Help, GTAVIMap. Names: Open GTA 6 Map (CC BY 4.0)",
  "under-bridges": "Positions: GTA6Help, GTAVIMap. Names: Open GTA 6 Map (CC BY 4.0)",
  "stunt-jumps": "Positions: GTA6Help, GTAVIMap. Names: Open GTA 6 Map (CC BY 4.0)",
  "rare-animals": "Approximate position: Open GTA 6 Map (CC BY 4.0) and GTA6Help",
  packages: "Positions: Open GTA 6 Map (CC BY 4.0), reprojected to this map",
  loot: "Positions: Open GTA 6 Map (CC BY 4.0), reprojected to this map",
  kitty: "Positions: Open GTA 6 Map (CC BY 4.0), reprojected to this map",
  bottles: "Positions: Open GTA 6 Map (CC BY 4.0), reprojected to this map",
  "car-parts": "Positions: Open GTA 6 Map (CC BY 4.0), reprojected to this map",
  "weapon-finds": "Positions: GTA6Help and Open GTA 6 Map (CC BY 4.0)",
  "hunting": "Positions: Open GTA 6 Map (CC BY 4.0), reprojected to this map",
  "smash-grabs": "Positions: Open GTA 6 Map (CC BY 4.0), reprojected to this map",
  "fences": "Positions: Open GTA 6 Map (CC BY 4.0), reprojected to this map",
  "hideouts": "Positions: Open GTA 6 Map (CC BY 4.0), reprojected to this map",
};
const DEFAULT_SOURCE = "Positions: GTA6Help, GTAVIMap and gtadb.org (CC BY 4.0)";

const ABOUT: Record<LayerId, string> = {
  "stunt-jumps": "Hit the ramp at speed and land the jump to tick it off.",
  "under-bridges": "Pass underneath the span to tick this one off.",
  "knife-flights": "Fly a plane through the gap here to tick it off.",
  "base-jumps": "Jump from the top and open your parachute to land.",
  cards: "A collectible card to pick up.",
  flamingos: "A cocaine flamingo statue to find.",
  "street-art": "A street art piece to find.",
  murals: "One of the five 1010 murals.",
  waink: "A WAiNK scan target.",
  meteorites: "A meteorite fragment to pick up.",
  doubloons: "A doubloon stash to find.",
  magazines: "A magazine, book or comic to find.",
  watches: "A luxury watch to find.",
  treasures: "A wreck site tied to Captain Kenton's treasure hunt.",
  underwater: "An underwater discovery to dive for.",
  safes: "A safe to open.",
  "gang-ops": "An illegal operation site.",
  standouts: "A standout vehicle placed in the world.",
  "car-meets": "A car meet location.",
  "rare-animals": "A rare or albino animal that players have reported here. The position is approximate.",
  hoops: "A basketball hoop to shoot at.",
  "drone-races": "A Top Fun drone course.",
  fishing: "A place to fish.",
  ranges: "A shooting range.",
  meditation: "A meditation spot.",
  races: "A race or trial start.",
  leisure: "A place to play, work out or relax.",
  "gun-stores": "A gun store.",
  "pawn-shops": "A pawn shop.",
  jewelry: "A jewelry store.",
  convenience: "A convenience store or fuel stop.",
  clothing: "A clothing store.",
  barbers: "A barber or tattoo shop.",
  "car-services": "A garage, paint shop, mod shop or car wash.",
  "food-drink": "A cafe, bar or food spot.",
  scoop: "A locked SCOOP shipping container. The cut-off tool from Meet the Heders opens the padlock.",
  packages: "A one-off pickup that is not part of a bigger collectible set.",
  loot: "A yellow lockbox. What is inside changes from one playthrough to the next.",
  kitty: "A Kitty Litter lab. Purple smoke, chemical drums or a pipe out of a window are the usual signs.",
  bottles: "A message in a bottle along the shore.",
  "weapon-finds": "A weapon sitting out in the world, not on a shop counter.",
  "car-parts": "One piece of a classic car. Collect every piece of that car to finish it.",
  banks: "A bank branch. The jobs open after Credit Check, and the cash is marked.",
  payday: "A payday loan shop. The bills are marked, so they have to be cleaned before they spend.",
  eggs: "An easter egg or oddity. Nothing here describes how the story ends.",
  "book-swaps": "A little library. Read the book here. It counts with magazines toward 100%.",
  playlists: "A poster to scan with WAiNK. Scanning a set unlocks a playlist.",
  "tow-atms": "An ATM you can hitch to a vehicle and drag.",
  "hunting": "A named hunting spot. Animals for the hunting activity gather in this area.",
  "smash-grabs": "A jeweler or pawn shop that community maps mark as a smash and grab target.",
  "fences": "A fence, where stolen goods are sold.",
  "hideouts": "A safehouse, garage or storage spot you can use as a base.",
  "random-events": "A random street event can start around here. What you get changes between playthroughs.",
  "atms": "An ATM.",
  "transport": "A station, airfield, ferry terminal or marina.",
  "emergency": "A police station, hospital or fire station.",
  "electronics": "An electronics store.",
};

function describe(layer: LayerId, note: string): string {
  const [first, second] = note.includes("|") ? note.split("|") : [note, ""];
  let lead = "";
  if (layer === "cards") {
    lead = first ? `${first} set.` : "";
    return [lead, second ? `Near ${second}.` : "", ABOUT[layer]].filter(Boolean).join(" ");
  }
  if (layer === "gang-ops") {
    lead = first ? `Linked to ${first}.` : "";
    return [ABOUT[layer], lead, second ? `${second}.` : ""].filter(Boolean).join(" ");
  }
  if (layer === "rare-animals") return ABOUT[layer];
  const place = first && first !== "approx" ? `${first}. ` : "";
  return `${place}${ABOUT[layer]}`.trim();
}

/** Expand compact rows into map pins. Throws on an unknown layer so a bad row fails the build. */
export function expandLayerPins(data: RawLayerData): CompanionPin[] {
  return data.pins.map(([layerId, key, x, y, title, note]) => {
    const def = BY_ID.get(layerId);
    if (!def) throw new Error(`Map layer pin ${key} uses unknown layer "${layerId}".`);
    const id = `layer:${layerId}:${key}`;
    return {
      id,
      origin: "curated" as const,
      category: def.id,
      entityType: def.entityType,
      title,
      description: describe(def.id, note),
      x,
      y,
      href: def.href,
      sourceUrl: LAYER_SOURCE_URL,
      sourceLabel: SOURCE_LABEL[def.id] ?? DEFAULT_SOURCE,
    };
  });
}

/** The map layer that belongs to a collectible guide, matched by the layer's guide link. */
export function layerForGuide(slug: string) {
  return LAYER_DEFS.find((def) => def.href === `/collectibles/${slug}`) ?? null;
}
