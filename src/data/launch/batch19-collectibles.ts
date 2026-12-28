/**
 * Collectible hubs for content batch 19.
 * Spread into collectibleGuides in collectible-guides.ts. No per-item pages.
 */
import type { CollectibleGuide } from "./collectible-guides";
import { luxuryWatchSources } from "./batch19-sources";

const county = (value: string) => [{ label: "County", value }];
const withHideout = (countyName: string, hideout: string) => [
  { label: "County", value: countyName },
  { label: "Hideout", value: hideout },
];

export const batch19CollectibleGuides: CollectibleGuide[] = [
  {
    slug: "luxury-watches",
    title: "Luxury watches",
    heading: "Luxury watch locations (31 of 34 confirmed)",
    metaTitle: "GTA 6 Luxury Watches – 31 of 34 Locations",
    metaDescription:
      "Where to find GTA 6's luxury watches: 31 of the 34 spots that two guides agree on, by county, with the safe, hideout and Domestobot tricks, plus the last three still being confirmed. Unofficial.",
    line: "34 watches, with 31 spots confirmed so far.",
    intro:
      "There are 34 luxury watches, one of four Discovered Styles groups alongside 13 Jason styles, 15 Lucia styles and 17 tattoo magazines, 79 looks in all, and 100% needs any 70 of them. Progress, then Collections, then Exploration, then Discovered Styles shows how many you have, but not their names, so the ones you've collected are worn from the home wardrobe under Accessories, and collecting them unlocks the time-of-day cheats listed on the cheats page. Many are a Key Valuable inside a gang hideout, several more are in a house safe or on a bedside table in a villa, and this page confirms 31 spots that two guides agree on, with the last three still being checked, and we'll update this page when a second guide confirms them.",
    quick: [
      { label: "Watches", value: "34" },
      { label: "Confirmed here", value: "31" },
      { label: "By county (confirmed)", value: "Mariana 8, Kelly 1, Vice-Dale 19, Leonard 1, Lummox 2" },
      { label: "For 100%", value: "Any 70 of 79 Discovered Styles" },
      { label: "Wear them", value: "Wardrobe > Accessories" },
    ],
    tips: [
      {
        label: "Hideouts",
        value: "Hideouts are guarded. Sneaking in from the roof often works, including at Casa Guardia and the Catalan Key mansion",
      },
      {
        label: "Domestobot",
        value: "Flip the Domestobot off (hold L2 or LT, then press R1 or RB) and it opens the compartment with the watch",
      },
      {
        label: "Millport",
        value: "The Millport watch needs the Cut-Off Tool from Chapter 3's Meet the Heders",
      },
      {
        label: "Dalton Island",
        value: "The Dalton Island watch only appears when you're playing solo",
      },
    ],
    groups: [
      {
        heading: "Mariana County (8)",
        itemPages: false,
        items: [
          {
            slug: "alcazar-key-lento",
            name: "Novak Laurent Alcazar",
            value: "Key Lento",
            line: "On the bedroom dresser in the party house on Dolphin Drive in north-east Key Lento, the one with a green walrus statue out front.",
            facts: county("Mariana"),
            pin: "confirmed:leonida-keys",
          },
          {
            slug: "octane-elite-bobcat",
            name: "Crowex Octane 'Elite'",
            value: "Bobcat Key",
            line: "In the second-floor office of the Palmer Fisheries warehouse at the south end of Bobcat Key, a La Polilla Negra hideout.",
            facts: withHideout("Mariana", "La Polilla Negra"),
            pin: "confirmed:bobcat-key",
          },
          {
            slug: "quantum-watson-bay",
            name: "B&G Ark Royal Quantum",
            value: "Watson Bay",
            line: "On the second floor of the Watson Bay Safe House, on the desk by the security monitors, in a La Polilla Negra hideout.",
            facts: withHideout("Mariana", "La Polilla Negra"),
            pin: "confirmed:watson-bay",
          },
          {
            slug: "ashore-chrono-capri-ravella",
            name: "B&G Ark Royal Ashore Chrono",
            value: "Capri",
            line: "On the table by the window in the second-floor bedroom of a villa on Ravella Drive in south Capri.",
            facts: county("Mariana"),
            pin: "confirmed:capri",
          },
          {
            slug: "argonaut-capri-clovis",
            name: "Novak Laurent Argonaut",
            value: "Capri",
            line: "On the bed next to shopping bags, in a house on Clovis Way in north-west Capri.",
            facts: county("Mariana"),
            pin: "confirmed:capri",
          },
          {
            slug: "ashore-capri-coconut",
            name: "B&G Ark Royal Ashore",
            value: "Capri",
            line: "On the bedside table of the three-storey villa on Coconut Cove Court in west Capri.",
            facts: county("Mariana"),
            pin: "confirmed:capri",
          },
          {
            slug: "ambassador-capri-coconut",
            name: "Crowex Ambassador",
            value: "Capri",
            line: "On the TV stand in the upstairs bedroom of the last house at the end of Coconut Cove Court.",
            facts: county("Mariana"),
            pin: "confirmed:capri",
          },
          {
            slug: "ashore-belpoint",
            name: "B&G Ark Royal Ashore",
            value: "Belpoint",
            line: "In a safe inside the capsized yacht on the hooked peninsula at the south of Belpoint: go in from the back, and use a flashlight on the code, which is partly hidden behind a painting.",
            facts: county("Mariana"),
          },
        ],
      },
      {
        heading: "Kelly County (1)",
        itemPages: false,
        items: [
          {
            slug: "orca-port-gellhorn",
            name: "Crowex Octane 'Orca'",
            value: "Port Gellhorn",
            line: "In the small office by the bar on the south side of Kingpin Bowling, a Kolt & Associates hideout.",
            facts: withHideout("Kelly", "Kolt & Associates"),
            pin: "confirmed:port-gellhorn",
          },
        ],
      },
      {
        heading: "Vice-Dale County (19)",
        itemPages: false,
        items: [
          {
            slug: "ashore-southside-trap",
            name: "B&G Ark Royal Ashore",
            value: "Southside",
            line: "On the kitchen counter of the PTT Youngin$ trap house off SW 3rd Ave, next to the Xero Car Wash.",
            facts: withHideout("Vice-Dale", "PTT Youngin$"),
            pin: "confirmed:southside-vice-city",
          },
          {
            slug: "argonaut-southside-kamar",
            name: "Novak Laurent Argonaut",
            value: "Southside",
            line: "On the table with the TV just inside the Kamar Devon Community Center, a PTT Youngin$ hideout.",
            facts: withHideout("Vice-Dale", "PTT Youngin$"),
            pin: "confirmed:southside-vice-city",
          },
          {
            slug: "argonaut-catalan-key",
            name: "Novak Laurent Argonaut",
            value: "Catalan Key",
            line: "In the mansion at the end of Ocean Sound Road at the south tip of Catalan Key: climb to the roof and drop onto the upper balcony, and a guard is in the yard.",
            facts: county("Vice-Dale"),
          },
          {
            slug: "octane-midas-balsero",
            name: "Crowex Octane 'Midas'",
            value: "Balsero",
            line: "In the garage office of the Leonida Carrier Warehouse, a hideout run by ex-military mercenaries.",
            facts: withHideout("Vice-Dale", "Ex-military mercenaries"),
            pin: "confirmed:balsero",
          },
          {
            slug: "submerge-balsero",
            name: "Crowex Submerge",
            value: "Balsero",
            line: "In a storage unit on NW 17th Street: flip the Domestobot off and it opens a compartment with the watch and cash.",
            facts: county("Vice-Dale"),
            pin: "confirmed:balsero",
          },
          {
            slug: "ashore-balsero-saber",
            name: "B&G Ark Royal Ashore",
            value: "Balsero",
            line: "In the upstairs office of the Saber Shipping Facility, a Guardia Brothers hideout.",
            facts: withHideout("Vice-Dale", "Guardia Brothers"),
            pin: "confirmed:balsero",
          },
          {
            slug: "argonaut-augies",
            name: "Novak Laurent Argonaut",
            value: "Rockridge",
            line: "In the office safe behind reception at Augie's Accounting Solutions on NW 8th Street.",
            facts: county("Vice-Dale"),
            pin: "confirmed:crosstown",
          },
          {
            slug: "ambassador-breakfast",
            name: "Crowex Ambassador 'Breakfast'",
            value: "Crosstown",
            line: "In the safe at the bottom of the stairs in the abandoned Marbelle Hotel in south Crosstown, code 955214, with the clue note on the roof and the same code on the safe codes page.",
            facts: county("Vice-Dale"),
            pin: "confirmed:crosstown",
          },
          {
            slug: "ambassador-casa-guardia",
            name: "Crowex Ambassador",
            value: "Little Cuba",
            line: "On the top-floor table at the back of Casa Guardia on NW 3rd Ave, a Guardia Brothers hideout, and you drop in through the roof hatch.",
            facts: withHideout("Vice-Dale", "Guardia Brothers"),
            pin: "confirmed:little-cuba",
          },
          {
            slug: "octane-plutus",
            name: "Crowex Octane 'Plutus'",
            value: "VCIA",
            line: "In the bedroom of the second-to-last apartment on the right, on the top floor of Park Apartments on El Joven Boulevard.",
            facts: county("Vice-Dale"),
            pin: "confirmed:vice-city-international-airport",
          },
          {
            slug: "ashore-vcia-lost-found",
            name: "B&G Ark Royal Ashore",
            value: "VCIA",
            line: "In the Lost and Found room at Vice City International Airport, which is heavily guarded, so expect a high wanted level.",
            facts: county("Vice-Dale"),
            pin: "confirmed:vice-city-international-airport",
          },
          {
            slug: "ambassador-port",
            name: "Crowex Ambassador",
            value: "Port Vice City",
            line: "In the baggage room of the cruise terminal at the north-west end of the port, and one guide calls that terminal Terminal E.",
            facts: county("Vice-Dale"),
            pin: "confirmed:vc-port",
          },
          {
            slug: "submerge-ratface",
            name: "Crowex Submerge 'Ratface'",
            value: "Ocean Beach",
            line: "On the penthouse roof terrace of a hotel tower, reached by the west elevator and the south-west door, and sources differ on the building name (Lux Apollo Heights or Luxx Artemis Heights).",
            facts: county("Vice-Dale"),
            pin: "confirmed:ocean-beach",
          },
          {
            slug: "haute-grandeur-condatis",
            name: "Novak Laurent Haute Grandeur",
            value: "Ocean Beach",
            line: "On the small couch in the rooftop penthouse of the Condatis building on Koko Boulevard.",
            facts: county("Vice-Dale"),
            pin: "confirmed:ocean-beach",
          },
          {
            slug: "ashore-chrono-dalton",
            name: "B&G Ark Royal Ashore Chrono",
            value: "Dalton Island",
            line: "At a beach camp with junk at the south-east of Dalton Island, only when you're playing solo, and guides add to go as Lucia, in the morning, and follow a barking dog.",
            facts: county("Vice-Dale"),
          },
          {
            slug: "quantum-leaf-links",
            name: "B&G Ark Royal Quantum",
            value: "Leaf Links",
            line: "In the garage beside a mansion on Delamore Drive by the golf course, near the bridge to Washington Beach.",
            facts: county("Vice-Dale"),
          },
          {
            slug: "ambassador-vespucci-nw",
            name: "Crowex Ambassador",
            value: "Vespucci Island",
            line: "On the TV stand in the upstairs bedroom of a big waterfront villa on the north-west side of Vespucci Island, on Neptune Circle.",
            facts: county("Vice-Dale"),
          },
          {
            slug: "ashore-chrono-vespucci",
            name: "B&G Ark Royal Ashore Chrono",
            value: "Vespucci Island",
            line: "On the upstairs bedroom table of a villa at the south-east tip of Vespucci Island, on Neptune Circle.",
            facts: county("Vice-Dale"),
          },
          {
            slug: "octane-kaleidoscope",
            name: "Crowex Octane 'Kaleidoscope'",
            value: "Casanova Island",
            line: "On the upstairs bedroom table by the balcony, in a villa on the north waterfront of Casanova Island.",
            facts: county("Vice-Dale"),
          },
        ],
      },
      {
        heading: "Leonard County (1)",
        itemPages: false,
        items: [
          {
            slug: "ashore-waning-sands",
            name: "B&G Ark Royal Ashore",
            value: "Waning Sands",
            line: "On the bedroom dresser of a villa on Mamey Circle.",
            facts: county("Leonard"),
            pin: "confirmed:waning-sands",
          },
        ],
      },
      {
        heading: "Lummox County (2)",
        itemPages: false,
        items: [
          {
            slug: "ambassador-sprunk",
            name: "Crowex Ambassador 'Sprunk'",
            value: "Lake Tallaloko",
            line: "On the second floor of a cabin in the guarded camp by Lake Tallaloko, and guides suggest approaching from the lake side.",
            facts: county("Lummox"),
          },
          {
            slug: "haute-grandeur-millport",
            name: "Novak Laurent Haute Grandeur",
            value: "Millport",
            line: "In the yellow Scoop container on top of a container stack at the Millport docks, opened with the Cut-Off Tool from Chapter 3's Meet the Heders, in a restricted area where one guide climbs up by stacking vehicles with the dock telehandler.",
            facts: county("Lummox"),
            pin: "confirmed:millport",
          },
        ],
      },
      {
        heading: "Still being checked: 3 slots left (only one guide lists these so far)",
        itemPages: false,
        items: [
          {
            slug: "haute-grandeur-little-cuba",
            name: "Novak Laurent Haute Grandeur",
            value: "Little Cuba",
            line: "Only one guide lists a Little Cuba Haute Grandeur so far, sources differ on the building (a blue building next to Alvaro Auto Shop on Northbrook Drive, or an apartment safe at Farmacia Tu Salud at NW 3rd St and NW 4th Ave), and we'll update this when a second guide confirms it.",
            facts: county("Vice-Dale"),
          },
          {
            slug: "dolphin-drive-vr-gamer",
            name: "House safe, VR gamer",
            value: "Key Lento",
            line: "Only one guide lists a house safe on Dolphin Drive in Key Lento that appears when the VR gamer is home, and we'll update this when a second guide confirms it.",
            facts: county("Mariana"),
          },
          {
            slug: "reservoir-street-ambrosia",
            name: "House safe",
            value: "Ambrosia",
            line: "Only one guide lists a house safe on Reservoir Street in Ambrosia, and we'll update this when a second guide confirms it.",
            facts: [{ label: "County", value: "Not stated" }],
          },
          {
            slug: "naked-man-encounter",
            name: "Random encounter",
            value: "Unconfirmed",
            line: "Only one guide lists a watch handed over in a random encounter with a naked man, and we'll update this when a second guide confirms it.",
            facts: [{ label: "County", value: "Not stated" }],
          },
        ],
      },
    ],
    mapLinks: [
      { pin: "confirmed:leonida-keys", label: "Key Lento" },
      { pin: "confirmed:bobcat-key", label: "Bobcat Key" },
      { pin: "confirmed:watson-bay", label: "Watson Bay" },
      { pin: "confirmed:capri", label: "Capri" },
      { pin: "confirmed:port-gellhorn", label: "Port Gellhorn" },
      { pin: "confirmed:southside-vice-city", label: "Southside" },
      { pin: "confirmed:balsero", label: "Balsero" },
      { pin: "confirmed:crosstown", label: "Crosstown" },
      { pin: "confirmed:little-cuba", label: "Little Cuba" },
      { pin: "confirmed:vice-city-international-airport", label: "Vice City International Airport" },
      { pin: "confirmed:vc-port", label: "Port Vice City" },
      { pin: "confirmed:ocean-beach", label: "Ocean Beach" },
      { pin: "confirmed:waning-sands", label: "Waning Sands" },
      { pin: "confirmed:millport", label: "Millport" },
    ],
    related: [
      { href: "/collectibles/magazine-styles", label: "Magazine styles" },
      { href: "/collectibles/magazine-tattoos", label: "Magazine tattoos" },
      { href: "/guides/clothing-hair-tattoos", label: "Clothes, hair and tattoos" },
      { href: "/guides/100-percent-completion", label: "100% checklist" },
      { href: "/guides/safe-codes", label: "Safe codes" },
      { href: "/guides/heists-and-robberies", label: "Heists and robberies" },
      { href: "/cheats", label: "Cheats" },
      { href: "/guides/permanent-stat-upgrades", label: "Permanent stat upgrades" },
    ],
    faqs: [
      {
        question: "How many luxury watches are in GTA 6?",
        answer:
          "34. They sit in Discovered Styles with 13 Jason styles, 15 Lucia styles and 17 tattoo magazines, 79 looks in all. 100% needs any 70 of the 79. This page confirms 31 spots that two guides agree on. The last three are still being checked, and the leads at the bottom are ones only a single guide lists so far.",
        sources: luxuryWatchSources,
      },
      {
        question: "Where do you find luxury watches in GTA 6?",
        answer:
          "Many are a Key Valuable in a gang hideout, and several are in a house safe or on a bedside table in a villa. Of the 31 confirmed spots, Mariana has 8, Kelly has 1, Vice-Dale has 19, Leonard has 1 and Lummox has 2. Hideouts are guarded, and sneaking in from the roof often works at Casa Guardia and the Catalan Key mansion.",
        sources: luxuryWatchSources,
      },
      {
        question: "How do you get the Domestobot watch in GTA 6?",
        answer:
          "The Crowex Submerge is in a storage unit on NW 17th Street in Balsero. Flip the Domestobot off by holding L2 or LT, then pressing R1 or RB. It opens a compartment with the watch and cash.",
        sources: luxuryWatchSources,
      },
      {
        question: "What is the Marbelle Hotel safe code in GTA 6?",
        answer:
          "955214. The Crowex Ambassador 'Breakfast' is in the safe at the bottom of the stairs in the abandoned Marbelle Hotel in south Crosstown, and the clue note is on the roof. The same code is on the safe codes page.",
        sources: luxuryWatchSources,
      },
      {
        question: "How do you get the watch on top of the containers at Millport?",
        answer:
          "The Novak Laurent Haute Grandeur is in the yellow Scoop container on top of a container stack at the Millport docks. Open it with the Cut-Off Tool from Chapter 3's Meet the Heders. The docks are a restricted area, and one guide climbs the stack by stacking vehicles with the dock telehandler.",
        sources: luxuryWatchSources,
      },
      {
        question: "Where do I see the watches I've collected in GTA 6?",
        answer:
          "Wear them from the home wardrobe under Accessories. Progress, then Collections, then Exploration, then Discovered Styles shows the count, but the watches can't be viewed by name there. Collecting them also unlocks the time-of-day cheats listed on the cheats page.",
        sources: luxuryWatchSources,
      },
    ],
    sources: luxuryWatchSources,
  },
];
