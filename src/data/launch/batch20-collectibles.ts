/**
 * Collectible hubs for content batch 20: 1010 Murals, Kitty Litter labs and
 * the Peewees billboards.
 * Spread into collectibleGuides in collectible-guides.ts. No per-item pages.
 * Fact check: /workspace/launch-prep/factcheck-2026-12-06.md
 */
import type { CollectibleGuide } from "./collectible-guides";
import { kittyLitterSources, muralSources, peeweesSources } from "./batch20-sources";

const area = (county: string, district: string) => [
  { label: "County", value: county },
  { label: "Area", value: district },
];

export const batch20CollectibleGuides: CollectibleGuide[] = [
  {
    slug: "1010-murals",
    title: "1010 Murals",
    heading: "1010 Murals: all 5 locations and the 1010 Cheetah",
    metaTitle: "GTA 6 1010 Murals – All 5 Locations and the Cheetah Garage",
    metaDescription:
      "Where to find all five GTA 6 1010 Murals, the Snapmatic post that starts them, the spot to stand for each photo, and the Southside Storage garage (code 1010) with the 1010 Cheetah. Unofficial.",
    line: "5 rooftop and street murals. They unlock the 1010 Cheetah.",
    intro:
      "The 1010 Murals are five pieces by the artist 1010, spread over Rockridge, Downtown and Crosstown, plus one by Effluvia. Each one only comes together from a single spot, so you stand on 1010's mark and take a photo with the phone camera. Find all five and you get the '95 Grotti Cheetah known as the 1010 Cheetah, along with the Southside Storage garage it sits in.",
    quick: [
      { label: "Murals", value: "5" },
      { label: "Starts from", value: "1010's Snapmatic post" },
      { label: "When", value: "Early to mid Chapter 3, can be missed" },
      { label: "Reward", value: "1010 Cheetah and the Southside Storage garage" },
      { label: "Garage code", value: "1010" },
      { label: "Counts for 100%", value: "No, and not for the 100 WAiNK scans" },
    ],
    tips: [
      {
        label: "See the post first",
        value:
          "Scroll Snapmatic's discovery feed until you find 1010's post about a team-up with Grotti. Photos taken before you have seen it don't count, and two guides say the post drops out of the feed later in Chapter 3",
      },
      {
        label: "Find the mark",
        value:
          "Each spot has 1010's black-and-white orb painted on the ground or a board. Stand on it, open the Camera app and frame the mural. A correct photo sends itself",
      },
      {
        label: "The train mural",
        value:
          "The Crosstown piece only completes when the painted train stops at the station. A photo of the plain bridge is rejected, so bring some patience",
      },
      {
        label: "Rooftops",
        value:
          "Three murals are seen from rooftops. Use the lift from the lobby where you can. At the Piker tower, a side door needs the Snap Gun or forcing, which sets off an alarm",
      },
    ],
    groups: [
      {
        heading: "All 5 murals",
        itemPages: false,
        items: [
          {
            slug: "loophole-architecture",
            name: "Loophole Architecture",
            value: "Rockridge",
            line: "Take the lift to the roof of the Parlor Apartments block in Rockridge, which is also a gang hideout, and photograph the round building below from 1010's mark.",
            facts: area("Vice-Dale", "Rockridge"),
          },
          {
            slug: "compliance-theater",
            name: "Compliance Theater",
            value: "Downtown",
            line: "Get onto the Piker Financial roof in Downtown, west of Port Vice City, climb to the top of the radio tower and shoot the mural below from the mark on the wooden board.",
            facts: area("Vice-Dale", "Downtown"),
            pin: "confirmed:downtown-vice-city",
          },
          {
            slug: "extraction-service",
            name: "Extraction Service",
            value: "Downtown",
            line: "Go through the lobby of New Quay Plaza on Catalan Boulevard, take the lift to the roof and walk to the corner opposite the helipad.",
            facts: area("Vice-Dale", "Downtown"),
            pin: "confirmed:downtown-vice-city",
          },
          {
            slug: "privatized-pains-socialized-gains",
            name: "Privatized Pains Socialized Gains",
            value: "By Effluvia",
            line: "Stand on the sidewalk mark near Effluvia, the bar and restaurant on Barlow Street, and look up at the colorful parking garage across the road.",
            facts: [{ label: "Area", value: "Sources differ: Ocean Beach or north-west Downtown" }],
          },
          {
            slug: "you-signed-the-terms-and-conditions",
            name: "You Signed the Terms & Conditions",
            value: "Crosstown",
            line: "Wait on the sidewalk mark by the Crosstown station on NE 2nd Avenue until the painted train stops, then take the photo.",
            facts: area("Vice-Dale", "Crosstown"),
            pin: "confirmed:crosstown",
          },
        ],
      },
      {
        heading: "The reward",
        itemPages: false,
        items: [
          {
            slug: "southside-storage-1010-cheetah",
            name: "1010 Cheetah and Southside Storage",
            value: "Code 1010",
            line: "After the fifth photo, 1010 texts a picture of a garage at the south tip of Salton, just north of the Slator Towing Inc robbery spot. Enter 1010 on the keypad to open it and keep the garage.",
            facts: [
              { label: "Car", value: "'95 Grotti Cheetah (1010 Cheetah)" },
              { label: "Garage", value: "Southside Storage" },
            ],
            pin: "confirmed:salton",
          },
        ],
      },
    ],
    itemsLabel: "More 1010 Murals",
    mapLinks: [
      { pin: "confirmed:downtown-vice-city", label: "Downtown" },
      { pin: "confirmed:crosstown", label: "Crosstown" },
      { pin: "confirmed:salton", label: "Salton (Southside Storage)" },
    ],
    related: [
      { href: "/guides/hidden-cars", label: "Hidden cars" },
      { href: "/guides/easter-eggs", label: "Easter eggs and secrets" },
      { href: "/guides/safe-codes", label: "Safe and garage codes" },
      { href: "/guides/properties-and-garages", label: "Properties and garages" },
      { href: "/collectibles/waink-locations", label: "WAiNK locations" },
      { href: "/collectibles/peewees-billboards", label: "Peewees billboards" },
      { href: "/guides/phone-and-apps", label: "Phone and apps" },
    ],
    faqs: [
      {
        question: "How many 1010 Murals are in GTA 6?",
        answer:
          "Five: Loophole Architecture in Rockridge, Compliance Theater and Extraction Service in Downtown, Privatized Pains Socialized Gains by Effluvia, and You Signed the Terms & Conditions in Crosstown. They don't count toward 100% or the 100 WAiNK scans.",
        sources: muralSources,
      },
      {
        question: "How do you start the 1010 Murals?",
        answer:
          "Find 1010's post about a team-up with Grotti in Snapmatic's discovery feed. It shows from early to mid Chapter 3, and photos taken before you have seen it don't count. Two guides say the post disappears later in Chapter 3, so the hunt can be missed.",
        sources: muralSources,
      },
      {
        question: "Where is the 1010 Cheetah garage?",
        answer:
          "Southside Storage, at the south tip of Salton just north of the Slator Towing Inc robbery spot. The keypad code is 1010. Inside is the '95 Grotti Cheetah, and the garage becomes yours.",
        sources: muralSources,
      },
      {
        question: "Why won't the Crosstown 1010 Mural photo count?",
        answer:
          "You Signed the Terms & Conditions only completes when the painted train is stopped at the station. A photo of the plain bridge gets a reply asking you to look again. Wait on the mark until that train pulls in.",
        sources: muralSources,
      },
      {
        question: "Do you have to pay to register the 1010 Cheetah?",
        answer:
          "Sources differ. One guide says you pay the registration fee if you want to keep it. Another says it registers to you at no cost once you drive it out of the garage. Check the price on the WAiNK scan before you pay.",
        sources: muralSources,
      },
    ],
    sources: muralSources,
  },
  {
    slug: "kitty-litter-labs",
    title: "Kitty Litter labs",
    heading: "Kitty Litter lab locations",
    metaTitle: "GTA 6 Kitty Litter Lab Locations – Tyrone's Labs",
    metaDescription:
      "Where to find GTA 6's Kitty Litter labs for Tyrone: the five spots two guides agree on in Balsero, Salton, Crosstown and Little Cuba, the rest still being confirmed, and how to blow each lab up. Unofficial.",
    line: "Tyrone's drug labs. 5 spots confirmed so far.",
    intro:
      "Kitty Litter labs are the synthetic drug kitchens Tyrone wants gone in his Take Out Kitty Litter job, which opens after the Chapter 3 mission Here, Kitty Kitty. Most are in Vice City's northern neighborhoods, hidden in garages, trailers and second-floor apartments. This page lists the five labs two guides agree on, then the rest as leads that only one guide has mapped so far.",
    quick: [
      { label: "Labs", value: "14 in one guide's count" },
      { label: "Confirmed here", value: "5" },
      { label: "Job", value: "Take Out Kitty Litter (Tyrone)" },
      { label: "Opens", value: "After Here, Kitty Kitty, Chapter 3" },
      { label: "Track it", value: "Map > Robberies > Take Out Kitty Litter" },
      { label: "Pay", value: "$2,000 to $2,500 a lab in one guide" },
    ],
    tips: [
      {
        label: "Spot a lab",
        value: "Look for purple smoke from a roof or window, chemical drums by a door and pipes poking out of a window. Cat graffiti nearby is another sign",
      },
      {
        label: "Blow it up",
        value: "Shoot the propane tank or gas can inside, or use explosives or a fire. You can also carry the tank over to the equipment first",
      },
      {
        label: "Watch the cook",
        value: "Cooks often set the room alight when you burst in. Open the door, step back, then go in once you know it isn't burning",
      },
      {
        label: "Getting leads",
        value: "Tyrone texts new lab areas over time. One guide adds that Dook passes on more, and that you can raid a lab before anyone has told you about it",
      },
    ],
    groups: [
      {
        heading: "Confirmed by two guides (5)",
        itemPages: false,
        items: [
          {
            slug: "balsero-garage",
            name: "Balsero garage lab",
            value: "Balsero",
            line: "A garage unit on the north side of the area by NW 12th Ave, with purple drums outside and a chimney on the roof. Expect a few armed men on arrival.",
            facts: area("Vice-Dale", "Balsero"),
            pin: "confirmed:balsero",
          },
          {
            slug: "balsero-trailer",
            name: "Balsero trailer lab",
            value: "Balsero",
            line: "A white trailer on NW 22nd Pl, near the south end of the trailers. Pick the lock with the Snap Gun or force the door.",
            facts: area("Vice-Dale", "Balsero"),
            pin: "layer:kitty:balsero-trailer",
          },
          {
            slug: "salton-apartment",
            name: "Salton apartment lab",
            value: "Salton",
            line: "In the apartment block on SW 7th Ave. Climb in through the open window above the dumpster, and deal with the two cooks before they torch the place.",
            facts: area("Vice-Dale", "Salton"),
            pin: "layer:kitty:salton-condo",
          },
          {
            slug: "crosstown-apartment",
            name: "Crosstown apartment lab",
            value: "Crosstown",
            line: "A second-floor apartment with chemical containers by its door. The cook inside can start a fire the moment you break in, so hang back.",
            facts: area("Vice-Dale", "Crosstown"),
            pin: "confirmed:crosstown",
          },
          {
            slug: "little-cuba-long-building",
            name: "Little Cuba lab",
            value: "Little Cuba",
            line: "The long building between NW 3rd Ave and I-97. Look for the door with a pipe out of the window, then break in.",
            facts: area("Vice-Dale", "Little Cuba"),
            pin: "layer:kitty:little-cuba-condo",
          },
        ],
      },
      {
        heading: "Leads one guide lists (unconfirmed)",
        itemPages: false,
        items: [
          {
            slug: "rockridge-labs",
            name: "Rockridge",
            value: "Sources differ",
            line: "One guide has a single garage lab entered from an alley. Another maps two apartment labs, one on Santiago Ave west of Bump & Grind Coffee and one on NW 9th St.",
            facts: area("Vice-Dale", "Rockridge"),
          },
          {
            slug: "balsero-keypad-garage",
            name: "Balsero keypad garage",
            value: "Balsero",
            line: "A garage in the middle of the area with a keypad. The code, 1999, is on a nearby billboard.",
            facts: area("Vice-Dale", "Balsero"),
            pin: "confirmed:balsero",
          },
          {
            slug: "crosstown-garages",
            name: "Crosstown garages",
            value: "Crosstown",
            line: "Two more garage labs: one behind the building with Cross My Heart Tattoos, one on the east side of the central block.",
            facts: area("Vice-Dale", "Crosstown"),
            pin: "confirmed:crosstown",
          },
          {
            slug: "decor-district-garage",
            name: "Decor District garage",
            value: "Decor District",
            line: "A garage in the north-west building of the area, beside the highway.",
            facts: area("Vice-Dale", "Decor District"),
            pin: "confirmed:decor-district",
          },
          {
            slug: "tequesta-motel",
            name: "Tequesta motel",
            value: "Tequesta",
            line: "An upper-floor room in the eastern C-shaped motel building. Watch the cook, who may throw a beaker.",
            facts: [{ label: "Area", value: "Tequesta" }],
            pin: "confirmed:tequesta",
          },
          {
            slug: "vice-dale-trailer",
            name: "Vice-Dale trailer",
            value: "Vice-Dale",
            line: "A locked trailer in the middle of the area. Climb in through the window on the east side.",
            facts: [{ label: "County", value: "Vice-Dale" }],
          },
        ],
      },
    ],
    itemsLabel: "More Kitty Litter labs",
    mapLinks: [
      { pin: "layer:kitty:balsero-trailer", label: "Balsero trailer" },
      { pin: "layer:kitty:salton-condo", label: "Salton apartment" },
      { pin: "layer:kitty:little-cuba-condo", label: "Little Cuba" },
      { pin: "confirmed:balsero", label: "Balsero" },
      { pin: "confirmed:salton", label: "Salton" },
      { pin: "confirmed:crosstown", label: "Crosstown" },
      { pin: "confirmed:decor-district", label: "Decor District" },
      { pin: "confirmed:tequesta", label: "Tequesta" },
    ],
    related: [
      { href: "/guides/heists-and-robberies", label: "Heists and robberies" },
      { href: "/guides/story-walkthrough", label: "Story walkthrough" },
      { href: "/guides/make-money-fast", label: "Make money fast" },
      { href: "/guides/safe-codes", label: "Safe and keypad codes" },
      { href: "/collectibles/1010-murals", label: "1010 Murals" },
      { href: "/guides/side-activities", label: "Side activities" },
    ],
    faqs: [
      {
        question: "Where are the Kitty Litter labs in GTA 6?",
        answer:
          "Two guides agree on five so far: a garage and a trailer in Balsero, an apartment in Salton, a second-floor apartment in Crosstown and a long building in Little Cuba. One guide also maps labs in Rockridge, the Decor District, Tequesta and more of Crosstown and Balsero.",
        sources: kittyLitterSources,
      },
      {
        question: "How many Kitty Litter labs are there?",
        answer:
          "One guide counts 14. Another has mapped eight so far. This page confirms the five both agree on and lists the rest as leads.",
        sources: kittyLitterSources,
      },
      {
        question: "How do you destroy a Kitty Litter lab?",
        answer:
          "Shoot the propane tank or gas can inside, or use explosives or a fire. Cooks often set the room alight themselves, so open the door and step back before you go in.",
        sources: kittyLitterSources,
      },
      {
        question: "When can you start destroying Kitty Litter labs?",
        answer:
          "After the Chapter 3 mission Here, Kitty Kitty, when Tyrone's Take Out Kitty Litter job opens. Track it from the map under Robberies, then Take Out Kitty Litter.",
        sources: kittyLitterSources,
      },
      {
        question: "What is the Balsero Kitty Litter lab code?",
        answer: "One guide gives 1999 for the keypad garage in the middle of the Balsero area, with the number shown on a nearby billboard. A second guide hasn't confirmed it yet.",
        sources: kittyLitterSources,
      },
    ],
    sources: kittyLitterSources,
  },
  {
    slug: "peewees-billboards",
    title: "Peewees billboards",
    heading: "Peewees billboards and the Grand Prize puzzle",
    metaTitle: "GTA 6 Peewees Billboards – All 4 Locations and Puzzle Answer",
    metaDescription:
      "Where to find all four GTA 6 Peewees billboards for Mr Enigma's Chicken Challenge, which side to scan, the Grand Prize puzzle answer and where to collect the cap and T-shirt. Unofficial.",
    line: "4 billboards, one per county, and a puzzle prize.",
    intro:
      "The Peewees billboards are Mr Enigma's Chicken Challenge, started from a sponsored Peewees post on Snapmatic. There is one billboard in each of four counties, and you scan each with WAiNK. Scan all four, solve the puzzle hidden in the clue photos, and a Peewees restaurant hands over a prize outfit.",
    quick: [
      { label: "Billboards", value: "4" },
      { label: "Scan with", value: "WAiNK" },
      { label: "Track it", value: "Progress > Collections > WAiNK Locations > Peewees Billboards" },
      { label: "Puzzle answer", value: "Belville" },
      { label: "Prize", value: "Peewees cap and T-shirt" },
    ],
    tips: [
      {
        label: "Which side",
        value: "Scan the face the guides name: west for the Mariana and Balsero boards, north for Waning Sands and Mount Kalaga",
      },
      {
        label: "Read the texts",
        value: "Each scan brings a text from Mr Enigma with a photo. You need those photos for the puzzle",
      },
      {
        label: "The puzzle",
        value: "Two black chickens hide letters on each billboard photo. Put the hidden letters together and they spell Belville",
      },
      {
        label: "Both characters",
        value: "One guide says the prize outfit unlocks for Jason and Lucia, whoever collects it",
      },
    ],
    groups: [
      {
        heading: "All 4 billboards",
        itemPages: false,
        items: [
          {
            slug: "mariana-billboard",
            name: "Mariana County billboard",
            value: "Grassrivers",
            line: "Between the highway lanes on the border of Grassrivers and North Mariana County, by Richardson Hunting Supplies. Scan the west face.",
            facts: area("Mariana", "Grassrivers"),
            pin: "confirmed:grassrivers",
          },
          {
            slug: "vice-dale-billboard",
            name: "Vice-Dale County billboard",
            value: "Balsero",
            line: "By the highway ramp near Ron Stop'n'Snack in Balsero, north-west of Randy's Leonida Auto World. Scan the west face.",
            facts: area("Vice-Dale", "Balsero"),
            pin: "confirmed:balsero",
          },
          {
            slug: "leonard-billboard",
            name: "Leonard County billboard",
            value: "Waning Sands",
            line: "Beside the highway on the east side of Lake Leonida, at the north-west edge of Waning Sands. Scan the north face.",
            facts: area("Leonard", "Waning Sands"),
            pin: "confirmed:waning-sands",
          },
          {
            slug: "lummox-billboard",
            name: "Lummox County billboard",
            value: "Mount Kalaga",
            line: "Next to the highway on the west side of Mount Kalaga National Park, south-east of Grayson. Scan the north face.",
            facts: area("Lummox", "Mount Kalaga National Park"),
            pin: "confirmed:mount-kalaga-national-park",
          },
        ],
      },
      {
        heading: "The Grand Prize",
        itemPages: false,
        items: [
          {
            slug: "peewees-belville-prize",
            name: "Peewees – Belville",
            value: "Collect Prize",
            line: "Once the puzzle is solved, go into the Peewees in Belville and talk to the manager, then pick Collect Prize for the Peewees cap and T-shirt.",
            facts: area("Leonard", "Belville"),
            pin: "confirmed:belville",
          },
        ],
      },
    ],
    itemsLabel: "More Peewees billboards",
    mapLinks: [
      { pin: "confirmed:grassrivers", label: "Grassrivers" },
      { pin: "confirmed:balsero", label: "Balsero" },
      { pin: "confirmed:waning-sands", label: "Waning Sands" },
      { pin: "confirmed:mount-kalaga-national-park", label: "Mount Kalaga National Park" },
      { pin: "confirmed:belville", label: "Belville (prize)" },
    ],
    related: [
      { href: "/collectibles/waink-locations", label: "WAiNK locations" },
      { href: "/collectibles/1010-murals", label: "1010 Murals" },
      { href: "/where-to-find/fast-food", label: "Fast food stores" },
      { href: "/guides/clothing-hair-tattoos", label: "Clothes, hair and tattoos" },
      { href: "/guides/easter-eggs", label: "Easter eggs and secrets" },
      { href: "/guides/phone-and-apps", label: "Phone and apps" },
    ],
    faqs: [
      {
        question: "Where are the Peewees billboards in GTA 6?",
        answer:
          "One per county: between the highway lanes by Richardson Hunting Supplies on the Grassrivers border, by the highway ramp near Ron Stop'n'Snack in Balsero, beside the highway on the east side of Lake Leonida in Waning Sands, and by the highway in Mount Kalaga National Park south-east of Grayson.",
        sources: peeweesSources,
      },
      {
        question: "What is the answer to the Peewees Grand Prize puzzle?",
        answer:
          "Belville. Two black chickens cover letters on each billboard photo Mr Enigma texts you, and the hidden letters spell the town. Go to the Peewees in Belville to collect the prize.",
        sources: peeweesSources,
      },
      {
        question: "What do you get for the Peewees billboards?",
        answer:
          "A Peewees cap and T-shirt. Talk to the manager inside Peewees in Belville and pick Collect Prize. One guide says the outfit unlocks for both Jason and Lucia.",
        sources: peeweesSources,
      },
      {
        question: "How do you start the Peewees Chicken Challenge?",
        answer:
          "Scroll Snapmatic until you see Mr Enigma's sponsored Peewees post, then scan the billboards with WAiNK. Progress shows under Collections, then WAiNK Locations, then Peewees Billboards.",
        sources: peeweesSources,
      },
    ],
    sources: peeweesSources,
  },
];
