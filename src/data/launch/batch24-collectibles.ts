/**
 * Collectible hubs for content batch 24: underwater discoveries, basketball
 * hoops, Kenton treasure sets, classic car parts, bank jobs and meteorites.
 * Spread into collectibleGuides in collectible-guides.ts.
 */
import type { CollectibleGuide } from "./collectible-guides";
import {
  bankJobSources,
  carPartSources,
  hoopSources,
  kentonSources,
  meteoriteSources,
  underwaterSources,
} from "./batch24-sources";

export const batch24CollectibleGuides: CollectibleGuide[] = [
  {
    slug: "underwater-discoveries",
    title: "Underwater discoveries",
    heading: "Underwater discoveries: all 33 dive sites",
    metaTitle: "GTA 6 Underwater Discoveries – All 33 Locations and Map Pins",
    metaDescription:
      "All 33 GTA 6 underwater discoveries, including the five BURG labs, with exact map pins, scuba notes, and why 100% needs every one. Unofficial.",
    line: "33 dive sites. 100% needs every one.",
    intro:
      "Underwater discoveries are wrecks, sunken aircraft, carcasses and the five BURG labs on the Leonida seabed. A discovery counts when you reach it. You do not have to dig treasure out of it. All 33 are required for 100%. Most sit in Mariana County, so a boat and scuba gear from Island Dreams are the kit. Each row below opens the exact map pin.",
    quick: [
      { label: "Discoveries", value: "33" },
      { label: "100%", value: "33 of 33" },
      { label: "BURG labs", value: "Five of the 33" },
      { label: "Kit", value: "Boat and scuba gear" },
      { label: "Track", value: "Progress, Collections, Underwater Discoveries" },
    ],
    tips: [
      { label: "Start after Island Dreams", value: "Kenton's Chapter 1 mission gives you scuba gear, the speargun and the metal detector. The detector is for Kenton's sets and doubloons, not for ticking a discovery." },
      { label: "Labs count too", value: "The five BURG facilities are underwater discoveries. They also have their own labs page for the 80085 safe and the meteorite task." },
      { label: "Use the map filter", value: "In the pause map, Exploration, Points of Interest, Underwater Discoveries shows the ones you have already reached." },
    ],
    groups: [
      {
        heading: "All 33 discoveries",
        itemPages: true,
        items: [
          {
            slug: "burg-facility-2",
            name: "Burg Facility 2",
            value: "Leonard",
            line: "East of Little Hardin Island, off the far east of Leonard County, under a yellow buoy.",
            facts: [{ label: "Area", value: "Leonard" }],
            pin: "layer:underwater:d6e70adc",
          },
          {
            slug: "burg-facility-3",
            name: "Burg Facility 3",
            value: "Kelly",
            line: "West of Wild Hog Point in Kelly County, beyond the small islands.",
            facts: [{ label: "Area", value: "Kelly" }],
            pin: "layer:underwater:b832c2ef",
          },
          {
            slug: "selfie-circle",
            name: "Selfie Circle",
            value: "Kelly",
            line: "Off Wild Hog Point on the Port Gellhorn coast, Kelly County.",
            facts: [{ label: "Area", value: "Kelly" }],
            pin: "layer:underwater:f94b0a70",
          },
          {
            slug: "capri-sound-carcass",
            name: "Capri Sound Carcass",
            value: "Belpoint",
            line: "Between Capri and Belpoint, in shallow water.",
            facts: [{ label: "Area", value: "Belpoint" }],
            pin: "layer:underwater:c9bf5999",
          },
          {
            slug: "kraken-sculpture",
            name: "Kraken Sculpture",
            value: "Vice-Dale",
            line: "Off the Vice City coast, near Dalton Island. A wreck wrapped in metal tentacles.",
            facts: [{ label: "Area", value: "Vice-Dale" }],
            pin: "layer:underwater:135a1295",
          },
          {
            slug: "aquatic-bones",
            name: "Aquatic Bones",
            value: "Mariana",
            line: "West-south-west of Bobcat Key, in open water toward Watson Bay. A giant sea-creature skeleton.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:7c8e1952",
          },
          {
            slug: "bobcat-key-carcass",
            name: "Bobcat Key Carcass",
            value: "Watson Bay",
            line: "Next to Bobcat Key, in shallow water. A sea-creature carcass on the rocks.",
            facts: [{ label: "Area", value: "Watson Bay" }],
            pin: "layer:underwater:0121bdb4",
          },
          {
            slug: "leonida-bay-carcass",
            name: "Leonida Bay Carcass",
            value: "Watson Bay",
            line: "Off the coast of Watson Bay.",
            facts: [{ label: "Area", value: "Watson Bay" }],
            pin: "layer:underwater:e5e5557c",
          },
          {
            slug: "burg-facility-4",
            name: "Burg Facility 4",
            value: "Mariana",
            line: "North of Mile Zero Air Station, marked by a buoy on the surface.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:78b066c8",
          },
          {
            slug: "nuestra-senora-del-ocio",
            name: "Nuestra Señora del Ocio",
            value: "Mariana",
            line: "Open water east of Key Lento. This is the Island Dreams wreck, and it is not one of Kenton's seven sets.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:a85b4b58",
          },
          {
            slug: "sunken-fighter-plane",
            name: "Sunken Fighter Plane",
            value: "Mariana",
            line: "Near the Shoeless Keys, among coral.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:8ac631ea",
          },
          {
            slug: "sailboat-wreck",
            name: "Sailboat Wreck",
            value: "Mariana",
            line: "Next to Corsair Key, on shallow sand.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:f22ce262",
          },
          {
            slug: "sunken-yacht",
            name: "Sunken Yacht",
            value: "Mariana",
            line: "Open water east of Key Lento, wedged between rocks.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:e653fe54",
          },
          {
            slug: "wrecked-sailing-ship",
            name: "Wrecked Sailing Ship",
            value: "Mariana",
            line: "Open water east of Key Lento.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:1face86a",
          },
          {
            slug: "trolley-car-reefs",
            name: "Trolley Car Reefs",
            value: "Mariana",
            line: "Shallows between the Mariana County keys, north-west of Key Lento.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:29af9ab4",
          },
          {
            slug: "sunken-helicopter",
            name: "Sunken Helicopter",
            value: "Mariana",
            line: "Open water east of Key Lento.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:5ce2b447",
          },
          {
            slug: "freighter-wreck",
            name: "Freighter Wreck",
            value: "Mariana",
            line: "Open water east of Key Lento.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:4585daa1",
          },
          {
            slug: "submerged-fishing-boat",
            name: "Submerged Fishing Boat",
            value: "Mariana",
            line: "Open water east of Key Lento.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:dd2bcab6",
          },
          {
            slug: "underwater-hotel",
            name: "Underwater Hotel",
            value: "Key Lento",
            line: "Off the north-west coast of Key Lento, against the shore.",
            facts: [{ label: "Area", value: "Key Lento" }],
            pin: "layer:underwater:e577e983",
          },
          {
            slug: "old-shipwreck",
            name: "Old Shipwreck",
            value: "Mariana",
            line: "Open water east of Key Lento.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:9e26dfeb",
          },
          {
            slug: "sunken-passenger-jet",
            name: "Sunken Passenger Jet",
            value: "Mariana",
            line: "Open water east of Key Lento, on a rocky slope.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:d95c1ed5",
          },
          {
            slug: "burg-facility-1",
            name: "Burg Facility 1",
            value: "Mariana",
            line: "West of Mile Zero Air Station, under the yellow BURG platform. The safe inside uses code 80085.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:d948f83e",
          },
          {
            slug: "urca-de-cinco-torres",
            name: "Urca de Cinco Torres",
            value: "Mariana",
            line: "South-east of Key Lento, by the small green islands. Also a Kenton treasure set.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:9f912d46",
          },
          {
            slug: "burg-facility-5",
            name: "Burg Facility 5",
            value: "Mariana",
            line: "Open water east of Key Lento, under a yellow BURG platform. A deep dive.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:c1b7c718",
          },
          {
            slug: "nuestra-senora-lujuriosa",
            name: "Nuestra Señora Lujuriosa",
            value: "Mariana",
            line: "South-east of Key Lento, near Urca de Cinco Torres. Also a Kenton treasure set.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:2def4787",
          },
          {
            slug: "urca-de-santa-sierra",
            name: "Urca de Santa Sierra",
            value: "Mariana",
            line: "East of Key Lento, off its south-east end. Also a Kenton treasure set.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:f6a66ba2",
          },
          {
            slug: "sunken-fishing-vessel",
            name: "Sunken Fishing Vessel",
            value: "Mariana",
            line: "Off the south coast of Key Lento.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:01a44be5",
          },
          {
            slug: "wrecked-submarine",
            name: "Wrecked Submarine",
            value: "Mariana",
            line: "South-east of Key Lento.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:d9077006",
          },
          {
            slug: "nuestra-senora-de-la-noche",
            name: "Nuestra Señora de la Noche",
            value: "Mariana",
            line: "South of Key Lento's south-western tip. Also a Kenton treasure set.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:f0ed9dc4",
          },
          {
            slug: "nuestra-senora-de-las-etica-laxa",
            name: "Nuestra Señora de las Ética Laxa",
            value: "Mariana",
            line: "South of Key Lento and Abismo Key. Also a Kenton treasure set. Some lists spell it de la Ética Laxa.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:bd5c003e",
          },
          {
            slug: "coral-farm",
            name: "Coral Farm",
            value: "Abismo Key",
            line: "Off the south-east tip of Abismo Key.",
            facts: [{ label: "Area", value: "Abismo Key" }],
            pin: "layer:underwater:5ecbafcb",
          },
          {
            slug: "downed-private-jet",
            name: "Downed Private Jet",
            value: "Mariana",
            line: "Off the south coast of Abismo Key.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:fe354869",
          },
          {
            slug: "wrecked-galleon",
            name: "Wrecked Galleon",
            value: "Mariana",
            line: "Far south of Abismo Key.",
            facts: [{ label: "Area", value: "Mariana" }],
            pin: "layer:underwater:88ad17cf",
          }
        ],
      },
    ],
    itemsLabel: "More underwater discoveries",
    mapLinks: [
      { pin: "layer:underwater:d948f83e", label: "BURG Facility 1" },
      { pin: "layer:underwater:a85b4b58", label: "Island Dreams wreck" },
      { pin: "layer:underwater:e577e983", label: "Underwater Hotel" },
    ],
    related: [
      { href: "/guides/diving-and-shipwrecks", label: "Diving and shipwrecks" },
      { href: "/collectibles/burg-underwater-labs", label: "BURG underwater labs" },
      { href: "/collectibles/kenton-treasures", label: "Kenton treasures" },
      { href: "/guides/100-percent-completion", label: "100% checklist" },
      { href: "/checklist", label: "Interactive checklist" },
      { href: "/collectibles", label: "All collectibles" },
    ],
    faqs: [
      {
        question: "How many underwater discoveries are in GTA 6?",
        answer: "33. Finding all 33 is required for 100%. The five BURG labs are part of that 33.",
        sources: underwaterSources,
      },
      {
        question: "Do you need treasure for an underwater discovery?",
        answer: "No. Reaching the site is enough. Kenton's treasure sets are a separate list.",
        sources: underwaterSources,
      },
      {
        question: "Where do you track underwater discoveries?",
        answer: "Progress, Collections, Exploration, Points of Interest, Underwater Discoveries. The pause map can also show the ones you have found.",
        sources: underwaterSources,
      },
    ],
    sources: underwaterSources,
  },
  {
    slug: "basketball-hoops",
    title: "Basketball hoops",
    heading: "Basketball hoops: 90 of 100 for 100%",
    metaTitle: "GTA 6 Basketball Hoops – 90 of 100 Locations by County",
    metaDescription:
      "GTA 6 basketball hoops: 100 across Leonida, 90 needed for 100%, county counts, how to shoot, and the map layer with every pin. Unofficial.",
    line: "100 hoops. Score at any 90 for 100%.",
    intro:
      "There are 100 basketball hoops in Leonida. One basket at a hoop counts it, and repeats do nothing. The 100% checklist needs 90 different hoops, so any 10 can stay undone. Basketball Pro, a Sports challenge, needs all 100. Our map has a pin for every hoop. The county cards below open a pin in that county, and Show all 100 on the map turns the full layer on.",
    quick: [
      { label: "Hoops", value: "100" },
      { label: "100%", value: "90 different hoops" },
      { label: "Vice-Dale", value: "49" },
      { label: "Mariana", value: "18" },
      { label: "Kelly / Leonard / Lummox", value: "14 / 14 / 5" },
      { label: "Challenge", value: "Basketball Pro needs all 100" },
    ],
    tips: [
      { label: "Pick up the ball", value: "A ball usually sits next to the hoop. Pick it up, aim, and shoot. Stand close if the shot falls short." },
      { label: "Start in Key Lento", value: "Jason's house has a hoop at the bottom of the stairs. Key Lento is the easiest early cluster." },
      { label: "Hard hoops are optional", value: "Hamlet prison yards, rooftops and gang turf can wait. You can skip any 10 hoops and still finish the 100% row." },
    ],
    groups: [
      {
        heading: "Hoops by county",
        itemPages: true,
        items: [
          {
            slug: "mariana",
            name: "Mariana County",
            value: "18 hoops",
            line: "Score at hoops in Mariana County. One basket per hoop counts. Open the map layer to see every pin in this county.",
            pin: "layer:hoops:8a0853ea",
          },
          {
            slug: "vice-dale",
            name: "Vice-Dale County",
            value: "49 hoops",
            line: "Score at hoops in Vice-Dale County. One basket per hoop counts. Open the map layer to see every pin in this county.",
            pin: "layer:hoops:6501051d",
          },
          {
            slug: "kelly",
            name: "Kelly County",
            value: "14 hoops",
            line: "Score at hoops in Kelly County. One basket per hoop counts. Open the map layer to see every pin in this county.",
            pin: "layer:hoops:cf717223",
          },
          {
            slug: "leonard",
            name: "Leonard County",
            value: "14 hoops",
            line: "Score at hoops in Leonard County. One basket per hoop counts. Open the map layer to see every pin in this county.",
            pin: "layer:hoops:5bb99201",
          },
          {
            slug: "lummox",
            name: "Lummox County",
            value: "5 hoops",
            line: "Score at hoops in Lummox County. One basket per hoop counts. Open the map layer to see every pin in this county.",
            pin: "layer:hoops:c8735a1e",
          }
        ],
      },
    ],
    mapLinks: [
      { pin: "layer:hoops:8a0853ea", label: "Mariana hoop" }, { pin: "layer:hoops:6501051d", label: "Vice-Dale hoop" }, { pin: "layer:hoops:cf717223", label: "Kelly hoop" }, { pin: "layer:hoops:5bb99201", label: "Leonard hoop" }, { pin: "layer:hoops:c8735a1e", label: "Lummox hoop" },
    ],
    related: [
      { href: "/guides/pool-golf-and-meditation", label: "Pool, golf and basketball" },
      { href: "/guides/100-percent-completion", label: "100% checklist" },
      { href: "/checklist", label: "Interactive checklist" },
      { href: "/activities/basketball", label: "Basketball" },
      { href: "/collectibles", label: "All collectibles" },
    ],
    faqs: [
      {
        question: "How many basketball hoops do you need for 100% in GTA 6?",
        answer: "90 of 100. One basket at a hoop is enough. Basketball Pro needs all 100.",
        sources: hoopSources,
      },
      {
        question: "How many basketball hoops are in each county?",
        answer: "Vice-Dale 49, Mariana 18, Kelly 14, Leonard 14 and Lummox 5.",
        sources: hoopSources,
      },
      {
        question: "Can you miss a basketball hoop for good?",
        answer: "No. Hoops stay available in free play after the story.",
        sources: hoopSources,
      },
    ],
    sources: hoopSources,
  },
  {
    slug: "kenton-treasures",
    title: "Kenton treasures",
    heading: "Kenton treasures: all 7 sets and 41 relics",
    metaTitle: "GTA 6 Kenton Treasures – All 7 Sets, Relic Counts and Map Pins",
    metaDescription:
      "All 7 GTA 6 Kenton treasure sets and 41 relics: five Key Lento wrecks, Belpoint Strait and the Bobcat dive site, with exact map pins. 100% needs any 5 sets. Unofficial.",
    line: "7 dive sets, 41 relics. Any 5 sets count for 100%.",
    intro:
      "Kenton Rees sends you after seven treasure sets and 41 relics. Five sets are shipwrecks off Key Lento. Two later sets, Belpoint Strait and the Bobcat dive site, have no wreck. The 100% checklist needs any five complete sets. The Island Dreams wreck, Nuestra Señora del Ocio, is not one of the seven. Each set below opens its map pin. Pan the metal detector until it flashes green, follow the faster pings, and dig.",
    quick: [
      { label: "Sets", value: "7" },
      { label: "Relics", value: "41" },
      { label: "100%", value: "Any 5 sets" },
      { label: "Starts", value: "Island Dreams, Chapter 1" },
      { label: "Tool", value: "Metal detector" },
    ],
    tips: [
      { label: "Finish Island Dreams first", value: "The mission gives you scuba gear and the metal detector. Buried relics do not ping without it." },
      { label: "Two sets open later", value: "Belpoint Strait and the Bobcat dive site open later in Chapter 3, after the earlier wreck sets." },
      { label: "Sell to Kenton", value: "Take relics back to Kenton in Key Lento. The make money guide has the payouts we actually saw." },
    ],
    groups: [
      {
        heading: "All 7 sets",
        itemPages: true,
        items: [
          {
            slug: "belpoint-strait",
            name: "Belpoint Strait",
            value: "5 relics",
            line: "Off the southern tip of Belpoint, west of Bobcat Bight. No wreck, deep water. Opens later in Chapter 3.",
            pin: "layer:treasures:ca10bb69",
          },
          {
            slug: "bobcat-dive-site",
            name: "Bobcat Dive Site",
            value: "6 relics",
            line: "West of Bobcat Key. No wreck. Opens later in Chapter 3.",
            pin: "layer:treasures:2991c620",
          },
          {
            slug: "urca-de-cinco-torres",
            name: "Urca de Cinco Torres",
            value: "6 relics",
            line: "Off south-eastern Key Lento, east of the small hooked island. Opens after Check In With Kenton.",
            pin: "layer:treasures:a47d31ef",
          },
          {
            slug: "nuestra-senora-lujuriosa",
            name: "Nuestra Señora Lujuriosa",
            value: "6 relics",
            line: "South-west of the hooked island, toward the longer island below it. Opens after Check In With Kenton.",
            pin: "layer:treasures:a742bb43",
          },
          {
            slug: "urca-de-santa-sierra",
            name: "Urca de Santa Sierra",
            value: "6 relics",
            line: "The farthest wreck east of Key Lento. Opens after Check In With Kenton.",
            pin: "layer:treasures:65030cec",
          },
          {
            slug: "nuestra-senora-de-la-noche",
            name: "Nuestra Señora de la Noche",
            value: "7 relics",
            line: "South-east of Key Lento's southern tip. Opens after Island Dreams.",
            pin: "layer:treasures:89e76810",
          },
          {
            slug: "nuestra-senora-de-la-etica-laxa",
            name: "Nuestra Señora de la Ética Laxa",
            value: "5 relics",
            line: "South of Key Lento, off Abismo Key. Opens after Island Dreams.",
            pin: "layer:treasures:4ca0a205",
          }
        ],
      },
    ],
    itemsLabel: "More Kenton sets",
    mapLinks: [
      { pin: "layer:treasures:89e76810", label: "La Noche" },
      { pin: "layer:treasures:ca10bb69", label: "Belpoint Strait" },
      { pin: "layer:treasures:2991c620", label: "Bobcat Dive Site" },
    ],
    related: [
      { href: "/guides/diving-and-shipwrecks", label: "Diving and shipwrecks" },
      { href: "/collectibles/underwater-discoveries", label: "Underwater discoveries" },
      { href: "/guides/make-money-fast", label: "Make money" },
      { href: "/guides/100-percent-completion", label: "100% checklist" },
      { href: "/collectibles", label: "All collectibles" },
    ],
    faqs: [
      {
        question: "How many Kenton treasure sets are in GTA 6?",
        answer: "Seven sets and 41 relics. 100% needs any five complete sets.",
        sources: kentonSources,
      },
      {
        question: "Is the Island Dreams wreck one of Kenton's seven sets?",
        answer: "No. Nuestra Señora del Ocio is the mission wreck. It is an underwater discovery, not one of the seven treasure sets.",
        sources: kentonSources,
      },
      {
        question: "Where are Belpoint Strait and the Bobcat dive site?",
        answer: "Belpoint Strait is off the southern tip of Belpoint. The Bobcat site is west of Bobcat Key. Neither has a wreck, and both open later in Chapter 3.",
        sources: kentonSources,
      },
    ],
    sources: kentonSources,
  },
  {
    slug: "classic-car-parts",
    title: "Classic car parts",
    heading: "Classic car parts: all 15 Wyman wrecks",
    metaTitle: "GTA 6 Classic Car Parts – All 15 Wyman Wreck Locations",
    metaDescription:
      "All 15 GTA 6 Wyman classic-car wrecks for the Transgressor, Riata, Mamba GT and Reynolds Kit Car, with exact map pins. Ultimate Edition. Unofficial.",
    image: "/images/showroom/vehicles/sirius-transgressor-67.webp",
    line: "15 wrecks for Wyman's Ultimate Edition classics.",
    intro:
      "Wyman's Classic Car Collection is Ultimate Edition content. After Thrillbillies in Chapter 2 he asks you to scan wrecks with WAiNK. There are 15 wrecks across four rebuilds: the '67 Transgressor, the '70 Riata, the '64 Mamba GT and the Reynolds Kit Car. The fifth car, the '72 Deviant, has nothing to scan. Each wreck below opens its exact map pin. The hidden-cars guide has the fees and the scrapyard pickup.",
    quick: [
      { label: "Wrecks", value: "15" },
      { label: "Cars", value: "4 rebuilds, plus the '72 Deviant" },
      { label: "Edition", value: "Ultimate Edition" },
      { label: "Scan", value: "WAiNK camera" },
      { label: "Starts", value: "Chapter 2, after Thrillbillies" },
    ],
    tips: [
      { label: "Scan, do not tow", value: "Hold D-pad Up, then R1 or RB, and scan the wreck. You do not haul the shell to Wyman." },
      { label: "Kit Car waits on Chapter 3", value: "The Wild Hog Point wreck sits in a SCOOP container. You need the Cut-Off Tool from Meet the Heders." },
      { label: "Register or garage the reward", value: "After the last scan, pay Wyman on BuckMe and collect the car at his scrapyard near Capri." },
    ],
    groups: [
      {
        heading: "'67 Transgressor wrecks",
        itemPages: true,
        items: [
          {
            slug: "67-transgressor-part-1-3",
            name: "'67 Transgressor part 1/3",
            value: "Port Gellhorn",
            line: "Port Gellhorn trailer park on Tanglewood Lane, north of Sarena's Bargain Store, by the pigs.",
            pin: "layer:car-parts:67-transgressor-part-1-3",
          },
          {
            slug: "67-transgressor-part-2-3",
            name: "'67 Transgressor part 2/3",
            value: "Port Gellhorn",
            line: "Garage behind the blue house with a metal sunflower on Gellhorn Avenue, opposite the Kolt stash house.",
            pin: "layer:car-parts:67-transgressor-part-2-3",
          },
          {
            slug: "67-transgressor-part-3-3",
            name: "'67 Transgressor part 3/3",
            value: "Port Gellhorn",
            line: "South tip of Port Gellhorn, behind Dirt Merchants, along the dirt track and fence.",
            pin: "layer:car-parts:67-transgressor-part-3-3",
          }
        ],
      },
      {
        heading: "'70 Riata wrecks",
        itemPages: true,
        items: [
          {
            slug: "70-riata-part-1-3",
            name: "'70 Riata part 1/3",
            value: "Key Lento",
            line: "Under a stilt house on Sunset Drive, Key Lento, opposite the police impound.",
            pin: "layer:car-parts:70-riata-part-1-3",
          },
          {
            slug: "70-riata-part-2-3",
            name: "'70 Riata part 2/3",
            value: "Southwind",
            line: "Carport at the end of Cangrejo Street, Southwind, west of the Xero station.",
            pin: "layer:car-parts:70-riata-part-2-3",
          },
          {
            slug: "70-riata-part-3-3",
            name: "'70 Riata part 3/3",
            value: "Mariana County",
            line: "Behind the abandoned gas station on Old Fort Road, north of Grassrivers Cafe and Deli.",
            pin: "layer:car-parts:70-riata-part-3-3",
          }
        ],
      },
      {
        heading: "'64 Mamba GT wrecks",
        itemPages: true,
        items: [
          {
            slug: "64-mamba-gt-part-1-4",
            name: "'64 Mamba GT part 1/4",
            value: "Kelly County",
            line: "Garage of a farmhouse east of Port Gellhorn, north of Leonida State Prison.",
            pin: "layer:car-parts:64-mamba-gt-part-1-4",
          },
          {
            slug: "64-mamba-gt-part-2-4",
            name: "'64 Mamba GT part 2/4",
            value: "Ambrosia",
            line: "Alley garage by the Xero station in Ambrosia, between US-35 and Lakewood Way.",
            pin: "layer:car-parts:64-mamba-gt-part-2-4",
          },
          {
            slug: "64-mamba-gt-part-3-4",
            name: "'64 Mamba GT part 3/4",
            value: "Lummox County",
            line: "Half-submerged in the pond east of the Thrillbilly Mud Club dirt track.",
            pin: "layer:car-parts:64-mamba-gt-part-3-4",
          },
          {
            slug: "64-mamba-gt-part-4-4",
            name: "'64 Mamba GT part 4/4",
            value: "Kelly County",
            line: "Under the collapsed bridge north of Moreau, north of Buck Creek Country Store. You can scan it from above.",
            pin: "layer:car-parts:64-mamba-gt-part-4-4",
          }
        ],
      },
      {
        heading: "Reynolds Kit Car wrecks",
        itemPages: true,
        items: [
          {
            slug: "reynolds-kit-car-part-1-5",
            name: "Reynolds Kit Car part 1/5",
            value: "Salton, Vice City",
            line: "Locked garage at Willie's Service Center, SW 7th Avenue, Salton. Breaking in trips an alarm.",
            pin: "layer:car-parts:reynolds-kit-car-part-1-5",
          },
          {
            slug: "reynolds-kit-car-part-2-5",
            name: "Reynolds Kit Car part 2/5",
            value: "Rialto Islands",
            line: "Behind a brown wooden gate on the north side of Casanova Island.",
            pin: "layer:car-parts:reynolds-kit-car-part-2-5",
          },
          {
            slug: "reynolds-kit-car-part-3-5",
            name: "Reynolds Kit Car part 3/5",
            value: "Port Gellhorn",
            line: "Inside the yellow SCOOP container at Wild Hog Point. Needs the Cut-Off Tool from Chapter 3.",
            pin: "layer:car-parts:reynolds-kit-car-part-3-5",
          },
          {
            slug: "reynolds-kit-car-part-4-5",
            name: "Reynolds Kit Car part 4/5",
            value: "Watson Bay",
            line: "Behind Donnie's Auto Repair, next to the Watson Bay Pay 'n' Spray.",
            pin: "layer:car-parts:reynolds-kit-car-part-4-5",
          },
          {
            slug: "reynolds-kit-car-part-5-5",
            name: "Reynolds Kit Car part 5/5",
            value: "Capri",
            line: "Locked garage of a house in north-west Capri.",
            pin: "layer:car-parts:reynolds-kit-car-part-5-5",
          }
        ],
      },
    ],
    itemsLabel: "More classic car parts",
    mapLinks: [
      { pin: "layer:car-parts:67-transgressor-part-1-3", label: "Transgressor part 1" },
      { pin: "layer:car-parts:reynolds-kit-car-part-3-5", label: "Wild Hog Point Kit Car" },
    ],
    related: [
      { href: "/guides/hidden-cars", label: "Hidden and rare cars" },
      { href: "/vehicles/sirius-transgressor-67", label: "'67 Transgressor" },
      { href: "/vehicles/declasse-mamba-gt-64", label: "'64 Mamba GT" },
      { href: "/vehicles/revival-kit-car", label: "Revival Kit Car" },
      { href: "/vehicles/schyster-deviant-72", label: "'72 Deviant" },
      { href: "/guides/scoop-containers", label: "SCOOP containers" },
      { href: "/collectibles", label: "All collectibles" },
    ],
    faqs: [
      {
        question: "How many classic car parts are in GTA 6?",
        answer: "15 wrecks: 3 Transgressor, 3 Riata, 4 Mamba GT and 5 Reynolds Kit Car. The '72 Deviant has no wrecks.",
        sources: carPartSources,
      },
      {
        question: "Do you need the Ultimate Edition for Wyman's cars?",
        answer: "Yes. Wyman's Classic Car Collection is Ultimate Edition content.",
        sources: carPartSources,
      },
      {
        question: "Where is the Wild Hog Point Kit Car wreck?",
        answer: "Inside a yellow SCOOP container on the beach at Wild Hog Point, west of Port Gellhorn. You need the Cut-Off Tool from Chapter 3.",
        sources: carPartSources,
      },
    ],
    sources: carPartSources,
  },
  {
    slug: "bank-jobs",
    title: "Bank jobs",
    heading: "Bank jobs: 14 small banks after Credit Check",
    metaTitle: "GTA 6 Bank Jobs – 14 Small Banks After Credit Check",
    metaDescription:
      "The 14 small GTA 6 bank jobs that open after Credit Check, with take ranges and map pins. 100% needs all 22 bank jobs. Vault banks stay counted, not walked through. Unofficial.",
    line: "14 small banks after Credit Check. 100% needs all 22.",
    intro:
      "Bank jobs open after Credit Check in Chapter 3, once you have the Dye Pack Jammer. There are 22 bank jobs in all: 14 small banks and 8 later vault banks. 100% needs every one. A small bank counts when both the cash drawer and the safe are looted. Safe codes change from one playthrough to the next. This page lists the 14 small banks you can rob in Chapter 3. The eight vault banks are counted here and not walked through.",
    quick: [
      { label: "Bank jobs", value: "22" },
      { label: "Small banks", value: "14, after Credit Check" },
      { label: "Vault banks", value: "8, later in the story" },
      { label: "100%", value: "All 22" },
      { label: "Trophy", value: "Maximum Withdrawal, 5 vaults" },
    ],
    tips: [
      { label: "Bring the jammer", value: "Without the Dye Pack Jammer from Credit Check, dye packs ruin the marked bills." },
      { label: "Loot drawer and safe", value: "A small bank stays incomplete until both the cash drawer and the safe are empty." },
      { label: "Launder the take", value: "Bank cash is marked. The fences guide covers cleaning marked bills." },
    ],
    groups: [
      {
        heading: "The 14 small banks",
        itemPages: true,
        items: [
          {
            slug: "fleeca-key-lento",
            name: "Fleeca - Key Lento",
            value: "$5,000-$20,000",
            line: "Key Lento, Mariana County. Loot both the cash drawer and the safe.",
            pin: "layer:banks:fleeca-key-lento"
          },
          {
            slug: "shorefront-watson-bay",
            name: "ShoreFront - Watson Bay",
            value: "$5,000-$20,000",
            line: "Watson Bay, Mariana County. Loot both the cash drawer and the safe.",
            pin: "layer:banks:shorefront-watson-bay"
          },
          {
            slug: "gibson-brothers-bank",
            name: "Gibson Brothers Bank",
            value: "$10,000-$30,000",
            line: "Capri, Mariana County. This branch is not on our map pins yet. Loot both the cash drawer and the safe."
          },
          {
            slug: "lombank-peacock-bay",
            name: "Lombank - Peacock Bay",
            value: "$5,000-$20,000",
            line: "Peacock Bay, Vice City. Loot both the cash drawer and the safe.",
            pin: "layer:banks:lombank-peacock-bay"
          },
          {
            slug: "fleeca-peacock-bay",
            name: "Fleeca - Peacock Bay",
            value: "$5,000-$20,000",
            line: "Peacock Bay, Vice City. Loot both the cash drawer and the safe.",
            pin: "layer:banks:fleeca-peacock-bay"
          },
          {
            slug: "shorefront-downtown",
            name: "ShoreFront - Downtown",
            value: "$5,000-$15,000",
            line: "Downtown, Vice City. Loot both the cash drawer and the safe.",
            pin: "layer:banks:shorefront-downtown"
          },
          {
            slug: "shorefront-rockridge",
            name: "ShoreFront - Rockridge",
            value: "$5,000-$20,000",
            line: "Rockridge, Vice City. Loot both the cash drawer and the safe.",
            pin: "layer:banks:shorefront-rockridge"
          },
          {
            slug: "lombank-bayside",
            name: "Lombank - Bayside",
            value: "$15,000-$45,000",
            line: "Bayside / Crosstown, Vice City. Loot both the cash drawer and the safe.",
            pin: "layer:banks:lombank-bayside"
          },
          {
            slug: "fleeca-washington-beach",
            name: "Fleeca - Washington Beach",
            value: "$10,000-$30,000",
            line: "Washington Beach, Vice Beach. Loot both the cash drawer and the safe.",
            pin: "layer:banks:fleeca-washington-beach"
          },
          {
            slug: "lombank-ocean-beach",
            name: "Lombank - Ocean Beach",
            value: "$15,000-$45,000",
            line: "Ocean Beach, Vice Beach. Ocean Beach has more than one Lombank; use the map layer if this pin is the vault branch. Loot both the cash drawer and the safe.",
            pin: "layer:banks:lombank-ocean-beach"
          },
          {
            slug: "fleeca-ocean-beach",
            name: "Fleeca - Ocean Beach",
            value: "$5,000-$15,000",
            line: "Ocean Beach, Vice Beach. Ocean Beach has more than one Fleeca. Loot both the cash drawer and the safe.",
            pin: "layer:banks:fleeca-ocean-beach"
          },
          {
            slug: "shorefront-ocean-beach",
            name: "ShoreFront - Ocean Beach",
            value: "$5,000-$15,000",
            line: "Ocean Beach, Vice Beach. Ocean Beach has more than one ShoreFront. Loot both the cash drawer and the safe.",
            pin: "layer:banks:shorefront-ocean-beach"
          },
          {
            slug: "druthers-state-bank",
            name: "Druthers State Bank",
            value: "$15,000-$45,000",
            line: "Belville, Leonard County. This branch is not on our map pins yet. Loot both the cash drawer and the safe."
          },
          {
            slug: "shorefront-ambrosia",
            name: "ShoreFront - Ambrosia",
            value: "$5,000-$15,000",
            line: "Ambrosia, Kelly County. Loot both the cash drawer and the safe.",
            pin: "layer:banks:shorefront-ambrosia"
          }
        ],
      },
    ],
    itemsLabel: "More small banks",
    mapLinks: [
      { pin: "layer:banks:fleeca-key-lento", label: "Fleeca Key Lento" },
      { pin: "layer:banks:fleeca-washington-beach", label: "Fleeca Washington Beach" },
      { pin: "layer:banks:shorefront-ambrosia", label: "ShoreFront Ambrosia" },
    ],
    related: [
      { href: "/guides/heists-and-robberies", label: "Heists and robberies" },
      { href: "/guides/selling-to-fences", label: "Selling to fences" },
      { href: "/guides/100-percent-completion", label: "100% checklist" },
      { href: "/checklist", label: "Interactive checklist" },
      { href: "/collectibles", label: "All collectibles" },
    ],
    faqs: [
      {
        question: "How many bank jobs are in GTA 6?",
        answer: "22: 14 small banks and 8 vault banks. 100% needs all 22.",
        sources: bankJobSources,
      },
      {
        question: "When do small bank jobs unlock?",
        answer: "After Credit Check in Chapter 3, which gives you the Dye Pack Jammer.",
        sources: bankJobSources,
      },
      {
        question: "What counts as finishing a small bank?",
        answer: "Loot both the cash drawer and the safe. The map icon shows which of those you have done.",
        sources: bankJobSources,
      },
    ],
    sources: bankJobSources,
  },
  {
    slug: "meteorites",
    title: "Meteorites",
    heading: "Meteorites: glowing fragments you can sell",
    metaTitle: "GTA 6 Meteorites – Where to Find Fragments and Where to Sell",
    metaDescription:
      "GTA 6 meteorite fragments: how to spot the glowing rocks, where to sell them to Kenton or a pawn shop, the BURG lab safe, and the map layer. Counts differ by source. Unofficial.",
    line: "Glowing fragments. Sell them. Not a 100% row.",
    intro:
      "Meteorite fragments are small dark rocks with cracks that glow, easier to spot at night. They sit on beaches, under trees, on lonely islands and underwater, including inside BURG labs. Rockstar has not published a total. Fan maps currently list about 311 to 327 fragments, and our Leonida map currently pins 304. They are not on the 100% checklist and they have no trophy. Sell them to Kenton Rees in Key Lento or at a pawn shop.",
    quick: [
      { label: "Our map pins", value: "304" },
      { label: "Published maps", value: "About 311 to 327" },
      { label: "100%", value: "No" },
      { label: "Sell to", value: "Kenton or a pawn shop" },
      { label: "Typical price", value: "About $50 each" },
    ],
    tips: [
      { label: "Hunt at night", value: "The cracks glow in the dark, so a night pass finds fragments a daytime drive walks past." },
      { label: "Check the BURG safe", value: "BURG Facility 1, west of Mile Zero Air Station, has a safe with code 80085. The code is on the lab computer. The safe holds a meteorite." },
      { label: "No in-game counter", value: "The game does not keep a meteorite checklist. Mark pins found on our map if you want a tally." },
    ],
    mapLinks: [
      { pin: "layer:underwater:d948f83e", label: "BURG Facility 1 safe" },
    ],
    related: [
      { href: "/collectibles/burg-underwater-labs", label: "BURG underwater labs" },
      { href: "/guides/diving-and-shipwrecks", label: "Diving" },
      { href: "/guides/make-money-fast", label: "Make money" },
      { href: "/collectibles", label: "All collectibles" },
    ],
    faqs: [
      {
        question: "How many meteorites are in GTA 6?",
        answer: "Rockstar has not published a total. Fan maps list about 311 to 327 fragments. Our map currently pins 304.",
        sources: meteoriteSources,
      },
      {
        question: "Where do you sell meteorites in GTA 6?",
        answer: "To Kenton Rees at Island Dreams in Key Lento, or at a pawn shop. Published guides put the price at about $50 each.",
        sources: meteoriteSources,
      },
      {
        question: "Do meteorites count for 100%?",
        answer: "No. They have no trophy and no 100% row. Picking one up is a cash find.",
        sources: meteoriteSources,
      },
    ],
    sources: meteoriteSources,
  },
];
