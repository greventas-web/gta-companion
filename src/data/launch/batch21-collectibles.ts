/**
 * Collectible hubs for content batch 21: knife flights, base jumps, under the
 * bridges, gang operations and Snapmatic animals.
 * Spread into collectibleGuides in collectible-guides.ts. No per-item pages.
 * Fact check: /workspace/launch-prep/factcheck-2026-12-08.md
 */
import type { CollectibleGuide, CollectibleItem } from "./collectible-guides";
import {
  baseJumpSources,
  bridgeSources,
  knifeSources,
  mallardSources,
  opsSources,
  snapmaticSources,
} from "./batch21-sources";
import { baseJumpPins, knifeFlightPins } from "./batch21-pins";

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/* ---------------------------------------------------------------------------
 * Knife flights. Names and district split from The Games Wiki (Dec 5). The
 * names and the total of 40 agree with PowerPyx and GAMES.GG. PowerPyx files
 * them as "Vice City" and "Vice Beach" only, so district labels are the wiki's.
 * ------------------------------------------------------------------------- */
type Flight = [name: string, gap: string, area: string, pin?: string];

const flightGroup = (heading: string, flights: Flight[], district: string, pin: string) => ({
  heading,
  itemPages: false,
  items: flights.map(
    ([name, gap, area, itemPin]): CollectibleItem => ({
      slug: slugify(name),
      name,
      value: area,
      line: gap,
      facts: [
        { label: "District", value: district },
        { label: "Area", value: area },
      ],
      pin: knifeFlightPins[name] ?? itemPin ?? pin,
    })
  ),
});

const knifeGroups = [
  flightGroup(
    "Downtown (14)",
    [
      ["Clarissa Hotel East", "Southern tower of the Clarissa and the ShoreFront building.", "Southern Downtown"],
      ["Clarissa Hotel South", "The Clarissa's southeastern and southwestern towers.", "Southern Downtown"],
      ["Clarissa Hotel North", "The Clarissa's southeastern and northeastern towers.", "Southern Downtown"],
      ["PJ Butlin Baron", "The two Hobbs Milford Towers that stand above PJ Butlin Baron.", "Southern Downtown"],
      ["Rico Huxley Hotels", "Between the Pike Financial Center and the Rico Huxley Hotel, over SE 2nd Ave.", "Southern Downtown"],
      ["Shorefront HQ", "Between the ShoreFront building and the Pike Financial Center, over Catalan Blvd.", "Southern Downtown"],
      ["LNB HQ", "The LNB tower and the Megamundo tower of the Sterling Tower building.", "Southern Downtown"],
      ["BAM1 Condominiums", "Rico Huxley Hotels and the BAM1 Condominiums, over SE 3rd St.", "Southern Downtown"],
      ["Moon", "The Heath Tower and the Moon apartments, over SW 2nd St.", "Southern Downtown"],
      ["Leonida Point Apartments", "The BuckMe building and Leonida Point Apartments, over East Royale St.", "Central Downtown"],
      ["Arcadia Towers Apartments", "The two towers of Arcadia Towers Apartments.", "Central Downtown"],
      ["Nauticus Condominiums", "Derwent Towers and Nauticus Condominiums, over NE 6th St.", "Northern Downtown"],
      ["Derwent Towers", "Derwent Towers and the Flora Hotel, over NE 7th St, facing the Sahara Arena.", "Northern Downtown"],
      ["Flora Hotel", "Not between two buildings: through the gap in the side of the Flora Hotel, just above its logo.", "Facing the Sahara Arena"],
    ],
    "Downtown",
    "confirmed:downtown-vice-city"
  ),
  flightGroup(
    "Tequesta (8)",
    [
      ["Dock of the Bay Condominiums", "The two waterfront condominium buildings.", "Eastern Tequesta"],
      ["Grand Majestic Aparthotel", "The Grand Majestic and the International Online Unlimited building.", "Southern Tequesta"],
      ["Tequesta Tides Hotel & Spa North", "The central and northern towers of the Tequesta Tides.", "Northeastern Tequesta"],
      ["Tequesta Tides Hotel & Spa South", "The central and southern towers of the Tequesta Tides.", "Northeastern Tequesta"],
      ["Tequesta on the Water Apartments", "The two apartment towers, over the construction site.", "Northern Tequesta"],
      ["Neo Paloma Apartments", "Neo Paloma Apartments and the Temple Parks Offices.", "Northern Tequesta"],
      ["Aurum Condominiums", "Through the opening in the middle of the building. Some lists spell it Aurium.", "Northeastern Tequesta"],
      ["One Stracathro Tower", "One Stracathro Tower and the Penny Haus building, over Yucatan Ct.", "Tequesta"],
    ],
    "Tequesta",
    "confirmed:tequesta"
  ),
  flightGroup(
    "Vice Beach (6)",
    [
      ["Positano Towers", "The two buildings of Positano Towers.", "Southern Vice Beach"],
      ["Lampedusa", "The two buildings of the Lampedusa resort.", "Northern Vice Beach"],
      ["The Zaffre", "The two towers of the Zaffre resort.", "Northern Vice Beach"],
      ["Jia Luxury Condos", "Jia Luxury Condos and the Zaffre tower, above the road.", "Northern Vice Beach"],
      ["The Wash Haus", "Maison Estaque and the Wash Haus.", "Northern Vice Beach"],
      ["Maison Estaque", "Maison Estaque and the Crimson Palms Condominiums.", "Northern Vice Beach"],
    ],
    "Vice Beach",
    "confirmed:vice-city"
  ),
  flightGroup(
    "Peacock Bay (6)",
    [
      ["Peacock Bay Luxury Condominiums North", "The northern pair of towers.", "Peacock Bay"],
      ["Peacock Bay Luxury Condominiums South", "The southern pair of towers.", "Peacock Bay"],
      ["Peacock Bay Luxury Condominiums East", "The eastern pair of towers.", "Peacock Bay"],
      ["The Fitz-Gerald", "The two towers of the Fitz-Gerald building.", "Peacock Bay"],
      ["The Fitz-Gerald North", "The Fitz-Gerald and the northern Peacock Bay tower, over South Vice Ave.", "Peacock Bay"],
      ["The Fitz-Gerald South", "The southern Fitz-Gerald tower and the middle Peacock Bay building.", "Peacock Bay"],
    ],
    "Peacock Bay",
    "confirmed:peacock-bay"
  ),
  flightGroup(
    "Bayside (3), Ocean Beach (2) and Washington Beach (1)",
    [
      ["Aida Towers", "The two towers of the Aida Towers building.", "Southern Bayside", "confirmed:vice-city"],
      ["Archipelago Apartments", "The northern pair of Archipelago Apartments towers.", "Southern Bayside", "confirmed:vice-city"],
      ["Tidemark", "The Tidemark building and the apartments beside it, over an alley.", "Central Bayside", "confirmed:vice-city"],
      ["Harrison Harbor", "The pair of towers that make up the Harrison Harbor building.", "Western Ocean Beach", "confirmed:ocean-beach"],
      ["The Amalfi", "The Amalfi tower and the building next door, over the narrow alley.", "Northeastern Ocean Beach", "confirmed:ocean-beach"],
      ["Brandy Carmine", "The two towers of the Brandy Carmine building.", "Northern Washington Beach", "confirmed:washington-beach"],
    ],
    "Bayside, Ocean Beach and Washington Beach",
    "confirmed:vice-city"
  ),
];

/* ---------------------------------------------------------------------------
 * Base jumps. Names and counties from PowerPyx (Nov 20). GameSpot (Nov 19)
 * agrees on 25 and names three of the places.
 * ------------------------------------------------------------------------- */
const jump = (
  name: string,
  county: string,
  note: string,
  pin?: string,
  area?: string
): CollectibleItem => ({
  slug: slugify(name),
  name,
  value: county,
  line: note,
  facts: [{ label: "County", value: county }, ...(area ? [{ label: "Area", value: area }] : [])],
  pin: baseJumpPins[name] ?? pin,
});

const baseJumpGroups = [
  {
    heading: "Vice City towers (Vice-Dale County)",
    itemPages: false,
    items: [
      jump("Maven Residences", "Vice-Dale", "The Maven Residences building in downtown Vice City.", "confirmed:downtown-vice-city", "Downtown Vice City"),
      jump("Crimson Palms", "Vice-Dale", "The Crimson Palms Condominiums in Washington Beach.", "confirmed:washington-beach", "Washington Beach"),
      jump("Rico Huxley Hotels", "Vice-Dale", "The Rico Huxley Hotel in Tequesta.", "confirmed:tequesta", "Tequesta"),
      jump("Tequesta Tides Hotel & Spa South", "Vice-Dale", "One of three jumps at the same hotel and spa, listed by side.", "confirmed:tequesta"),
      jump("Tequesta Tides Hotel & Spa West", "Vice-Dale", "The second Tequesta Tides jump, on the west side.", "confirmed:tequesta"),
      jump("Tequesta Tides Hotel & Spa North", "Vice-Dale", "The third Tequesta Tides jump, on the north side.", "confirmed:tequesta"),
      jump("Eternity Apartments", "Vice-Dale", "One of the Vice-Dale County jumps."),
      jump("The Borough Condominiums", "Vice-Dale", "One of the Vice-Dale County jumps."),
      jump("Sahara Tower", "Vice-Dale", "One of the Vice-Dale County jumps."),
      jump("Fenestra Plaza", "Vice-Dale", "One of the Vice-Dale County jumps."),
      jump("Pike Financial Center", "Vice-Dale", "The Pike Financial Center, which is also a landmark for a knife flight.", "confirmed:downtown-vice-city"),
      jump("Heath Bank", "Vice-Dale", "One of the Vice-Dale County jumps."),
      jump("Valdemar on the River", "Vice-Dale", "One of the Vice-Dale County jumps."),
      jump("Vice Civic Center", "Vice-Dale", "One of the Vice-Dale County jumps."),
      jump("Arcadia Towers South", "Vice-Dale", "The south jump of two at Arcadia Towers.", "confirmed:downtown-vice-city"),
      jump("Arcadia Towers East", "Vice-Dale", "The east jump of two at Arcadia Towers.", "confirmed:downtown-vice-city"),
      jump("The Sumerian", "Vice-Dale", "One of the Vice-Dale County jumps."),
      jump("One Stracathro Tower", "Vice-Dale", "One Stracathro Tower, which also has a knife flight.", "confirmed:tequesta"),
      jump("Archipelago Apartments North", "Vice-Dale", "The north side of the Archipelago Apartments."),
      jump("High Life Hotel", "Vice-Dale", "One of the Vice-Dale County jumps."),
      jump("La Villette", "Vice-Dale", "One of the Vice-Dale County jumps."),
      jump("Bluegrass Antenna Mast", "Vice-Dale", "An antenna mast, one of the few jumps that is not off a Vice City building."),
    ],
  },
  {
    heading: "Outside the city",
    itemPages: false,
    items: [
      jump("Providence Canyon Antenna Mast", "Kelly", "The only base jump in Kelly County, off an antenna mast."),
      jump("Mount Kalaga", "Lummox", "A mountain jump, the first of two in Lummox County.", "confirmed:mount-kalaga-national-park"),
      jump("Kalaga Outcrop", "Lummox", "The second Lummox County jump, at an outcrop by the mountain.", "confirmed:mount-kalaga-national-park"),
    ],
  },
];

/* ---------------------------------------------------------------------------
 * Under the bridges. County totals from PowerPyx and The Games Wiki (they
 * agree). Bridge names are the ones both lists use. MapPulse groups the same
 * 202 by region instead of county, so only its total is used.
 * ------------------------------------------------------------------------- */
const bridgeGroups = [
  {
    heading: "By county",
    itemPages: false,
    items: [
      {
        slug: "bridges-vice-dale-county",
        name: "Vice-Dale County",
        value: "67 bridges",
        line: "The most bridges, from the Balsero overpasses to the Catalan Key bridges and the Washington Beach footbridges.",
        facts: [{ label: "Examples", value: "Balsero Overpass West, Omega Parkway, Tequesta Bridge, Port VC Bridge, Starfish Island, Atlantic Avenue" }],
        pin: "confirmed:vice-city",
      },
      {
        slug: "bridges-kelly-county",
        name: "Kelly County",
        value: "51 bridges",
        line: "Rivers, rail lines and a whole run of raceway bridges.",
        facts: [{ label: "Examples", value: "Kalaga River Mouth, Buckskin Swamp Channels, Gellhorn International Raceway, Graffiti Bridge, Emerald Bridge" }],
        pin: "confirmed:port-gellhorn",
      },
      {
        slug: "bridges-mariana-county",
        name: "Mariana County",
        value: "35 bridges",
        line: "Island causeways and creek crossings from Key Lento to Capri.",
        facts: [{ label: "Examples", value: "Lento Causeway, Keylime Causeway, Isla Maldia, Bobcat Key, Watson Bay, Capri Island" }],
        pin: "confirmed:bobcat-key",
      },
      {
        slug: "bridges-leonard-county",
        name: "Leonard County",
        value: "32 bridges",
        line: "Belville's canals and railroads, and the Tybee Channel and Leith River bridges around Waning Sands.",
        facts: [{ label: "Examples", value: "Belville Canal East, Caledonia Boulevard, Tybee Channel Central, Leith River South, Evergreen Mall Bridge" }],
        pin: "confirmed:belville",
      },
      {
        slug: "bridges-lummox-county",
        name: "Lummox County",
        value: "17 bridges",
        line: "The smallest set, in and around Mount Kalaga National Park and Moreau.",
        facts: [{ label: "Examples", value: "West Kalaga Overpass, West Moreau Railroad, Macalister Gold Mine, Kalaga Reservoir, Millport Overpass" }],
        pin: "confirmed:mount-kalaga-national-park",
      },
    ],
  },
  {
    heading: "Clusters worth doing in one flight",
    itemPages: false,
    items: [
      {
        slug: "cluster-balsero",
        name: "Balsero and the flea market",
        value: "About 16",
        line: "Overpasses, the S-17 Canal Swing Bridge, the Leonida canal bridges and four Tisha-Wocka Flea Market bridges sit within a short hop of each other.",
        facts: [{ label: "County", value: "Vice-Dale" }],
        pin: "confirmed:balsero",
      },
      {
        slug: "cluster-raceway",
        name: "Gellhorn raceway",
        value: "9 bridges",
        line: "Overpasses, the paddock, the parking area, the stands and Gellhorn Rally X are all named separate bridges.",
        facts: [{ label: "County", value: "Kelly" }],
        pin: "confirmed:port-gellhorn",
      },
      {
        slug: "cluster-belville",
        name: "Belville canals and rails",
        value: "11 bridges",
        line: "Four canal bridges, the town and east overpasses, two railroads, Caledonia Boulevard, County Route 62 and the S-17 Canal Drawbridge North.",
        facts: [{ label: "County", value: "Leonard" }],
        pin: "confirmed:belville",
      },
      {
        slug: "cluster-tybee",
        name: "Tybee Channel and Waning Sands",
        value: "About 14",
        line: "Six Tybee Channel bridges, three Waning Sands bridges, three Leith River bridges, Evergreen Mall Bridge and West Mall Drive.",
        facts: [{ label: "County", value: "Leonard" }],
        pin: "confirmed:waning-sands",
      },
      {
        slug: "cluster-downtown-keys",
        name: "Downtown and the Catalan keys",
        value: "About 10",
        line: "Downtown Southeast and Southwest, Port VC Bridge, Gloriana Key, Catalan Key and Starfish Island.",
        facts: [{ label: "County", value: "Vice-Dale" }],
        pin: "confirmed:downtown-vice-city",
      },
      {
        slug: "cluster-isla-maldia-bobcat",
        name: "Isla Maldia and Bobcat Key",
        value: "6 bridges",
        line: "Three each along the island chains in Mariana County.",
        facts: [{ label: "County", value: "Mariana" }],
        pin: "confirmed:bobcat-key",
      },
    ],
  },
];

/* ---------------------------------------------------------------------------
 * Gang operations. Operation names and gang totals from PowerPyx (Nov 18).
 * Regions and key valuables from Game Rant (Dec 3). The two agree on the
 * operations. Region labels for three spots differ between guides.
 * ------------------------------------------------------------------------- */
type Op = [name: string, region: string, valuables: string, pin?: string];

const opGroup = (heading: string, ops: Op[], gang: string) => ({
  heading,
  itemPages: false,
  items: ops.map(
    ([name, region, valuables, pin]): CollectibleItem => ({
      slug: slugify(name),
      name,
      value: region,
      line: `A ${gang} spot. ${valuables}`,
      facts: [
        { label: "Gang", value: gang },
        { label: "Region", value: region },
      ],
      pin,
    })
  ),
});

const diff = "Sources differ";

const opsGroups = [
  opGroup(
    "Kingfishers (3)",
    [
      ["Fishing Shacks", "Grassrivers", "Game Rant lists a W-22 small-game rifle variant.", "confirmed:grassrivers"],
      ["Sunrise RV Park", "Grassrivers", "Two safes and a unique revolver, per Game Rant. We did this camp ourselves.", "confirmed:grassrivers"],
      ["Manatee Motel", "Grassrivers", "A safe and a unique sniper rifle, per Game Rant.", "confirmed:grassrivers"],
    ],
    "Kingfishers"
  ),
  opGroup(
    "Kolt & Associates (5)",
    [
      ["Kingpin Bowling", "Port Gellhorn", "A safe and a unique shotgun, per Game Rant.", "confirmed:port-gellhorn"],
      ["June Warehouse", "Port Gellhorn", "A safe, a unique SMG and a vehicle, per Game Rant.", "confirmed:port-gellhorn"],
      ["La Cascara Motel", "Port Gellhorn", "A safe, a unique SMG and a vehicle, per Game Rant.", "confirmed:port-gellhorn"],
      ["Brooks Boatworks", "Port Gellhorn", "Two safes, a unique rifle and a vehicle, per Game Rant. A wall map in the office lists the codes.", "confirmed:port-gellhorn"],
      ["Stash House", "Port Gellhorn", "A safe and a unique assault rifle, per Game Rant.", "confirmed:port-gellhorn"],
    ],
    "Kolt & Associates"
  ),
  opGroup(
    "M7 (2)",
    [
      ["Nova Auto Junkyard (M7 compound)", "Hamlet", "A safe, a unique assault rifle and a vehicle, per Game Rant.", "confirmed:hamlet"],
      ["M7 Weed Grow", "East Lummox County", "Two safes, a unique SMG and a vehicle, per Game Rant."],
    ],
    "M7"
  ),
  opGroup(
    "La Polilla Negra (2)",
    [
      ["Palmer Fishing Warehouse", "Bobcat Key", "A safe, a watch and a unique assault rifle, per Game Rant.", "confirmed:bobcat-key"],
      ["Watson Bay Safehouse", "Watson Bay", "Safe code 1819 per GAMES.GG and Insider Gaming. Game Rant lists a unique rifle, a watch and a Black Moth Kamacho.", "confirmed:watson-bay"],
    ],
    "La Polilla Negra"
  ),
  opGroup(
    "Final Chapter (4)",
    [
      ["Farm Fix Meth Lab", "Belville", "A safe, a unique shotgun and a vehicle, per Game Rant.", "confirmed:belville"],
      ["Biker Hideout", diff, "A safe, a unique revolver and a vehicle, per Game Rant."],
      ["Irons Building Supply", "Ambrosia", "A safe and a unique shotgun, per Game Rant.", "confirmed:ambrosia"],
      ["Hog Stars Garage", "Ambrosia", "A safe, a unique shotgun and the Devil's Rope Gauntlet.", "confirmed:ambrosia"],
    ],
    "Final Chapter"
  ),
  opGroup(
    "San4San (5)",
    [
      ["Janjak's Garage", "La Perle", "A safe, a unique assault rifle and a vehicle, per Game Rant.", "confirmed:la-perle"],
      ["Parlor Apartments", "Rockridge", "A safe and a unique shotgun, per Game Rant."],
      ["Illegal Sneaker Trade", "La Perle", "A safe. The code is on our safe codes page.", "confirmed:la-perle"],
      ["La Perle Trap House", "La Perle", "A vehicle and a unique SMG, per Game Rant.", "confirmed:la-perle"],
      ["Sound4Sound Studio", "Stockyard", "A safe, a unique pistol and a vehicle, per Game Rant.", "confirmed:stockyard"],
    ],
    "San4San"
  ),
  opGroup(
    "PTT Youngin$ (2, plus 1 extra)",
    [
      ["Southside Trap House", "Southside", "A watch, per Game Rant.", "confirmed:southside-vice-city"],
      ["Kamar Devon Community Center", "Southside", "A unique pistol and a second key valuable, per Game Rant.", "confirmed:southside-vice-city"],
      ["Illegal Goods Store", "Southside", "PowerPyx says this third PTT robbery is an Ultimate Edition extra that does not count for 100%.", "confirmed:ptt-youngins-illegal-goods-store"],
    ],
    "PTT Youngin$"
  ),
  opGroup(
    "Guardia Brothers (3)",
    [
      ["Casa Guardia", "Little Cuba", "A safe, a watch, a vehicle and a unique assault rifle, per Game Rant. We did this one ourselves.", "confirmed:little-cuba"],
      ["Saber Shipping Yard", diff, "A safe, a watch and a unique SMG, per Game Rant."],
      ["Saber Shipping Facility", "Little Cuba, Vice City", "A safe, a unique pistol and a vehicle, per Game Rant. We did this one ourselves.", "confirmed:little-cuba"],
    ],
    "Guardia Brothers"
  ),
  opGroup(
    "Other criminals (13)",
    [
      ["Leonida Carrier Warehouse", "Balsero", "We did this one. Safe code 9256, a GRX 556 rifle and the camo Gunrunner Kamacho.", "confirmed:balsero"],
      ["Slator Towing Inc", "Salton", "A safe and a vehicle, per Game Rant.", "confirmed:salton"],
      ["Chatfield Storage & Logistics", "Waxman Island", "A safe, a unique pistol and a vehicle, per Game Rant."],
      ["Mill Station Radar Base", "Grassrivers", "A guarded station with a lab inside and a safe. Game Rant also lists a shotgun.", "confirmed:grassrivers"],
      ["Industrial Weed Grow", "North Mariana County", "A safe, a unique SMG and a vehicle, per Game Rant."],
      ["Cigar Import Front", "La Perle", "A safe, per Game Rant.", "confirmed:la-perle"],
      ["Ocean Beach Lab", "Ocean Beach", "A safe and a unique pistol, per Game Rant.", "confirmed:ocean-beach"],
      ["Vespucci Mansion", "Vespucci Island", "Two safes, a unique assault rifle and a vehicle, per Game Rant."],
      ["Gas Station Meth Front", "Emerald Springs", "A safe, per Game Rant."],
      ["Walker Farm", "Frogswater", "A safe, per Game Rant."],
      ["Backroom Weed Front", "Port Gellhorn", "A safe, per Game Rant.", "confirmed:port-gellhorn"],
      ["Exotic Animals Front", "Key Lento", "A safe, per Game Rant."],
      ["Carter Mining Boathouse", "Bonanza", "A safe, per Game Rant."],
    ],
    "Other criminals"
  ),
];

/* ---------------------------------------------------------------------------
 * Snapmatic animals. Clues, places and rewards from PowerPyx (Nov 30) and Push
 * Square. The two agree on the nine animals and on the clues. Rewards for the
 * panther, coyote and white fox are PowerPyx's only. The gun differs.
 * ------------------------------------------------------------------------- */
const animal = (
  name: string,
  reward: string,
  line: string,
  clue: string,
  county: string,
  pin?: string,
  extra?: { label: string; value: string }[]
): CollectibleItem => ({
  slug: slugify(name),
  name,
  value: reward,
  line,
  facts: [{ label: "Bret's clue", value: clue }, { label: "County", value: county }, ...(extra ?? [])],
  pin,
});

const snapmaticGroups = [
  {
    heading: "Six standalone hunts",
    itemPages: false,
    items: [
      animal("Unique Black Bear", "$6,800 to $12,000", "A bigger bear than usual, with red and black rope around its neck, on the wetland side of Hamlet.", "Seen south of Hamlet", "Sources differ", "confirmed:hamlet"),
      animal("Unique Crocodile", "$16,250 to $28,250", "A large dark crocodile with pale markings, on an island on the west side of Cottonmouth Lake.", "Lurks between Wetman Bay and Cottonmouth Lake", "Mariana", undefined, [{ label: "Name", value: "PowerPyx calls it the Snapmatic Alligator" }]),
      animal("Golf Course Alligator", "$14,250 to $25,000", "A pale alligator by the fourth hole at Leaf Links. Course security does not like a long gun in view.", "Seen near the 4th hole at Leaf Links", "Vice-Dale"),
      animal("Unique Wild Boar", "$10,500 to $18,250", "A boar with a striking black and white coat and a big mane, near the old radar station on Wild Hog Point.", "Roams near the old radar station on Wild Hog Point", "Kelly", "confirmed:port-gellhorn"),
      animal("Unique Swamp Alligator", "$7,900 to $13,750", "A big green and yellow alligator among the islands round the central outpost of Buckskin Swamp.", "Somewhere deep inside Buckskin Swamp", "Kelly"),
      animal("Unique Buck", "$6,400 to $11,250", "A buck with huge antlers on the coast northeast of Grayson.", "Near the coast northeast of Grayson", "Lummox"),
    ],
  },
  {
    heading: "Three that are also Target Decks",
    itemPages: false,
    items: [
      animal("Snapmatic Panther", "$8,600 to $15,000", "One aggressive panther on Belpoint Island, reached by boat or helicopter. Keep your distance.", "Stalking on Belpoint Island", "Mariana", "confirmed:capri", [{ label: "Note", value: "Reward range from PowerPyx only" }]),
      animal("Snapmatic Coyote", "$9,500 to $16,750", "A light brown, golden-coated coyote in the farmland north of Belville. It is small enough to carry to Bret's shop yourself.", "Prowling around farms north of Belville", "Leonard", "confirmed:belville", [{ label: "Note", value: "Reward range from PowerPyx only" }]),
      animal("Snapmatic White Fox", "$10,500 to $18,250", "A white fox in the grassland west of Emerald Springs, near the small ponds and the highway. It runs if you get close.", "Seen near Howe Dairy in north Emerald Springs", "Kelly", undefined, [{ label: "Note", value: "Reward range from PowerPyx only" }]),
    ],
  },
];

export const batch21CollectibleGuides: CollectibleGuide[] = [
  {
    slug: "knife-flights",
    title: "Knife flights",
    heading: "Knife flights: all 40 gaps in Vice City",
    metaTitle: "GTA 6 Knife Flights – All 40 Locations by District",
    metaDescription:
      "All 40 GTA 6 knife flights by district, how to fly them sideways in any plane, how they count toward the Cunning Stunts trophy and 100%, and the Black Dragon Mallard reward. Unofficial.",
    line: "40 sideways gaps between Vice City towers.",
    intro:
      "A knife flight is a gap between two tall buildings that you fly through with your plane rolled on its side. There are 40, all in the towers of Vice City, and they are one of the four stunt types. Any plane works. The trick is the roll: fly straight and level and the stunt will not count.",
    quick: [
      { label: "Knife flights", value: "40" },
      { label: "Where", value: "Vice City towers only" },
      { label: "What flies", value: "Any plane" },
      { label: "Trophy", value: "Cunning Stunts (250 stunts of any type)" },
      { label: "For 100%", value: "Any 300 of the 397 stunts" },
      { label: "Track them", value: "Progress > Activities > Stunts" },
    ],
    tips: [
      {
        label: "Roll first, then thread",
        value:
          "Point one wing at the sky and the other at the ground before you reach the gap. Level wings do not count, so the roll has to be done by the time you pass the buildings",
      },
      {
        label: "Approach from far out",
        value:
          "Line up for the middle of the gap from a long way away, so you have time to roll and correct. Straighten up as soon as you clear the buildings",
      },
      {
        label: "One gap at a time",
        value:
          "Downtown is packed with towers and ledges. Land or climb away between tries instead of chasing the next gap in a panic",
      },
      {
        label: "Two are not gaps",
        value:
          "Flora Hotel and Aurum Condominiums are openings through a single building rather than gaps between two",
      },
      {
        label: "Check the map names",
        value:
          "After your first one, Map > Exploration > Stunt Spots > Knife Flights lists every flight by name and keeps finished ones marked. Match the names below against it",
      },
    ],
    groups: [
      ...knifeGroups,
      {
        heading: "The reward",
        itemPages: false,
        items: [
          {
            slug: "black-dragon-mallard",
            name: "Black Dragon Mallard",
            value: "Knife flight reward",
            line: "A one-off Lapwing Mallard with its own livery from the Leonida Man standout set, given for completing knife flights. How many you need is not stated, and it cannot be registered.",
            facts: [
              { label: "Plane", value: "Lapwing Mallard in a unique livery" },
              { label: "Registration", value: "Cannot be registered" },
            ],
          },
        ],
      },
    ],
    itemsLabel: "More knife flights",
    mapLinks: [
      { pin: "confirmed:downtown-vice-city", label: "Downtown Vice City" },
      { pin: "confirmed:tequesta", label: "Tequesta" },
      { pin: "confirmed:peacock-bay", label: "Peacock Bay" },
      { pin: "confirmed:ocean-beach", label: "Ocean Beach" },
      { pin: "confirmed:washington-beach", label: "Washington Beach" },
    ],
    related: [
      { href: "/collectibles/stunt-jumps", label: "Stunt jumps and stunt totals" },
      { href: "/collectibles/base-jumps", label: "Base jumps" },
      { href: "/collectibles/under-the-bridges", label: "Under the bridges" },
      { href: "/guides/100-percent-completion", label: "100% completion" },
      { href: "/guides/planes-boats-and-bikes", label: "Planes, boats and bikes" },
    ],
    faqs: [
      {
        question: "How many knife flights are in GTA 6?",
        answer:
          "40, all in Vice City: 14 in Downtown, 8 in Tequesta, 6 each in Vice Beach and Peacock Bay, 3 in Bayside, 2 in Ocean Beach and 1 in Washington Beach. District labels follow The Games Wiki, because other guides group them more loosely.",
        sources: knifeSources,
      },
      {
        question: "How do you do a knife flight in GTA 6?",
        answer:
          "Fly any plane at the gap between two buildings and roll it about 90 degrees so the wings point up and down. Level flight through the gap does not count.",
        sources: knifeSources,
      },
      {
        question: "Do knife flights count for the Cunning Stunts trophy?",
        answer:
          "Yes. The trophy needs 250 stunts of any type. The 100% checklist needs 300 of the 397 stunts, which are 130 stunt jumps, 202 under the bridges, 40 knife flights and 25 base jumps. You do not need to finish any one type.",
        sources: knifeSources,
      },
      {
        question: "What do you get for finishing the knife flights?",
        answer:
          "The Black Dragon Mallard, a one-off Lapwing Mallard from the Leonida Man standout set. It is given for completing knife flights, though the number you need is not stated, and it cannot be registered.",
        sources: mallardSources,
      },
      {
        question: "Is it Aurum or Aurium Condominiums?",
        answer:
          "Sources differ. The Games Wiki spells it Aurum and PowerPyx spells it Aurium. It is the flight through the opening in the middle of the Tequesta tower, so match it by the name on your own map.",
        sources: knifeSources,
      },
    ],
    sources: knifeSources,
  },
  {
    slug: "base-jumps",
    title: "Base jumps",
    heading: "Base jumps: all 25 parachute challenges",
    metaTitle: "GTA 6 Base Jumps – All 25 Locations and How to Land Them",
    metaDescription:
      "All 25 GTA 6 base jump locations, how to steer through the rings, slow down and land in the pink circle, and how they count toward the Cunning Stunts trophy and 100%. Unofficial.",
    line: "25 parachute courses off towers and peaks.",
    intro:
      "Base jumps are parachute courses. You jump off a high spot, steer through the rings, and land in the marked circle. There are 25, nearly all of them on Vice City towers, plus an antenna mast in Kelly County and two peaks in Lummox County. A parachute is provided at each start, so you can arrive with nothing.",
    quick: [
      { label: "Base jumps", value: "25" },
      { label: "Vice-Dale County", value: "22" },
      { label: "Kelly and Lummox", value: "1 and 2" },
      { label: "Parachute", value: "Provided at every jump, or bring your own" },
      { label: "Trophy", value: "Cunning Stunts (250 stunts of any type)" },
      { label: "Map icon", value: "Purple parachute" },
    ],
    tips: [
      {
        label: "Spot the start",
        value:
          "A base jump is marked by a parachute on the ground between two cones, with some energy drinks beside it, and a purple parachute icon on the map",
      },
      {
        label: "Jump between the cones",
        value:
          "Walk to the edge and press the jump button. Press it again in the air to open the parachute. GameSpot advises jumping directly between the two cones",
      },
      {
        label: "Brake for tight rings",
        value:
          "Hold the same button to pull the canopy up and shed speed. You cannot do it forever, but it is enough to hit a ring and then turn for the next one",
      },
      {
        label: "Land by ditching the chute",
        value:
          "Do not fly into the ground. When you are over the pink landing ring, press Triangle or Y to drop the parachute and land on your feet",
      },
      {
        label: "Par time",
        value:
          "Hold Square or X to restart a bad run. Guides differ on the par time: PowerPyx says finishing at any time counts for your stunt total, and GameSpot says to beat the par time. Finish first, then chase the time",
      },
    ],
    groups: baseJumpGroups,
    itemsLabel: "More base jumps",
    mapLinks: [
      { pin: "confirmed:downtown-vice-city", label: "Downtown Vice City" },
      { pin: "confirmed:tequesta", label: "Tequesta" },
      { pin: "confirmed:washington-beach", label: "Washington Beach" },
      { pin: "confirmed:mount-kalaga-national-park", label: "Mount Kalaga" },
    ],
    related: [
      { href: "/collectibles/stunt-jumps", label: "Stunt jumps and stunt totals" },
      { href: "/collectibles/knife-flights", label: "Knife flights" },
      { href: "/collectibles/under-the-bridges", label: "Under the bridges" },
      { href: "/guides/100-percent-completion", label: "100% completion" },
    ],
    faqs: [
      {
        question: "How many base jumps are in GTA 6?",
        answer:
          "25. PowerPyx counts 22 in Vice-Dale County, 1 in Kelly County and 2 in Lummox County. GameSpot also lists 25.",
        sources: baseJumpSources,
      },
      {
        question: "How do you land a base jump in GTA 6?",
        answer:
          "Steer through the pink ring checkpoints, then position yourself above the pink ring on the ground and press Triangle or Y to ditch the parachute. Flying the canopy into the ground fails the jump.",
        sources: baseJumpSources,
      },
      {
        question: "Do you need your own parachute for a base jump?",
        answer:
          "No. A parachute sits at the start of each base jump, so you can use it or bring your own.",
        sources: baseJumpSources,
      },
      {
        question: "Do you have to beat the par time for 100%?",
        answer:
          "Sources differ. PowerPyx says finishing the base jump in any time counts it as completed for the checklist. GameSpot describes beating the par time as the way to complete it successfully. Finish it first, and retry if you want the time.",
        sources: baseJumpSources,
      },
      {
        question: "Where can you track base jumps?",
        answer:
          "Under Progress > Activities > Stunts > Base Jumps, and on the map under Exploration > Stunt Spots > Base Jumps once you have found one. Each jump has its own name and stays marked after you finish it.",
        sources: baseJumpSources,
      },
    ],
    sources: baseJumpSources,
  },
  {
    slug: "under-the-bridges",
    title: "Under the bridges",
    heading: "Under the bridges: all 202 stunt flights",
    metaTitle: "GTA 6 Under the Bridges – All 202 Locations by County",
    metaDescription:
      "All 202 GTA 6 under-the-bridge stunts by county, the clusters you can do in one flight, how to fly them cleanly in a plane or helicopter, and how they count toward 100%. Unofficial.",
    line: "202 bridges to fly under. The biggest stunt group.",
    intro:
      "Under the bridges is the largest stunt type: 202 of the 397. You fly a plane or a helicopter beneath a bridge, overpass, footbridge or railroad crossing, and it registers when you come out the other side cleanly. You never need all of them. The 100% checklist asks for 300 stunts of any type, so the bridges are where most people get their count.",
    quick: [
      { label: "Bridges", value: "202" },
      { label: "Vice-Dale", value: "67" },
      { label: "Kelly", value: "51" },
      { label: "Mariana", value: "35" },
      { label: "Leonard and Lummox", value: "32 and 17" },
      { label: "What flies", value: "Plane or helicopter" },
    ],
    tips: [
      {
        label: "Straight and clean",
        value:
          "Line up between the supports and fly at the bridge head-on, not at an angle. If you clip it, or you do not fly away cleanly, the bridge will most likely not count",
      },
      {
        label: "Stay airborne",
        value:
          "Touching the water under the bridge fails it, and you cannot taxi a seaplane underneath. You have to be flying when you pass through",
      },
      {
        label: "Pick a small plane",
        value:
          "PowerPyx recommends the Lapwing Mallard, the smallest plane with the shortest wingspan, and says it spawns in a Kelly County hangar and a Leonard County hangar. Save and reload if it is not there. A helicopter can slow right down for the tightest spans",
      },
      {
        label: "Avoid traffic",
        value:
          "PowerPyx saw much less road traffic between 10 PM and 5 AM in game, which helps for bridges over busy roads",
      },
      {
        label: "Do them in clusters",
        value:
          "Bridges bunch up. Fly the whole Balsero run, the raceway or the Belville canals in one go instead of crossing the map for single bridges",
      },
    ],
    groups: bridgeGroups,
    itemsLabel: "More under-the-bridge stunts",
    mapLinks: [
      { pin: "confirmed:balsero", label: "Balsero" },
      { pin: "confirmed:belville", label: "Belville" },
      { pin: "confirmed:waning-sands", label: "Waning Sands" },
      { pin: "confirmed:port-gellhorn", label: "Port Gellhorn" },
      { pin: "confirmed:bobcat-key", label: "Bobcat Key" },
      { pin: "confirmed:mount-kalaga-national-park", label: "Mount Kalaga" },
    ],
    related: [
      { href: "/collectibles/stunt-jumps", label: "Stunt jumps and stunt totals" },
      { href: "/collectibles/knife-flights", label: "Knife flights" },
      { href: "/collectibles/base-jumps", label: "Base jumps" },
      { href: "/guides/planes-boats-and-bikes", label: "Planes, boats and bikes" },
      { href: "/guides/100-percent-completion", label: "100% completion" },
    ],
    faqs: [
      {
        question: "How many under-the-bridge stunts are in GTA 6?",
        answer:
          "202. The Games Wiki says some guides round it to 200, but the full list has 202 entries. By county that is Vice-Dale 67, Kelly 51, Mariana 35, Leonard 32 and Lummox 17.",
        sources: bridgeSources,
      },
      {
        question: "How do you complete an under-the-bridge stunt?",
        answer:
          "Fly a plane or helicopter under the bridge. It registers as you pass beneath, but only if you do not hit the bridge or the water and you fly away cleanly.",
        sources: bridgeSources,
      },
      {
        question: "Can you do under-the-bridge stunts in a helicopter?",
        answer:
          "Yes. The Games Wiki and PowerPyx both say a plane or a helicopter works. A helicopter can slow right down, which helps on tight spans.",
        sources: bridgeSources,
      },
      {
        question: "Do you need all 202 bridges for 100%?",
        answer:
          "No. 100% needs any 300 of the 397 stunts across all four types, and the Cunning Stunts trophy needs 250. You can skip the bridges you find hardest.",
        sources: bridgeSources,
      },
      {
        question: "How do you see which bridges are left?",
        answer:
          "Open Progress > Activities > Stunts, highlight Under the Bridges and press R3 to see progress by region. On the map, Exploration > Stunt Spots > Under the Bridges lists the finished ones by name.",
        sources: bridgeSources,
      },
    ],
    sources: bridgeSources,
  },
  {
    slug: "gang-operations",
    title: "Gang operations",
    heading: "Gang operations: all 40 illegal operations",
    metaTitle: "GTA 6 Gang Operations – All 40 Illegal Operations by Gang",
    metaDescription:
      "All 40 GTA 6 illegal operations by gang, where each one is, what is inside, safe codes we have checked, and how the Pest Control trophy and 100% count them. Unofficial.",
    line: "40 gang spots with a safe and key valuables.",
    intro:
      "Illegal operations are gang spots that you rob for a safe, unique weapons, watches and sometimes a car. Nine gangs run them: 39 count for the checklist, and PowerPyx lists a 40th that is an extra on one edition. Until you visit one, the map calls it a Robbery Opportunity. After that it shows its real name and a yellow icon.",
    quick: [
      { label: "Operations", value: "40 listed, 39 count for 100%" },
      { label: "Gangs", value: "9" },
      { label: "Trophy", value: "Pest Control (rob one from every gang)" },
      { label: "Find them", value: "Map > Robberies > Illegal Operations" },
      { label: "Progress", value: "Progress > Gangs" },
      { label: "Respawn", value: "Cleared spots gray out, then come back after a while" },
    ],
    tips: [
      {
        label: "Grab every key valuable",
        value:
          "Hover over an operation's icon to see how many key valuables it holds. Weapons, watches, cars and the safe cash all count toward finishing the spot",
      },
      {
        label: "Clear the guards first",
        value:
          "Operations are guarded. At the Leonida Carrier Warehouse we cleared the floor before touching anything, then found the code on a laptop",
      },
      {
        label: "Find the code in the building",
        value:
          "Most safes have a code written somewhere inside, such as a laptop or a wall map. Our safe codes page lists the ones we know",
      },
      {
        label: "They can be done again",
        value:
          "Operations respawn after enough time, and they often contain narcotics that you can sell to a fence, so they are also a money run",
      },
      {
        label: "Check Progress > Gangs",
        value:
          "The Gangs menu shows how many operations of each gang you found and finished. It tracks 2 for PTT Youngin$, not 3",
      },
    ],
    groups: opsGroups,
    itemsLabel: "More gang operations",
    mapLinks: [
      { pin: "confirmed:port-gellhorn", label: "Port Gellhorn (Kolt & Associates)" },
      { pin: "confirmed:balsero", label: "Balsero (Leonida Carrier Warehouse)" },
      { pin: "confirmed:ambrosia", label: "Ambrosia (Final Chapter)" },
      { pin: "confirmed:la-perle", label: "La Perle (San4San)" },
      { pin: "confirmed:grassrivers", label: "Grassrivers" },
    ],
    related: [
      { href: "/guides/safe-codes", label: "Safe and garage codes" },
      { href: "/guides/heists-and-robberies", label: "Heists and robberies" },
      { href: "/vehicles/canis-gunrunner-kamacho", label: "Canis Gunrunner Kamacho (Leonida Carrier)" },
      { href: "/vehicles/bravado-devils-rope-gauntlet", label: "Devil's Rope Gauntlet (Hog Stars Garage)" },
      { href: "/collectibles/luxury-watches", label: "Luxury watches" },
      { href: "/where-to-find/jewelry-stores-and-pawn-shops", label: "Smash 'n' Grabs: jewelry stores and pawn shops" },
      { href: "/guides/100-percent-completion", label: "100% completion" },
    ],
    faqs: [
      {
        question: "How many illegal operations are in GTA 6?",
        answer:
          "PowerPyx counts 39 for the 100% checklist across nine gangs, plus a 40th, the PTT Youngin$ Illegal Goods Store, which it says is an Ultimate Edition extra that does not count. Game Rant lists 40.",
        sources: opsSources,
      },
      {
        question: "What does the Pest Control trophy need?",
        answer:
          "Rob one illegal operation from each of the nine gangs. You do not have to finish all of a gang's spots for the trophy.",
        sources: opsSources,
      },
      {
        question: "What is the Leonida Carrier Warehouse safe code?",
        answer:
          "9256, shown on a laptop in the warehouse. The warehouse in Balsero also holds a GRX 556 assault rifle and the camo Gunrunner Kamacho, which we checked in our own game.",
        sources: opsSources,
      },
      {
        question: "What is the Watson Bay Safehouse safe code?",
        answer:
          "1819, according to GAMES.GG and Insider Gaming. Game Rant and the same guides list a unique rifle, a watch and a Black Moth Kamacho there. We have not run this one ourselves.",
        sources: opsSources,
      },
      {
        question: "Why does an operation say Robbery Opportunity?",
        answer:
          "That is its map name until you visit. After you enter it shows its real name and a yellow icon, and Progress > Gangs counts it as discovered.",
        sources: opsSources,
      },
      {
        question: "Where is the Saber Shipping Yard?",
        answer:
          "Sources differ. Game Rant puts the Saber Shipping Yard in Balsero, and other guides place it differently. We did the Saber Shipping Facility, which is in Little Cuba in Vice City. Use the map once you have found one.",
        sources: opsSources,
      },
    ],
    sources: opsSources,
  },
  {
    slug: "snapmatic-animals",
    title: "Snapmatic animals",
    heading: "Snapmatic animals: all 9 unique hunts",
    metaTitle: "GTA 6 Snapmatic Animals – All 9 Unique Hunts and Rewards",
    metaDescription:
      "All 9 GTA 6 Snapmatic animals: Bret's clues, where to hunt each unique animal, the reward ranges, why none spawn in rain, and how they relate to the Target Decks. Unofficial.",
    line: "9 one-off animals Bret tips you off about.",
    intro:
      "Snapmatic animals are one-off creatures that Bret texts you about. Each has a clue and no marker on the map. Six are standalone hunts, and three are also the last Target Decks. None are needed for a trophy or for 100%, but they pay well, up to $28,250 for the crocodile.",
    quick: [
      { label: "Animals", value: "9" },
      { label: "Needed for 100%", value: "No" },
      { label: "Needs", value: "Bret's clue text first" },
      { label: "Weather", value: "They do not spawn in rain" },
      { label: "Best payout", value: "Crocodile, $16,250 to $28,250" },
      { label: "Marked on map", value: "No, the clue is all you get" },
    ],
    tips: [
      {
        label: "Get the clue first",
        value:
          "If Bret has not texted you the clue, the animal will not be there. PowerPyx says to finish his Target Decks to unlock the standalone ones. Check your messages",
      },
      {
        label: "Wait for dry weather",
        value:
          "Both Push Square and PowerPyx say every Snapmatic animal disappears in the rain. Hunt on a clear day",
      },
      {
        label: "Use a rifle and Focus",
        value:
          "They are aggressive, so shoot from range. Push Square suggests the SM-69 and PowerPyx suggests the Mediator, so sources differ on the gun. Focus mode shows scent trails",
      },
      {
        label: "Big ones stay put",
        value:
          "The crocodile, boar and bear are too heavy to carry. Take a Snapmatic photo of the carcass and Bret collects it. Smaller ones go in your truck",
      },
      {
        label: "Mind the golf course",
        value:
          "Security at Leaf Links will not like a long gun. A suppressor and a quiet approach keep the trouble down",
      },
    ],
    groups: snapmaticGroups,
    itemsLabel: "More Snapmatic animals",
    mapLinks: [
      { pin: "confirmed:hamlet", label: "Hamlet (black bear)" },
      { pin: "confirmed:belville", label: "Belville (coyote)" },
      { pin: "confirmed:capri", label: "Capri (Belpoint panther)" },
      { pin: "confirmed:port-gellhorn", label: "Port Gellhorn (Wild Hog Point)" },
    ],
    related: [
      { href: "/collectibles/target-decks", label: "Bret's Target Decks" },
      { href: "/guides/side-activities#hunting", label: "Hunting with Bret" },
      { href: "/guides/100-percent-completion", label: "100% completion" },
      { href: "/guides/phone-and-apps", label: "Phone and apps" },
    ],
    faqs: [
      {
        question: "How many Snapmatic animals are in GTA 6?",
        answer:
          "Nine: black bear, crocodile, Golf Course Alligator, wild boar, swamp alligator and buck as standalone hunts, and the panther, coyote and white fox, which are also the last three Target Decks.",
        sources: snapmaticSources,
      },
      {
        question: "How do you start the Snapmatic animal hunts?",
        answer:
          "Bret texts you a clue for each one. PowerPyx says the clue has to arrive before the animal spawns, and that finishing Bret's Target Decks unlocks the standalone ones.",
        sources: snapmaticSources,
      },
      {
        question: "Why can't I find the Snapmatic animal?",
        answer:
          "It will not be there without Bret's clue, and it does not spawn when it is raining. Wait for a clear day and search the area from the clue, since there is no map marker.",
        sources: snapmaticSources,
      },
      {
        question: "How much do Snapmatic animals pay?",
        answer:
          "Ranges run from $6,400 to $11,250 for the buck up to $16,250 to $28,250 for the crocodile. The panther, coyote and white fox ranges come from PowerPyx alone.",
        sources: snapmaticSources,
      },
      {
        question: "Do Snapmatic animals count for 100%?",
        answer:
          "No. PowerPyx says none of the nine are needed for a trophy or for 100%. Bret's 15 Target Decks, which include three of them, do count.",
        sources: snapmaticSources,
      },
    ],
    sources: snapmaticSources,
  },
];
