import type { LongGuide } from "./types";
import { polygonPortGellhorn, portGellhornStandouts } from "../standout-cars";

/**
 * Port Gellhorn standouts. The 31 places are Polygon's Nov 30, 2026 survey.
 * The orchard loft (ManlyGaze, the Pounders card, the keypad side) is where
 * Shacknews and Game8 agree with that survey. Completion numbers are PowerPyx.
 * We have not driven this loop in our own footage.
 */
export const portGellhornCarsGuide: LongGuide = {
  slug: "port-gellhorn-cars",
  path: "/guides/port-gellhorn-cars",
  title: "Port Gellhorn Standout Cars in GTA 6",
  heading: "31 standout cars around Port Gellhorn",
  description:
    "Where to scan all 31 Port Gellhorn standout vehicles, the 360782 orchard code, the three Scoop crates, and the cars that only show up at night. Unofficial.",
  keywords: [
    "GTA 6 Port Gellhorn cars",
    "GTA 6 Applesauce Bobcat code",
    "GTA 6 standout vehicles Port Gellhorn",
    "GTA 6 Red Apple Orchard garage code",
    "GTA 6 Moses Sultan",
    "GTA 6 Draper Island standout cars",
  ],
  updated: "2026-12-17",
  image: "/images/footage/mod-shops/whisler-motorsport.webp",
  imageAlt: "A blue Pegassi SUV in the bay at Whisler Motorsport in Port Gellhorn",
  kind: "vehicle",
  intro: [
    "A November 30, 2026 survey lists 31 standout vehicles around Port Gellhorn. It also covers Draper Island, Wild Hog Point, Gellhorn Raceway, and a sliver of Frogswater.",
    "You log one by scanning it with WAiNK. The same survey includes a mobility scooter, several one-off bikes, and race cars at the track. An empty driveway is a reason to come back: that write-up checked the spots and still found some of them are not always spawned.",
  ],
  facts: [
    { label: "In the survey", value: "31" },
    { label: "How you log one", value: "Scan it with WAiNK" },
    { label: "Orchard garage", value: "360782" },
    { label: "Needs the cut-off tool", value: "3 Scoop crates, Chapter 3" },
    { label: "Not sitting there", value: "2 night spawns, plus Moses' Sultan" },
    { label: "Counts for 100%?", value: "No. 200 of 277 base models" },
  ],
  sections: [
    {
      id: "scan",
      heading: "Scan it, then decide if you want it",
      paragraphs: [
        "Polygon's instruction for all 31 is the same: open WAiNK and scan the vehicle. You do not have to steal it for the scan to count. PowerPyx also says driving a vehicle once adds it to the Progress database, so a scan is the method every one of these write-ups accepts.",
        "Hold D-pad Up for the WAiNK camera, look at the vehicle, and scan with R1 or RB. That button path is the one on our [controls page](/guides/controls-and-settings) and in PowerPyx's scan notes. PowerPyx tracks the scans under Progress, then Vehicles.",
        "PowerPyx's 100% guide says the checklist asks for any 200 of 277 base models, and that the standout vehicles do not fill that line. None of them are required for a trophy either, on PowerPyx's vehicle list. The same site's 100% page prints 280 standouts, and its vehicle list prints 281. Use the scan either way. The rows that actually count are on the [100% checklist](/guides/100-percent-completion).",
      ],
      steps: [
        "Open the stop list below and work one neighborhood at a time.",
        "Park, get out, and scan the vehicle with WAiNK.",
        "If the spot is empty, leave the area and come back later, or at night if the row says so.",
        "Take the car only if you want it. Check the tracker with the same scan before you drive it anywhere you care about.",
      ],
    },
    {
      id: "tools",
      heading: "Three crates wait on a Chapter 3 tool",
      paragraphs: [
        "Most of this list is sitting in the open once you can drive around Port Gellhorn. Three of them sit in Scoop crates, and Polygon says each one needs the cut-off tool from Meet the Heders in Chapter 3. Save those three for a later lap.",
        "The Love Buggy Outlaw is the other lock. It is in a garage on Gellhorn Ave, next to the Beer Nuts Yosemite. Break the door, or use the snap gun from Boobie Time and the jewelry jobs in Chapter 3. The door is the early option.",
      ],
      steps: [
        "Obsidian Sovereign: northeast of the Top Fun Drones race on Draper Island. The crate is on a stack of containers. Drive a truck underneath and jump up, then cut the crate open.",
        "Cuban Hermes: southwest side of Draper Island. The crate is at the bottom of a pile. Move the container with the orange utility vehicle parked there, then use the cut-off tool.",
        "Chrome Street Blazer: a Scoop crate on the construction site directly north of Mitchell Auto Center and the Starlet Motel. Polygon spells the garage Mitchel.",
      ],
      bullets: [
        "The [Starlet Motel](/map?pin=confirmed:starlet-motel) pin is the landmark for the Blazer site.",
        "Trackers, Moses, and Pay 'n' Spray registration are on the [best cars to steal](/guides/best-cars-to-steal) page. Scan before you commit.",
      ],
    },
    {
      id: "orchard",
      heading: "Red Apple Orchard: code 360782",
      paragraphs: [
        "Two standouts share the orchard on the west side of Manifest Canyon. The Red Apple Orchard Rancher is parked by the road at the northern entrance, so scan it on the way in. The Applesauce Bobcat is a Declasse pickup in a locked garage next to the house.",
        "Polygon, Shacknews, and Game8 all give the door code as 360782, from a magazine in the barn: issue 36, July 1982. Shacknews and Game8 name the magazine ManlyGaze. Our other pages call the farm Father Scrumpy's. Game8 writes Farmer Scrumpy's.",
        "The same loft holds a collectible card. Shacknews and Game8 both name it as the Los Santos Pounders card Randolph Topolski (Silver). This page does not print a sale price for it.",
      ],
      steps: [
        "Drive to Red Apple Orchard, west of Manifest Canyon, and scan the Rancher at the northern entrance.",
        "Find the smaller garage by the house. Shacknews puts the keypad on the right of the roller door, and the barn loft just to the northeast.",
        "Climb the tractor onto the roof and into the loft. Read the magazine cover: issue 36, July 1982.",
        "Type 360782. The Applesauce Bobcat is inside.",
        "The same digits are on the [hidden cars](/guides/hidden-cars) page and the [safe codes](/guides/safe-codes) page.",
      ],
      unconfirmed:
        "We have not opened this garage ourselves. Game8 says the Bobcat has a tracker and that Moses will not register it. Shacknews says you can register it, or sell it at a Pay 'n' Spray. No price is printed here until those two agree.",
    },
    {
      id: "route",
      heading: "Drive them in one loop",
      paragraphs: [
        "The table at the bottom is the full survey, in Polygon's order. This one is the driving order: each row is a stop where the cars sit close enough to scan in one visit. Night rows and the Moses reward are last, because they will not be there on a first daylight pass.",
        "Sarena's Bargain Store in central Port Gellhorn is the densest easy stop. The Fruit Outlet Walton is by the fruit stand next door, the Partytime Caddy is outside the store, and the Candyman Scorcher leans on a bollard in front. GTABase and Game8 both describe the Caddy as a golf cart towing colorful balloons, which is how you pick it out of the lot. Polygon's intro also mentions a mobility scooter somewhere in the 31. Neither of those two pages names which vehicle that is, so it stays unnamed here.",
      ],
      image: {
        src: "/images/footage/places/sarenas-bargain-store.webp",
        alt: "Inside Sarena's Bargain Store, at a chip rack under a red sale sign",
        caption:
          "Inside Sarena's Bargain Store during our playthrough. The Walton, the Partytime Caddy, and the Candyman Scorcher are outside this shop, not on the shelves.",
        width: 1600,
        height: 900,
      },
      table: {
        caption: "One pass per row. The full place notes are in the table under All 31.",
        head: ["Stop", "Scan these", "Watch for"],
        rows: [
          ["Draper Island", "Obsidian Sovereign, Cuban Hermes", "Cut-off tool. A truck for the stack, the orange utility vehicle for the Hermes crate"],
          ["Red Apple Orchard", "Red Apple Orchard Rancher, Applesauce Bobcat", "Code 360782. Open world"],
          ["North Gellhorn and Frogswater", "Cheshire Rebel, Trippin' Picador, Chrome Street Blazer", "Blazer needs the cut-off tool. The Picador barn is trespassing, and the workers call the police"],
          ["Gellhorn Ave and Brooks Boatworks", "Beer Nuts Yosemite, Love Buggy Outlaw, Mud Crusher Rancher, DriveShaft Marshall, Shining Sea Squalo, Smuggler Caracara", "Love Buggy door: break it, or bring the snap gun"],
          ["La Cascara Motel", "Firebug Dominator", "Western Port Gellhorn, by the beach. A Kolt robbery site"],
          ["Wild Hog Point", "Silver Bullet Mallard, Beer Buggy Bandito, Pharoah Sanchez", "Hangar at the north end of the airfield, a beach house, then a home at the south end"],
          ["Sarena's strip", "Fruit Outlet Walton, Partytime Caddy, Candyman Scorcher", "Three scans, one curb"],
          ["Central shops", "Glacier Erode, She's All That Blista, Truth & Justice Caracara", "Erode is behind the WHS shutter. Blista is around the corner from Pawn & Gun"],
          ["South Port Gellhorn", "Ghost Cruiser, Yesteryear Boomazoom", "White bike by The Copperhead sign on I-404. Boomazoom is behind Bargain World"],
          ["Raceway and the prison", "Drifter Elegy, Darkling Dominator, Status RSX", "Two garages on the circuit, then a recovery vehicle northwest of Leonida State Prison"],
          ["After dark, or after Moses", "Circles of Hell Youga, Busted Cheater Rebel, Moses' Sultan", "Not a daylight curb find. See the next section"],
        ],
      },
    },
    {
      id: "later",
      heading: "Night visits and Moses' reward",
      paragraphs: [
        "Circles of Hell Youga shows up a couple of doors north of the Kolt & Associates stash house, during the night encounter with Dave and Beelzebub. Polygon says that encounter only starts at night, and that the van stays parked there once the encounter is done. This page does not describe how that encounter ends.",
        "Busted Cheater Rebel is outside a newlywed couple's house. It is not there on the first visit. Polygon says you return at night several times. The car appears after the husband cheats and the car has been vandalized.",
        "Moses' Sultan is a reward, not a spawn. Finish his optional vehicle deliveries and he offers it. Polygon says the offer can take a while, so an empty conversation the same day is normal. Moses himself is at Watkins Auto Parts. Selling and registering through him is on the [money guide](/guides/make-money-fast).",
      ],
      image: {
        src: "/images/footage/guides/watkins-auto-parts-moses.webp",
        alt: "Moses Watkins outside Watkins Auto Parts in Port Gellhorn",
        caption: "Moses at Watkins Auto Parts. The Sultan is his reward for the optional deliveries, not a car parked on this forecourt.",
        width: 1520,
        height: 855,
      },
    },
    {
      id: "list",
      heading: "All 31",
      paragraphs: [
        "Places below are shortened from the November 30 survey. Polygon writes Koly & Associates on the Mud Crusher line and Kolt & Associates on the other Kolt rows. The rest of this site uses Kolt. Glacier Erode is in the back of WHS: Polygon calls it a discount store, and Game8 calls it a shoe store east of the [Port Gellhorn Pay 'n' Spray](/map?pin=confirmed:pay-n-spray-port-gellhorn). Go around the back and break the shutter.",
        "The She's All That Blista is in front of the She's All That beauty supply, around the corner from the [Pawn & Gun](/map?pin=confirmed:pawn-and-gun-port-gellhorn). The Cheshire Rebel's garage is east of Rodgers Ranch, which is the [shooting range](/shooting-ranges) north of town.",
      ],
      table: {
        caption: "November 30, 2026 survey. Some of these spots are not spawned on every visit.",
        head: ["Car", "Set", "Where"],
        rows: portGellhornStandouts.map((car) => [car.name, car.set, car.where]),
      },
      unconfirmed:
        "We have not driven all 31 of these in our own footage. If a curb is empty, that matches the survey's own note that some spots are not permanent.",
    },
  ],
  faqs: [
    {
      question: "What is the Applesauce Bobcat garage code?",
      answer:
        "360782. It comes from a magazine in the barn loft at Red Apple Orchard: issue 36, July 1982. Shacknews and Game8 name that magazine ManlyGaze.",
    },
    {
      question: "Do Port Gellhorn standouts count toward 100%?",
      answer:
        "No. PowerPyx says 100% asks for any 200 of 277 base models, and that standout vehicles do not count. The same site prints 280 standouts on its 100% page and 281 on its vehicle list.",
    },
    {
      question: "Which Port Gellhorn cars need the cut-off tool?",
      answer:
        "The Obsidian Sovereign and the Cuban Hermes on Draper Island, and the Chrome Street Blazer north of the Starlet Motel. The tool comes from Meet the Heders in Chapter 3.",
    },
    {
      question: "What if a standout car is not there?",
      answer:
        "Leave and come back. Polygon checked these spots and says some of them are not always spawned. The Youga, the Busted Cheater Rebel, and Moses' Sultan are the three that wait on night visits or on Moses.",
    },
    {
      question: "Where is Moses' Sultan?",
      answer:
        "Moses offers it after you finish his optional vehicle deliveries. The offer can take a while. He works at Watkins Auto Parts in Port Gellhorn.",
    },
  ],
  related: [
    { href: "/map?pin=confirmed:port-gellhorn", title: "Port Gellhorn on the map", line: "The region pin, plus the Starlet and Pawn & Gun", kind: "location" },
    { href: "/checklist", title: "100% checklist", line: "200 base-model scans, not these 31", kind: "guide" },
    { href: "/guides/100-percent-completion", title: "What 100% actually counts", kind: "guide" },
    { href: "/guides/hidden-cars", title: "Hidden cars and garage codes", line: "360782 is one of the five codes", kind: "vehicle" },
    { href: "/guides/safe-codes", title: "Safe and garage codes", kind: "guide" },
    { href: "/guides/key-lento-cars", title: "Key Lento standouts", kind: "vehicle" },
    { href: "/guides/north-vice-city-cars", title: "North Vice City standouts", kind: "vehicle" },
    { href: "/guides/best-cars-to-steal", title: "Best cars to steal", line: "Trackers, Moses, and Pay 'n' Spray", kind: "vehicle" },
    { href: "/guides/make-money-fast", title: "Make money", kind: "money" },
    { href: "/locations/port-gellhorn", title: "Port Gellhorn", kind: "location" },
  ],
  replaces: [],
  sources: [
    polygonPortGellhorn,
    {
      label: "Shacknews, Red Apple Orchard garage code (Dec 8, 2026)",
      href: "https://www.shacknews.com/article/151576/red-apple-orchard-garage-code-gta6",
    },
    {
      label: "Game8, Red Apple Orchard garage code and Applesauce Bobcat",
      href: "https://game8.co/games/GTA-6/archives/640767",
    },
    {
      label: "PowerPyx, 100% completion checklist",
      href: "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/",
    },
    {
      label: "PowerPyx, all vehicles (281 standouts on this page)",
      href: "https://www.powerpyx.com/gta-6-all-vehicles-cars/",
    },
    {
      label: "PowerPyx, how to scan vehicles",
      href: "https://www.powerpyx.com/gta-6-how-to-study-animals-scan-vehicles/",
    },
    {
      label: "Game8, Glacier Erode",
      href: "https://game8.co/games/GTA-6/archives/648842",
    },
    {
      label: "GTABase, Partytime Caddy",
      href: "https://www.gtabase.com/gta-6/vehicles/partytime-caddy",
    },
    {
      label: "Game8, Partytime Caddy",
      href: "https://game8.co/games/GTA-6/archives/648846",
    },
  ],
};
