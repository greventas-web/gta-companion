import type { LongGuide } from "./types";

/**
 * North Vice City standout cars from Polygon's Dec 2, 2026 survey, which we
 * read in full. Randy payouts in the second section are the figures WastedKit
 * published on Dec 1 after checking at least two guides for each spot.
 */
export const northViceCityCarsGuide: LongGuide = {
  slug: "north-vice-city-cars",
  path: "/guides/north-vice-city-cars",
  title: "North Vice City Standout Cars in GTA 6",
  heading: "21 standout cars in north Vice City",
  description:
    "21 standout cars north of Vice City's east-west highway, plus the Randy payouts two or more guides agree on. Unofficial.",
  keywords: [
    "GTA 6 standout vehicles",
    "GTA 6 north Vice City cars",
    "GTA 6 Charred Toros location",
    "GTA 6 Randy wish list payouts",
    "GTA 6 La Perle cars",
  ],
  updated: "2026-12-03",
  image: "/images/footage/locations/la-perle.webp",
  imageAlt: "Driving toward the La Perle sign under the I-97 and I-404 overpass",
  kind: "vehicle",
  intro: [
    "North Vice City, the neighborhoods above the highway that runs east to west, is one of the densest pockets of standout cars in Leonida. A December 2, 2026 survey lists 21 of them, covering Rockridge, Crosstown, Balsero, La Perle, Bayside, Stockyard and the Decor District.",
    "You log a standout by scanning it with the WAiNK app. Some of these spots are not permanent, so an empty curb is a reason to come back, not proof the car is gone.",
  ],
  facts: [
    { label: "Cars in the survey", value: "21" },
    { label: "How you log one", value: "Scan it with WAiNK" },
    { label: "Spawns", value: "Some are not always there" },
    { label: "Seen at night only", value: "Kinetic Dominator, Pop Art Cypher" },
  ],
  sections: [
    {
      id: "list",
      heading: "The 21 spots",
      paragraphs: [
        "Names and places below are paraphrased from the December 2 survey. Two lines in that write-up misspell a name that the table spells correctly: the retro car is the Oubliette Coquette, and the off-road donk is the Donk Verus.",
      ],
      image: {
        src: "/images/footage/vehicles/pegassi-charred-toros.webp",
        alt: "Yellow and black Charred Toros parked at a gas station",
        caption: "The Charred Toros from La Perle, at a gas station during our own run. The police already had the car, the outfit and us.",
        width: 1600,
        height: 900,
      },
      table: {
        caption: "December 2, 2026 survey. North of the east-west highway.",
        head: ["Car", "Set", "Where it was found"],
        rows: [
          ["Bourbon Windsor", "Donks", "San4San recording-studio robbery, off Coral Ave, around the corner from Dr Froogal"],
          ["Sunrise Emperor", "Lowriders", "Alley in Stockyard, next to Chido! and Clip & Fade"],
          ["Anarchist Dominator", "Ripped & Shredded", "Top of a Bayside parking garage, above the 247 and west of Perkins Deli"],
          ["Charred Toros", "Donks", "Outside a San4San house in La Perle, next door to the fire station"],
          ["Blood Fever Sovereign", "Hot Rods", "Rear garage of the La Perle fire station, off Del Rio Blvd"],
          ["DIY Chavos", "Leonida Man", "Outside Tyrone's apartment block in La Perle, next to I-97"],
          ["Venturas BLVD Elegy", "Street Racer", "GTA+ only. Yours when you open the Crosstown garage off Caledonia Blvd"],
          ["Vanessa's Growler", "Girlypop", "A Rockridge garage. Needs the Chapter 3 laptop password"],
          ["Oubliette Coquette", "Retro", "Locked Scoop container in La Perle, by Aunt Zola's Soul Food on NW 11th St. Needs the cut-off tool from Meet the Heders"],
          ["Peppermint Stanier", "Donks", "Outside Meli Melo in south La Perle, one door from Palmis Liquor on the west side of Del Rio Blvd"],
          ["Pink Gin Tulip", "Donks", "Janjak's Garage, a San4San robbery at Del Rio Blvd and NW 11th St, next to Chez Lovelie"],
          ["Kinetic Dominator", "Street Racer", "Synergy Plaza garage on Rialto Cswy, Rockridge. Seen at night only"],
          ["Bareback Cypher", "Street Racer", "End of Thicket Ln, Crosstown, just north of XYZ Market"],
          ["Lipgloss Vitello", "Girlypop", "Dolos Exotic Car Rental, Crosstown, NW 9th St and North Vice Ave, next to Down Town Pawn"],
          ["Honeycomb Emerus", "Ultra-Luxe", "Same Dolos lot as the Lipgloss Vitello"],
          ["Pop Art Cypher", "Fine Art", "Panos Plaza lot off Catalan Blvd, by the Future Leonida Art Museum. Seen at night only"],
          ["Emilio's Lectro", "Race Bikes", "Garage at Emilio's Auto Center, NW 8th St, Rockridge, east of Dorado Pawn Shop"],
          ["Blue Silk Walton", "Donks", "North Rockridge lot, west of Janjak's Garage and north of Del Rio Blvd, by the metro"],
          ["Donk Verus", "Leonida Man", "Scoop container in a scrapyard off NW 4th Ave. Needs the cut-off tool from Meet the Heders"],
          ["Cultist Nightblade", "Chopper", "Warehouse in south Balsero by SR-25, at the other end of the street from the Pay 'n' Spray"],
          ["Gunrunner Kamacho", "All-Terrain", "Leonida Carrier Warehouse robbery, Balsero, on NW 27th St"],
        ],
      },
      unconfirmed:
        "The survey checked these spots and still says some cars are not always spawned. The Venturas BLVD Elegy is described as a GTA+ car, not a curb find. We have not driven every one of these 21 in our own footage.",
    },
    {
      id: "randy",
      heading: "What Randy pays, when two guides agree",
      paragraphs: [
        "These payouts are printed only where at least two guides match on the spot. The dollar figures are what Randy pays in good condition. Damage cuts the price. These are not showroom stickers.",
      ],
      table: {
        caption: "December 1, 2026. Payouts are approximate and for a car in good condition.",
        head: ["Car", "About", "Spot the guides agree on"],
        rows: [
          ["Pegassi Vitello", "$17,150", "Right-hand garage of a mansion on the south side of Waning Sands"],
          ["Pegassi Infernus '96", "$15,600", "7th floor of the Crosstown police impound. Stair code 5270, or the yellow lift"],
          ["Piccia Furia", "$20,200", "Guarded mansion garage on Palladia Ln, Peacock Estates"],
          ["Ascot Paragon", "$14,755", "Garage by a mansion in Cellerica, north of Belville"],
          ["Pegassi Tempesta", "$16,300", "Tallaloko resort, second cabin past the tennis court"],
          ["Bravado Gauntlet Hellfire", "$9,200", "South side of the Nova Auto Junkyard in Hamlet"],
          ["Bravado Banshee", "$3,150", "Sunrise Premium Autos showroom, Southside, in the daytime"],
          ["Ocelot Jugular", "$9,650", "Locked garage by a house in northern Belville"],
          ["Grotti Itali RSX", "$16,600", "Status Auto Imports, Bayside"],
          ["Benefactor Dubsta", "$5,650", "Outside Status Auto Imports, Bayside, left of the entrance"],
          ["Pegassi Toros", "$13,250", "Showrooms in north-east Southside"],
          ["Gallivanter Baller ST-D", "$20,200", "High-end driveways on the Rialto Islands"],
        ],
      },
    },
    {
      id: "thrax",
      heading: "The Thrax",
      paragraphs: [
        "Published speed rankings call the Truffade Thrax the fastest car in the game, and one of them calls it the fastest stock car. Two places have two-guide agreement: Randy's Thrax in the Dalton Island Club car park, which is only there after Randy calls, and Andrew Node's Thrax in a mansion garage on Starfish Island. A trailer on the south side of Boone Speedway in Hamlet sometimes has a Thrax and sometimes does not.",
        "Selling is the same three buyers our money guide already uses. Moses at Watkins Auto Parts in Port Gellhorn takes cars with no tracker from Chapter 2. A Pay 'n' Spray takes no-tracker and standard-tracker cars from early Chapter 3. Randy, after Steal the Zorrusso for Randy, takes the wish-list cars, most of which carry an advanced tracker. Scan with WAiNK before you commit, and fix dents before a Randy delivery. Sale money goes to the BuckMe account.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do you log a standout car in GTA 6?",
      answer: "Open WAiNK and scan it. The north Vice City list is a scan list, not a set of cars you have to buy.",
    },
    {
      question: "Where is the Charred Toros?",
      answer: "One is parked outside a San4San house in La Perle, next door to the fire station. The spot is not guaranteed every visit.",
    },
    {
      question: "Which Randy car pays the most?",
      answer: "The Piccia Furia and the Gallivanter Baller ST-D are listed at about $20,200 each in good condition, where two guides agree.",
    },
  ],
  related: [
    { href: "/vehicles/canis-gunrunner-kamacho", title: "Gunrunner Kamacho, our own find", kind: "vehicle" },
    { href: "/guides/hidden-cars#randy", title: "Randy's full list", kind: "vehicle" },
    { href: "/guides/best-cars-to-steal", title: "Best cars to steal", kind: "vehicle" },
    { href: "/guides/make-money-fast", title: "Make money", kind: "money" },
    { href: "/vehicles/pegassi-charred-toros", title: "Charred Toros", kind: "vehicle" },
    { href: "/fastest-cars", title: "Fastest cars", kind: "vehicle" },
  ],
  replaces: [],
  sources: [
    {
      label: "Polygon, north Vice City standout vehicles (Dec 2, 2026)",
      href: "https://www.polygon.com/gta-6-standout-vehicles-vice-city-north-locations-list-grand-theft-auto/",
    },
    {
      label: "WastedKit, rare car locations (Dec 1, 2026)",
      href: "https://wastedkit.com/tools/car-finder/",
    },
  ],
};
