/**
 * Collectible hubs for content batch 23: underwater discoveries, basketball
 * hoops and the small bank jobs. Spread into collectibleGuides in
 * collectible-guides.ts. Items render as anchored rows with map pins and
 * progress tracking (itemPages: true); there are no separate item routes.
 * Fact check: /workspace/launch-prep/factcheck-2026-12-10.md
 *
 * Pins are exact layer pins from public/maps/layer-pins.json where our map has
 * the spot, otherwise an area pin. Spoiler rule: the large bank vaults open
 * after Chapter 3, so they are counted but not listed.
 */
import type { CollectibleGuide, CollectibleItem } from "./collectible-guides";
import { bankSources, hoopSources, underwaterSources } from "./batch23-sources";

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
 * Underwater discoveries. 33 names agree across PowerPyx, GTA Base and our map
 * layer (GTA6Help data). Areas follow GTA Base, counties follow PowerPyx.
 * ------------------------------------------------------------------------- */
type Dive = [name: string, area: string, line: string, pinKey: string];

const dive = ([name, area, line, pinKey]: Dive): CollectibleItem => ({
  slug: slugify(name),
  name,
  value: area,
  line,
  pin: `layer:underwater:${pinKey}`,
});

const underwaterGroups = [
  {
    heading: "Abismo Key (Mariana County)",
    itemPages: true,
    items: (
      [
        ["Wrecked Galleon", "Abismo Key", "An old galleon on the seabed at the south end of the Keys.", "88ad17cf"],
        ["Coral Farm", "Abismo Key", "A coral nursery off Abismo Key.", "5ecbafcb"],
        ["Nuestra Señora de la Ética Laxa", "Abismo Key", "A Spanish treasure ship off Abismo Key. PowerPyx writes it as \"de las\".", "bd5c003e"],
        ["Downed Private Jet", "Abismo Key", "A small jet resting on the bottom.", "fe354869"],
      ] as Dive[]
    ).map(dive),
  },
  {
    heading: "Around Key Lento (Mariana County)",
    itemPages: true,
    items: (
      [
        ["Nuestra Señora de la Noche", "Key Lento", "One of the galleon wrecks off Key Lento.", "f0ed9dc4"],
        ["Sunken Fishing Vessel", "Key Lento", "A fishing boat on the seabed.", "01a44be5"],
        ["Urca de Cinco Torres", "Key Lento", "A treasure ship wreck.", "9f912d46"],
        ["Nuestra Señora Lujuriosa", "Key Lento", "Another galleon, close to the Cinco Torres wreck.", "2def4787"],
        ["Underwater Hotel", "Key Lento", "A sunken hotel structure off the Key Lento shore.", "e577e983"],
        ["Urca de Santa Sierra", "Key Lento", "A treasure ship wreck east of the main Key Lento wrecks.", "f6a66ba2"],
        ["Wrecked Submarine", "Key Lento", "A submarine lying on the sea floor.", "d9077006"],
        ["Burg Facility 5", "Key Lento", "One of the five BURG labs. Look for the yellow buoy.", "c1b7c718"],
        ["Freighter Wreck", "Key Lento", "A sunken cargo ship.", "4585daa1"],
        ["Sunken Helicopter", "Key Lento", "A helicopter on the bottom.", "5ce2b447"],
        ["Sunken Yacht", "Key Lento", "A yacht wreck.", "e653fe54"],
        ["Sunken Fighter Plane", "Key Lento", "A fighter plane wreck.", "8ac631ea"],
        ["Wrecked Sailing Ship", "Key Lento", "A sailing ship wreck.", "1face86a"],
        ["Submerged Fishing Boat", "Key Lento", "A second, smaller fishing boat wreck.", "dd2bcab6"],
        ["Old Shipwreck", "Key Lento", "An old wooden wreck.", "9e26dfeb"],
        ["Sunken Passenger Jet", "Key Lento", "A passenger jet on the seabed.", "d95c1ed5"],
      ] as Dive[]
    ).map(dive),
  },
  {
    heading: "Outer Keys (Mariana County)",
    itemPages: true,
    items: (
      [
        ["Trolley Car Reefs", "Maroon Key", "A reef named for its sunken trolley cars.", "29af9ab4"],
        ["Sailboat Wreck", "Corsair Key", "A sailboat wreck near Corsair Key.", "f22ce262"],
        ["Nuestra Señora del Ocio", "Corsair Key", "A galleon wreck near Corsair Key.", "a85b4b58"],
        ["Burg Facility 4", "Riquezas Keys", "A BURG lab under a yellow buoy.", "78b066c8"],
        ["Burg Facility 1", "Riquezas Keys", "A BURG lab under a yellow buoy, far out to the west.", "d948f83e"],
      ] as Dive[]
    ).map(dive),
  },
  {
    heading: "Bobcat Key to Belpoint (Mariana County)",
    itemPages: true,
    items: (
      [
        ["Aquatic Bones", "Bobcat Key", "A huge animal skeleton on the sea floor.", "7c8e1952"],
        ["Bobcat Key Carcass", "Watson Bay", "A large carcass on the seabed.", "0121bdb4"],
        ["Leonida Bay Carcass", "Watson Bay", "A carcass in the bay. GTA Base says dead fish float on the surface above it.", "e5e5557c"],
        ["Capri Sound Carcass", "Belpoint", "A carcass in Capri Sound, off Belpoint.", "c9bf5999"],
      ] as Dive[]
    ).map(dive),
  },
  {
    heading: "Outside Mariana County",
    itemPages: true,
    items: (
      [
        ["Kraken Sculpture", "Dalton Island, Vice-Dale County", "The only one near Vice City: a sculpture off Dalton Island.", "135a1295"],
        ["Selfie Circle", "Crude Islands, Kelly County", "A dive site off the Crude Islands, on the Kelly County coast.", "f94b0a70"],
        ["Burg Facility 3", "Sandbars, Kelly County", "A BURG lab under a yellow buoy.", "b832c2ef"],
        ["Burg Facility 2", "Little Hardin Island, Leonard County", "The northernmost BURG lab, under a yellow buoy.", "d6e70adc"],
      ] as Dive[]
    ).map(dive),
  },
];

/* ---------------------------------------------------------------------------
 * Basketball hoops. Totals and county split: PowerPyx and gta.guide agree.
 * Area counts below are from our own map layer (100 pins).
 * ------------------------------------------------------------------------- */
type HoopArea = [area: string, count: number, line: string, pinKey: string];

const hoopArea = ([area, count, line, pinKey]: HoopArea): CollectibleItem => ({
  slug: slugify(area),
  name: area,
  value: `${count} hoops`,
  line,
  pin: `layer:hoops:${pinKey}`,
});

const hoopGroups = [
  {
    heading: "Where the hoops cluster (from our map)",
    itemPages: true,
    items: (
      [
        ["Key Lento", 9, "The best start. One is at the bottom of the stairs at Jason's house.", "30f4bdfa"],
        ["Salton", 7, "The most in one Vice City district.", "791948d7"],
        ["Waning Sands", 6, "Six in a small area, good for a quick run.", "1d2bcff9"],
        ["Ambrosia", 6, "Six around town.", "4b568429"],
        ["Port Gellhorn", 6, "Including one in the trailer park.", "2480f0cb"],
        ["Belville", 6, "Close to Ambrosia, so do both together.", "cd887e53"],
        ["Capri", 4, "Four around Capri.", "f0af5028"],
        ["Little Cuba", 4, "Four in Little Cuba.", "2dbb15e4"],
        ["Ocean Beach", 4, "Spread along Vice Beach.", "c15ef0ac"],
        ["Lummox County", 4, "Spread out up north. Lummox has five in total.", "6c35f534"],
        ["Hamlet", 3, "The prison yard in Hamlet has more hoops on top of these. A helicopter helps.", "e8047e00"],
        ["Starfish Island", 3, "Three on the island.", "12dcc136"],
      ] as HoopArea[]
    ).map(hoopArea),
  },
];

/* ---------------------------------------------------------------------------
 * Small bank jobs. All 14 names and take ranges agree between PowerPyx and
 * GTA Base. Counties follow PowerPyx.
 * ------------------------------------------------------------------------- */
type Bank = [name: string, take: string, area: string, pin: string, note?: string];

const bank = ([name, take, area, pin, note]: Bank): CollectibleItem => ({
  slug: slugify(name),
  name,
  value: take,
  line: note ? `${area}. ${note}` : `${area}.`,
  pin,
});

const bankGroups = [
  {
    heading: "Vice City and Vice Beach (Vice-Dale County)",
    itemPages: true,
    items: (
      [
        ["Lombank Bayside", "$15k–$45k", "Bayside", "layer:banks:lombank-bayside", "One of the three best payers. GTA Base files it under Stockyard"],
        ["Lombank Ocean Beach", "$15k–$45k", "Ocean Beach", "confirmed:ocean-beach", "One of the three best payers. Ocean Beach has several branches, so check the icon"],
        ["Fleeca Washington Beach", "$10k–$30k", "Washington Beach", "layer:banks:fleeca-washington-beach"],
        ["Lombank Peacock Bay", "$5k–$20k", "Peacock Bay", "layer:banks:lombank-peacock-bay", "A short walk from the Peacock Bay Fleeca"],
        ["Fleeca Peacock Bay", "$5k–$20k", "Peacock Bay", "layer:banks:fleeca-peacock-bay"],
        ["Shorefront Rockridge", "$5k–$20k", "Rockridge", "layer:banks:shorefront-rockridge"],
        ["Shorefront Downtown", "$5k–$15k", "Downtown", "layer:banks:shorefront-downtown", "GTA Base files it under Little Cuba"],
        ["Fleeca Ocean Beach", "$5k–$15k", "Ocean Beach", "confirmed:ocean-beach"],
        ["Shorefront Ocean Beach", "$5k–$15k", "Ocean Beach", "confirmed:ocean-beach"],
      ] as Bank[]
    ).map(bank),
  },
  {
    heading: "Leonida Keys (Mariana County)",
    itemPages: true,
    items: (
      [
        ["Gibson Brothers Bank", "$10k–$30k", "Capri", "confirmed:capri"],
        ["Fleeca Key Lento", "$5k–$20k", "Key Lento", "layer:banks:fleeca-key-lento"],
        ["Shorefront Watson Bay", "$5k–$20k", "Watson Bay", "layer:banks:shorefront-watson-bay"],
      ] as Bank[]
    ).map(bank),
  },
  {
    heading: "Further north",
    itemPages: true,
    items: (
      [
        ["Druthers State Bank", "$15k–$45k", "Leonard County", "confirmed:belville", "One of the three best payers. GTA Base places it in Belville"],
        ["Shorefront Ambrosia", "$5k–$15k", "Ambrosia, Kelly County", "layer:banks:shorefront-ambrosia"],
      ] as Bank[]
    ).map(bank),
  },
];

export const batch23CollectibleGuides: CollectibleGuide[] = [
  {
    slug: "underwater-discoveries",
    title: "Underwater discoveries",
    heading: "Underwater discoveries: all 33 dive sites",
    metaTitle: "GTA 6 Underwater Discoveries – All 33 Locations",
    metaDescription:
      "All 33 GTA 6 underwater discoveries by area: shipwrecks, sunken planes, carcasses and the five BURG labs, with map pins and how they count for 100%. Unofficial.",
    image: "/images/official/locations/leonida-keys.webp",
    line: "33 wrecks and sites to dive to. All 33 count for 100%.",
    intro:
      "Underwater discoveries are wrecks and sites on the sea floor: galleons, planes, a submarine, giant carcasses and the five BURG labs. There are 33, and the 100% checklist needs every one. 29 are in the sea around the Leonida Keys, so one long boat trip clears most of the list.",
    quick: [
      { label: "Total", value: "33" },
      { label: "Needed for 100%", value: "All 33" },
      { label: "Mariana County", value: "29" },
      { label: "Elsewhere", value: "4 (Vice-Dale, Kelly, Leonard)" },
      { label: "Includes", value: "The 5 BURG labs" },
      { label: "Track it", value: "Progress > Collections > Exploration > Points of Interest" },
    ],
    tips: [
      {
        label: "Bring scuba gear",
        value: "Some boats carry diving gear on the back. Wear it so you have air to look around the bigger wrecks",
      },
      {
        label: "Check them off on the map",
        value: "Map > Exploration > Underwater Discoveries shows each site by name, so you can compare it with this list",
      },
      {
        label: "Pair it with treasure",
        value: "Many sites sit near Kenton's doubloons and treasure. You get the metal detector after Island Dreams in Chapter 1",
      },
      {
        label: "Yellow buoys",
        value: "The BURG labs sit under yellow buoys. Each has its own entry on our BURG labs page",
      },
    ],
    groups: underwaterGroups,
    itemsLabel: "More underwater discoveries",
    mapLinks: [
      { pin: "confirmed:leonida-keys", label: "Leonida Keys" },
      { pin: "confirmed:abismo-key", label: "Abismo Key" },
      { pin: "confirmed:watson-bay", label: "Watson Bay" },
    ],
    related: [
      { href: "/collectibles/burg-underwater-labs", label: "The five BURG underwater labs" },
      { href: "/activities/treasure-diving", label: "Treasure diving" },
      { href: "/guides/planes-boats-and-bikes", label: "Boats and planes" },
      { href: "/guides/100-percent-completion", label: "100% completion" },
    ],
    faqs: [
      {
        question: "How many underwater discoveries are in GTA 6?",
        answer:
          "33. PowerPyx and GTA Base both list 33 with the same names. 29 are in Mariana County around the Keys, two in Kelly County, one in Vice-Dale County and one in Leonard County.",
        sources: underwaterSources,
      },
      {
        question: "Do you need every underwater discovery for 100%?",
        answer: "Yes. Unlike stunts or hoops, the checklist asks for all 33.",
        sources: underwaterSources,
      },
      {
        question: "Are the BURG labs underwater discoveries?",
        answer:
          "Yes. Burg Facility 1 to 5 are five of the 33. Each one sits under a yellow buoy, and we cover them on their own page.",
        sources: underwaterSources,
      },
      {
        question: "Where do you track underwater discoveries?",
        answer:
          "Under Progress > Collections > Exploration > Points of Interest > Underwater Discoveries. The map also lists them by name under Exploration.",
        sources: underwaterSources,
      },
      {
        question: "What is the best way to reach them?",
        answer:
          "A boat with diving gear on the back. Start at Abismo Key, work north through the Key Lento wrecks, then head out to the outer Keys. Leave the four sites outside Mariana County for last.",
        sources: underwaterSources,
      },
    ],
    sources: underwaterSources,
  },
  {
    slug: "basketball-hoops",
    title: "Basketball hoops",
    heading: "Basketball hoops: all 100 and the 90 you need",
    metaTitle: "GTA 6 Basketball Hoops – All 100 Locations, 90 for 100%",
    metaDescription:
      "GTA 6 has 100 basketball hoops and 100% needs 90. Hoops by county, the best areas to start, how to shoot, and the basketball challenges. Unofficial.",
    image: "/images/official/activities/basketball.webp",
    line: "100 hoops across Leonida. Score at 90 for 100%.",
    intro:
      "There are 100 basketball hoops in Leonida, and the 100% checklist needs a basket at any 90 of them. A ball always lies next to the hoop. Only your first basket at each hoop counts, so keep moving. Almost half are in Vice-Dale County.",
    quick: [
      { label: "Total", value: "100" },
      { label: "Needed for 100%", value: "Any 90" },
      { label: "Vice-Dale County", value: "49" },
      { label: "Mariana County", value: "18" },
      { label: "Kelly / Leonard", value: "14 each" },
      { label: "Lummox County", value: "5" },
    ],
    tips: [
      {
        label: "How to shoot",
        value: "Pick up the ball (L1), aim (L2) and hold to throw (R2). Let go when the shrinking ring lines up with the circle",
      },
      {
        label: "One basket per hoop",
        value: "A second basket at the same hoop adds nothing. Score once and drive on",
      },
      {
        label: "Track by region",
        value: "Progress > Activities > Sports > Basketball. Press R3 on Basketball to see each county",
      },
      {
        label: "Going for Basketball Pro?",
        value: "The Basketball Pro challenge needs all 100, so collect every hoop you pass from the start",
      },
    ],
    groups: hoopGroups,
    itemsLabel: "More hoop areas",
    mapLinks: [
      { pin: "confirmed:jasons-place", label: "Jason's place" },
      { pin: "confirmed:salton", label: "Salton" },
      { pin: "confirmed:ambrosia", label: "Ambrosia" },
      { pin: "confirmed:port-gellhorn", label: "Port Gellhorn" },
    ],
    related: [
      { href: "/challenges/sports", label: "Sports challenges" },
      { href: "/activities", label: "Activities" },
      { href: "/collectibles/stunt-jumps", label: "Stunt jumps" },
      { href: "/guides/100-percent-completion", label: "100% completion" },
    ],
    faqs: [
      {
        question: "How many basketball hoops are in GTA 6?",
        answer:
          "100. PowerPyx and gta.guide both count 49 in Vice-Dale County, 18 in Mariana, 14 in Kelly, 14 in Leonard and 5 in Lummox.",
        sources: hoopSources,
      },
      {
        question: "How many hoops do you need for 100%?",
        answer: "Any 90 of the 100. You can skip the ten most awkward ones.",
        sources: hoopSources,
      },
      {
        question: "Does scoring twice at the same hoop count?",
        answer: "No. Only the first basket at each hoop counts toward the 90.",
        sources: hoopSources,
      },
      {
        question: "What do you get for basketball?",
        answer:
          "The hoops count toward 100% and the sports challenges: Basketball Rookie (3 hoops in one day), Basketball Tour (a basket in every county) and Basketball Pro (all 100). gta.guide also lists Basketball Streak, 10 in a row in under two minutes. gta.guide and Push Square say baskets also raise Focus.",
        sources: hoopSources,
      },
      {
        question: "Where is the easiest place to start?",
        answer:
          "Key Lento. Our map has nine hoops there, starting with the one at the bottom of the stairs at Jason's house.",
        sources: hoopSources,
      },
    ],
    sources: hoopSources,
  },
  {
    slug: "bank-jobs",
    title: "Bank jobs",
    heading: "Bank jobs: all 14 small banks and what they pay",
    metaTitle: "GTA 6 Bank Locations – All 14 Small Bank Jobs and Payouts",
    metaDescription:
      "All 14 GTA 6 small bank jobs with their take ranges and map pins: when banks unlock, what to loot to complete each one, and how the cash works. No story spoilers. Unofficial.",
    image: "/images/footage/brands/fleeca.webp",
    line: "14 small banks after Credit Check, from $5k to $45k each.",
    intro:
      "Banks open up after Credit Check in Chapter 3, which gives you the Dye Pack Jammer. There are 14 small banks, and a job only counts as done when you loot both the cash drawer and the safe. The bills are marked, so they have to be cleaned before you can spend them. Larger vault banks come much later in the story, so we only count them here.",
    quick: [
      { label: "Small banks", value: "14" },
      { label: "Unlocks", value: "After Credit Check (Chapter 3)" },
      { label: "To complete one", value: "Cash drawer and safe" },
      { label: "Take per bank", value: "$5k–$45k" },
      { label: "Best payers", value: "Lombank Bayside, Lombank Ocean Beach, Druthers State Bank" },
      { label: "All bank jobs", value: "22 including later vaults, all for 100%" },
    ],
    tips: [
      {
        label: "Find them on the map",
        value: "Banks show as green bank icons once you uncover the area. Map > Robberies > Bank Jobs filters them. Bright green is done, dark green is not",
      },
      {
        label: "Both drawer and safe",
        value: "Hover a bank icon on the map to see which part you still need",
      },
      {
        label: "Clean the cash",
        value: "The money is marked. Take it to a fence that launders marked bills before you spend it",
      },
      {
        label: "Start with the big three",
        value: "Lombank Bayside, Lombank Ocean Beach and Druthers State Bank have the highest range, up to $45k",
      },
    ],
    groups: bankGroups,
    itemsLabel: "More banks",
    mapLinks: [
      { pin: "confirmed:ocean-beach", label: "Ocean Beach banks" },
      { pin: "confirmed:peacock-bay", label: "Peacock Bay" },
      { pin: "confirmed:capri", label: "Capri" },
    ],
    related: [
      { href: "/guides/heists-and-robberies", label: "Heists and robberies" },
      { href: "/where-to-find/payday-loans", label: "Payday loan stores" },
      { href: "/where-to-find/fences", label: "Fences" },
      { href: "/guides/make-money-fast", label: "Make money fast" },
    ],
    faqs: [
      {
        question: "How many banks can you rob in GTA 6?",
        answer:
          "22 bank jobs in total: 14 small banks you can rob after Credit Check in Chapter 3, and 8 larger vault banks that open much later in the story. PowerPyx and GTA Base agree on both numbers.",
        sources: bankSources,
      },
      {
        question: "When can you start robbing banks?",
        answer:
          "After the Chapter 3 mission Credit Check, which gives you the Dye Pack Jammer. Without it, the dye packs ruin the cash.",
        sources: bankSources,
      },
      {
        question: "What counts as completing a bank job?",
        answer: "Looting both the cash drawer and the safe at that bank. One without the other does not complete it.",
        sources: bankSources,
      },
      {
        question: "Which small bank pays the most?",
        answer:
          "Lombank Bayside, Lombank Ocean Beach and Druthers State Bank, at $15,000 to $45,000 each according to PowerPyx and GTA Base.",
        sources: bankSources,
      },
      {
        question: "Do you need every bank for 100%?",
        answer: "Yes. All 22 bank jobs are on the 100% checklist, so the later vault banks are needed too.",
        sources: bankSources,
      },
    ],
    sources: bankSources,
  },
];
