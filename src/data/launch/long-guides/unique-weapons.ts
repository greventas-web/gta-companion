import type { LongGuide } from "./types";
import { uniqueWeaponsSources } from "../batch10-sources";

export const uniqueWeaponsGuide: LongGuide = {
  slug: "unique-weapons",
  path: "/guides/unique-weapons",
  title: "GTA 6 Unique Weapons: Locations, Map Pins and How to Get Them",
  heading: "Unique weapons: where the named guns are hidden",
  description:
    "Where to find GTA 6 unique weapons through Chapter 3: the Key Lento SM-69, Assassin Nipper, Smuggler Gorse, Black Eagle Kalinga, Hellspawn shotgun, Mercenary LMG 6 and more, with exact map pins. Unofficial.",
  keywords: [
    "GTA 6 unique weapons",
    "GTA 6 unique weapon locations",
    "GTA 6 Assassin Nipper",
    "GTA 6 Black Eagle Kalinga",
    "GTA 6 Hellspawn shotgun",
    "GTA 6 SM-69 location",
    "GTA 6 Mercenary LMG 6",
    "GTA 6 Couch Potato Mustang",
  ],
  updated: "2026-12-31",
  image: "/images/official/editions/ultimate_edition_weapon_variants_01.webp",
  imageAlt: "Weapon variants. Image: Rockstar Games",
  kind: "weapon",
  intro: [
    "Unique weapons are one-off versions of ordinary guns. They keep a name, a finish and a fixed set of attachments, and they stay unlocked for both Jason and Lucia once either of them picks one up. If you lose a unique gun, take it back out of a weapon locker at Ammu-Nation. Unique weapons are not required for 100%.",
    "This page lists the named finds that two or more published guides agree on, through Chapter 3. Each row opens the exact map pin. The [combat guide](/guides/combat-and-weapons) covers healing, Focus and cover. Store prices below are the ordinary gun's Ammu-Nation price, not a unique-only shop tag.",
  ],
  facts: [
    { label: "Shared?", value: "Yes, once either character picks it up" },
    { label: "Can you modify them?", value: "No" },
    { label: "Lost one?", value: "Weapon locker at Ammu-Nation" },
    { label: "Needed for 100%?", value: "No" },
    { label: "Map layer", value: "Weapon finds" },
  ],
  sections: [
    {
      id: "how-they-work",
      heading: "How unique weapons work",
      paragraphs: [
        "A unique gun shows a yellow gun icon in the world. Pick it up and it stays in the locker even after Wasted or Busted. Ordinary dropped guns do not. You cannot fit a suppressor or a larger magazine later, so the unique's own attachments are the whole package.",
        "Some uniques sit in free roam from Chapter 1. A few wait on a story step, a night event, or the Cut-Off Tool from Meet the Heders in Chapter 3. If a pin is on a restricted dock or a Chapter 3 bunker, the table says so.",
      ],
    },
    {
      id: "chapter-1",
      heading: "Chapter 1 finds worth grabbing first",
      paragraphs: [
        "These are open as soon as you can drive around Key Lento, or after Building a Life for the Balsero bunker. Open a pin, then follow the steps under the table.",
      ],
      table: {
        caption: "Early unique weapons, with exact map pins",
        head: ["Weapon", "Where", "When", "Map"],
        rows: [
          [
            "Shrewsbury SM-69",
            "Balcony of the radio tower by Nifty Threads, Key Lento",
            "Chapter 1",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:shrewsbury-sm-69-key-lento)",
          ],
          [
            "Unpacked Comshot 12",
            "House on the north-west coast of Key Lento, bathroom behind the upstairs bedroom door",
            "Chapter 1",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:comshot-12)",
          ],
          [
            "Gun Nut SMS-01",
            "Beach house south-east of The Wonder Whale, Key Lento",
            "Chapter 1",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:gun-nut-sms-01)",
          ],
          [
            "Assassin Nipper .38",
            "Floor hatch of the Derelict Spy Vessel, south-east Permit Keys",
            "Chapter 1, Jason",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:assassin-pistol)",
          ],
          [
            "Smuggler Gorse 425",
            "Sand beside a tilted boat, northernmost Permit Keys island",
            "Chapter 1",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:smuggler-gorse-425)",
          ],
          [
            "Conspiracist Type 9",
            "Bunker under the antenna RV, south-west of the Griffin range, Balsero",
            "After Building a Life",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:conspiracist-type-9-smg)",
          ],
          [
            "Hauners H-AT",
            "Same Balsero bunker as the Conspiracist",
            "After Building a Life",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:rocket-launcher-bunker)",
          ],
          [
            "Crabshack VF5",
            "Keypad boathouse at the Pelican Valley research outpost, code 0212",
            "Chapter 1",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:crabshack-vf5-smg-unique-variant)",
          ],
          [
            "Cruel Huntsman's SM-69",
            "Boardwalk of a hunting cabin in the marsh south-west of Hamlet",
            "Chapter 1",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:cruel-huntsman-s-sm-69)",
          ],
          [
            "Donnie's Hawk & Little .38",
            "Trunk of Donnie's car during Don Gone",
            "Chapter 1, missable",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:donnie-s-h-l-38)",
          ],
        ],
      },
      steps: [
        "SM-69: hop the fence by the Badger building, take the grey door, then the stairs and two ladders. The rifle leans on the balcony railing. A parachute waits on the roof. [Open the pin](/map?category=weapon-finds&pin=layer:weapon-finds:shrewsbury-sm-69-key-lento).",
        "Permit Keys: take a boat from the Southwind dock. Use Focus on the spy vessel to spot the floor hatch for the Assassin Nipper .38. The Smuggler Gorse 425 is on the sand by the tilted boat on the northern island.",
        "Balsero bunker: finish Building a Life first. Enter the antenna RV, open the floor hatch, and take the Conspiracist Type 9 and the Hauners H-AT.",
        "Crabshack VF5: the research-outpost puzzle and codes 0072 and 0212 are on the [easter eggs guide](/guides/easter-eggs).",
        "Donnie's revolver: open the trunk before you destroy the car. Once the car is gone, that copy is gone.",
      ],
      image: {
        src: "/images/armory/weapons/shrewsbury-sm-69.webp",
        alt: "Shrewsbury SM-69 sniper rifle",
        caption: "The Key Lento radio-tower SM-69 is the early sniper most players grab first.",
        width: 1280,
        height: 720,
      },
    },
    {
      id: "more-early",
      heading: "More Chapter 1 and Chapter 2 finds",
      paragraphs: [
        "These take a short trip off the story path. Two published guides agree on each spot.",
      ],
      table: {
        caption: "Further unique weapons through Chapter 2",
        head: ["Weapon", "Where", "Map"],
        rows: [
          [
            "Swamp Bait Akulus",
            "Ruined cabin in the Pelican Valley swamp, with the Cruel Huntsman's SM-69 nearby",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:swamp-bait-akulus)",
          ],
          [
            "Drug Mule KZ-59",
            "Under a sunken boat off the northern Riquezas Keys",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:drug-mule-kz-59)",
          ],
          [
            "Turnt Nipper .38",
            "Paramotor caught in a tree at Bobcat Bight. Shoot the lines",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:turnt-nipper-38)",
          ],
          [
            "Convict Kalinga .50",
            "Mine tunnel under a shack north of Leonida State Prison",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:convict-kalinga-50)",
          ],
          [
            "Hunter's Laird 350",
            "Reward for driving the injured hunter south of Hamlet to hospital",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:hunter-s-laird-350)",
          ],
          [
            "Kingfishers W-22",
            "Weapon case at the Wetman Bay fishing compound",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:kingfishers-w-22-legendary)",
          ],
          [
            "Hellspawn Comshot 12",
            "Beat Satan after the north Port Gellhorn campfire, Chapter 2",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:hellspawn-comshot-12)",
          ],
          [
            "Couch Potato Mustang .357",
            "Couch hanging in a tree off Tanglewood Lane, Port Gellhorn. Shoot the ropes and sit",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:couch-potato-mustang-357)",
          ],
        ],
      },
    },
    {
      id: "later",
      heading: "Black Eagle, Chapter 3, and skill unlocks",
      paragraphs: [
        "The Black Eagle warehouse in Balsero holds two uniques. Enter through the loading bay. The office door takes 789987, and the safe takes 031462. The Black Eagle Import Kalinga .50 is in that safe. The Black Eagle Import M306 TMR is in a caged room that needs the forklift, and published guides mark that rifle as Lucia only.",
        "Chapter 3 opens the rest. The Mercenary LMG 6 sits in a yellow SCOOP container in the north cargo area of Port Vice City; approach by water after Meet the Heders. The Cold War 556 leans on a crate just inside the Big Pine bunker. The Internal Affairs FF-SR appears on the helipad roof of the tallest building on Northside Ave, Washington Beach, after the related event. The Pocketblast DSG is sold at the Griffin Shooting Range for $2,840 once every Griffin course is gold. The Fincredible Laird 350 is sold only at Guns Aplenty! in Watson Bay for $2,000.",
        "Two secret uniques sit on the easter-egg list. The Cursed Knife is a night dive off Little Hardin Island after the St. Lucia Lighthouse logbook. The Island Poacher FF-50 is the hunter's rifle after you survive Hyde Island.",
      ],
      table: {
        caption: "Later unique weapons, with exact map pins",
        head: ["Weapon", "Where", "Map"],
        rows: [
          [
            "Black Eagle Import Kalinga .50",
            "Office safe, Black Eagle warehouse, Balsero",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:black-eagle-import-kalinga-50)",
          ],
          [
            "Black Eagle Import M306 TMR",
            "Caged room, same warehouse, Lucia only",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:m306-tmr-rifle-black-eagle-import)",
          ],
          [
            "Cockroach Xtreme 556",
            "One-car garage in the Sunrise Motel courtyard, Tequesta",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:cockroach-xtreme-556-assault-rifle)",
          ],
          [
            "Mercenary LMG 6",
            "Yellow SCOOP container, north Port Vice City cargo",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:mercenary-lmg-6)",
          ],
          [
            "Cold War 556",
            "Big Pine bunker, Chapter 3",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:cold-war-556)",
          ],
          [
            "Internal Affairs FF-SR",
            "Helipad roof, Northside Ave, Washington Beach",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:internal-affairs-ff-sr)",
          ],
          [
            "Pocketblast DSG",
            "Griffin Shooting Range shop, after every Griffin gold",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:pocketblast-dsg)",
          ],
          [
            "Fincredible Laird 350",
            "Guns Aplenty!, Watson Bay, $2,000",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:fincredible-laird-350)",
          ],
          [
            "Cursed Knife",
            "Sunken boat east of Little Hardin Island",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:cursed-knife)",
          ],
          [
            "Island Poacher FF-50",
            "Hyde Island hunter",
            "[Exact pin](/map?category=weapon-finds&pin=layer:weapon-finds:island-poacher-ff-50)",
          ],
        ],
      },
      image: {
        src: "/images/armory/weapons/fairview-kalinga-50.webp",
        alt: "Fairview Kalinga .50 pistol",
        caption: "The Black Eagle Import Kalinga is the unique .50 in the Balsero warehouse safe.",
        width: 1280,
        height: 720,
      },
    },
    {
      id: "route",
      heading: "A short early route",
      paragraphs: [
        "Start in Key Lento: SM-69 at the radio tower, Unpacked Comshot 12 on the north-west coast, then Gun Nut SMS-01 by The Wonder Whale. Take a boat to the Permit Keys for the Assassin Nipper and the Smuggler Gorse. After Building a Life, clear the Balsero bunker for the Conspiracist and the rocket launcher.",
        "Open the [Leonida map](/map?category=weapon-finds) with the Weapon finds layer on. Search the unique name if the pin is off. Named unique pins now show the catalog photo of the base gun.",
      ],
    },
  ],
  faqs: [
    {
      question: "How many unique weapons are in GTA 6?",
      answer:
        "Published lists sit around 120 to 130 named variants. This page covers the finds two guides agree on through Chapter 3, not every store exclusive.",
    },
    {
      question: "Can you modify unique weapons in GTA 6?",
      answer: "No. Attachments are fixed. Jason and Lucia share a unique once either of them picks it up.",
    },
    {
      question: "Where is the GTA 6 sniper rifle early?",
      answer:
        "The Shrewsbury SM-69 is on the balcony of the radio tower by Nifty Threads in Key Lento. The Cruel Huntsman's SM-69 is a separate unique at a Pelican Valley hunting cabin.",
    },
    {
      question: "Where is the Black Eagle Import Kalinga?",
      answer:
        "In the office safe of the Black Eagle warehouse in Balsero. The office door code is 789987 and the safe code is 031462.",
    },
    {
      question: "Do unique weapons count for 100%?",
      answer: "No. 100% asks for 50 standard weapons, not the unique variants.",
    },
  ],
  related: [
    { href: "/guides/combat-and-weapons", title: "Combat and weapons", kind: "weapon" },
    { href: "/guides/best-early-guns", title: "Best early guns", kind: "weapon" },
    { href: "/guides/best-gta-6-loadout-early-game", title: "Best early loadout", kind: "weapon" },
    { href: "/guides/easter-eggs", title: "Easter eggs and secrets", kind: "guide" },
    { href: "/guides/scoop-containers", title: "SCOOP containers", kind: "weapon" },
    { href: "/weapons/tier-list", title: "Weapon tier list", kind: "weapon" },
    { href: "/weapons/shrewsbury-sm-69", title: "Shrewsbury SM-69", kind: "weapon" },
    { href: "/weapons/fairview-kalinga-50", title: "Fairview Kalinga .50", kind: "weapon" },
    { href: "/map?category=weapon-finds", title: "Weapon finds on the map", kind: "weapon" },
    { href: "/weapons", title: "All weapons", kind: "weapon" },
  ],
  replaces: ["hellspawn-shotgun", "black-eagle-kalinga"],
  sources: [
    { label: "TheGamer, Shrewsbury SM-69", href: "https://www.thegamer.com/grand-theft-auto-6-gta6-shrewsbury-sm-69-sniper-rifle-location-guide/" },
    { label: "Screen Rant, sniper rifle early", href: "https://screenrant.com/gta-6-sniper-rifle-location-get-early/" },
    { label: "GTABase, unique weapon map", href: "https://www.gtabase.com/gta-6/map/?feature=unique-weapon" },
    { label: "The Games Wiki, unique weapons", href: "https://thegameswiki.com/gta6/wiki/unique-weapons" },
    { label: "Neon Coast, unique weapons", href: "https://neoncoast.org/unique-weapons" },
    ...uniqueWeaponsSources,
    { label: "Dexerto, Black Eagle Import Kalinga", href: "https://www.dexerto.com/wikis/gta-6/weapons/pistols/black-eagle-import-kalinga/" },
    { label: "games.gg, Assassin pistol and Smuggler shotgun", href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-assassin-pistol-smuggler-shotgun-locations/" },
  ],
};
