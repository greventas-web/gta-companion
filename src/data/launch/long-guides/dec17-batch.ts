import type { LongGuide } from "./types";

const mapLink = { href: "/map", title: "Leonida map", line: "Turn on the layer that matches this page", kind: "location" as const };
const checkLink = { href: "/checklist", title: "100% checklist", line: "The rows that actually count", kind: "guide" as const };

export const photoStudioGuide: LongGuide = {
  slug: "photo-studio",
  path: "/guides/photo-studio",
  title: "GTA 6 Photo Studio: Camera, Phone Shots, and What They Are Not",
  heading: "Photo Studio and the phone camera",
  description:
    "How GTA 6 Photo Studio works, what the Camera and Overlays pages change, and how that differs from the phone camera, WAiNK scans, and Snapmatic. Unofficial.",
  keywords: ["GTA 6 photo mode", "GTA 6 Photo Studio", "GTA 6 camera app"],
  updated: "2026-12-23",
  image: "/images/official/media/artwork-jason-and-lucia-02-jason-and-lucia-02-landscape.webp",
  imageAlt: "Jason and Lucia on a Vice City dock. Image: Rockstar Games",
  kind: "guide",
  intro: [
    "Photo Studio is the pause-menu camera. It is not the WAiNK scanner, and it is not Snapmatic. A pretty shot does not tick a landmark, a magazine, or a car on the [checklist](/checklist).",
    "The short version already sits inside the [controls guide](/guides/controls-and-settings). This page is only the camera: where it lives, what we have seen on its pages, and what we have not confirmed.",
  ],
  facts: [
    { label: "Open it", value: "Pause, between Help and Settings" },
    { label: "Quick shot", value: "Camera app on the phone" },
    { label: "Saves", value: "Phone Gallery" },
    { label: "Does not count", value: "WAiNK locations or 100%" },
  ],
  sections: [
    {
      id: "open",
      heading: "Open Photo Studio",
      paragraphs: [
        "Pause the game. Photo Studio sits between Help and Settings. You can move the camera around your character. For a quick shot without the pause menu, open the Camera app on the phone. Those pictures land in the Gallery.",
      ],
      steps: [
        "Pause.",
        "Open Photo Studio.",
        "Move the camera, then Save Photo.",
        "Or skip the pause menu and use the phone Camera app.",
      ],
    },
    {
      id: "pages",
      heading: "Camera page and Overlays page",
      paragraphs: ["These are the controls listed on the Photo Studio screens we have checked."],
      table: {
        caption: "Photo Studio pages",
        head: ["Page", "What is on it"],
        rows: [
          ["Camera", "Speed, Grid, Roll, Aspect Ratio, Field of View, Depth of Field, Aperture, Focus Distance, Focus Guide"],
          ["Overlays", "Gameplay Effects, Filter, Vignette, Color Isolation"],
          ["With the controls", "Hide UI, Reset Camera, Restore Default, Save Photo"],
        ],
      },
      unconfirmed: "A full list of every filter name is not on this page. We have not printed one we have not read off the screen.",
    },
    {
      id: "not-waink",
      heading: "What a photo does not tick",
      paragraphs: [
        "Hold D-pad Up for the WAiNK camera. That scan is the landmark, sculpture, curiosity, and No Flusher list on the [scanning guide](/guides/scanning-leonida). Style magazines use the same prompt and unlock looks, which is a different counter. Snapmatic is the social feed. Jason and Lucia can browse it. They do not post, because they are on the run.",
        "The [map](/map) can show WAiNK pins. Photo Studio pictures are not those pins.",
      ],
    },
  ],
  faqs: [
    { question: "How do you open photo mode in GTA 6?", answer: "Pause and open Photo Studio, between Help and Settings. The phone Camera app is the quick shot." },
    { question: "Do Photo Studio pictures count for 100%?", answer: "No. WAiNK location scans are the checklist camera. Photo Studio is a picture of your character." },
    { question: "Where are the photos saved?", answer: "In the phone Gallery." },
  ],
  related: [mapLink, checkLink, { href: "/guides/controls-and-settings#photos", title: "Controls", line: "The short camera note", kind: "guide" }, { href: "/guides/scanning-leonida", title: "WAiNK scans", kind: "collectible" }],
  replaces: [],
  sources: [{ label: "Our controls guide, Photo Studio pages read in play" }, { label: "Our phone guide, Snapmatic and the Camera app" }],
};

export const fuelAndGasGuide: LongGuide = {
  slug: "fuel-and-gas",
  path: "/guides/fuel-and-gas",
  title: "GTA 6 Gas and Fuel: The Gauge, the Pump, and Running Dry",
  heading: "Gas stations and the fuel gauge",
  description:
    "How fuel works in GTA 6: the gauge on D-pad Down, what a pump offers, and how many gas stations the location list counts. Unofficial.",
  keywords: ["GTA 6 gas", "GTA 6 fuel", "GTA 6 run out of gas"],
  updated: "2026-12-17",
  image: "/images/official/media/screenshots-places-vice-city-vice-city-09.webp",
  imageAlt: "A Vice City street. Image: Rockstar Games",
  kind: "vehicle",
  intro: [
    "Cars use gas. The [mod shops guide](/guides/mod-shops-and-customization) has the pump menu we watched. This page is the habit: check the gauge, stop at a pump, and do not treat a gas station as a Pay 'n' Spray.",
    "The location list counts 57 gas stations, 26 of them in Vice-Dale County. That count is the list, not a claim we have driven to all 57. The [map](/map) convenience layer includes fuel stops we have placed.",
  ],
  facts: [
    { label: "Gauge", value: "D-pad Down" },
    { label: "At the pump", value: "Refuel and Repair" },
    { label: "Stations on the list", value: "57" },
    { label: "Checklist", value: "Fuel is not a 100% row" },
  ],
  sections: [
    {
      id: "gauge",
      heading: "Read the gauge",
      paragraphs: [
        "Press D-pad Down. A pump icon shows green, yellow, or red. Yellow is low. Red is empty. The gauge has to be turned on in the UI settings or you will not see it.",
      ],
      steps: ["Press D-pad Down.", "Read the pump icon.", "If it is yellow or red, open the map and head for a station.", "Stop beside the pump and press X or A."],
    },
    {
      id: "pump",
      heading: "What the pump menu did in our game",
      paragraphs: [
        "The Services menu offers Refuel and Repair. On our tape Refuel was $47, and Jason holds the nozzle while the tank fills. Fuel lasts a long time. The repair option is the useful half when the car is dented. Repairing also cleans the paint, which is why a car wash is optional. That is on the car wash guide.",
      ],
      table: {
        caption: "Pump menu we checked",
        head: ["Choice", "What it did"],
        rows: [
          ["Refuel", "$47 on our tape. Fills the tank."],
          ["Repair", "Patches light damage and cleans the car."],
        ],
      },
      unconfirmed: "We have not printed a price for every county. $47 is the pump we stood at, not a statewide rate.",
    },
    {
      id: "dry",
      heading: "Running dry",
      paragraphs: [
        "A car that runs out of gas stops. When you are low, nearby stations get marked. Do not expect the [checklist](/checklist) to ask for a fuel stop. It does not.",
      ],
    },
  ],
  faqs: [
    { question: "How do you check fuel in GTA 6?", answer: "Press D-pad Down. Green is fine, yellow is low, red is empty." },
    { question: "How many gas stations are there?", answer: "The location list counts 57, with 26 in Vice-Dale County." },
    { question: "Does refueling count for 100%?", answer: "No." },
  ],
  related: [mapLink, checkLink, { href: "/where-to-find/gas-stations", title: "Gas station list", kind: "store" }, { href: "/guides/mod-shops-and-customization#fuel", title: "Mod shops", line: "The pump we filmed", kind: "vehicle" }],
  replaces: [],
  sources: [{ label: "Our mod shops guide, pump menu on our tape" }, { label: "Where to find: gas stations, county counts" }],
};

export const nightlifeGuide: LongGuide = {
  slug: "nightlife-and-clubs",
  path: "/guides/nightlife-and-clubs",
  title: "GTA 6 Clubs and Bars: The Five Named Clubs",
  heading: "Clubs, bars, and nightlife",
  description:
    "The GTA 6 clubs we can name: three strip clubs, The Vault, and The Rusty Anchor, plus what a poster inside a club can unlock. Unofficial.",
  keywords: ["GTA 6 strip club", "GTA 6 nightclub", "GTA 6 bars"],
  updated: "2026-12-17",
  image: "/images/footage/businesses/the-rusty-anchor.webp",
  imageAlt: "The Rusty Anchor bar interior, from our gameplay",
  kind: "activity",
  intro: [
    "Nightlife in the trailers is dancing and a beach banner. In play, the useful list is shorter: three strip clubs, one nightclub, and the tavern in Key Lento.",
    "Bars also hold pool opponents. That list is on the [pool page](/collectibles/pool-opponents). This page is the clubs.",
  ],
  facts: [
    { label: "Strip clubs", value: "Nine1Nine, Jack of Hearts, Delights" },
    { label: "Nightclub", value: "The Vault" },
    { label: "Tavern", value: "The Rusty Anchor, Key Lento" },
    { label: "Map", value: "Food and drink layer" },
  ],
  sections: [
    {
      id: "list",
      heading: "The five we can name",
      paragraphs: ["These are the clubs on the location list, with the area each one sits in."],
      table: {
        caption: "Named clubs",
        head: ["Place", "Where", "Note"],
        rows: [
          ["Nine1Nine", "Crosstown, Vice City", "Strip club"],
          ["Jack of Hearts", "Crosstown, Vice City", "Strip club. Boobie Ike's club in his Rockstar profile."],
          ["Delights", "Port Gellhorn", "Strip club. We have filmed the sign."],
          ["The Vault", "Vice City", "Nightclub. A red poster inside unlocks a playlist."],
          ["The Rusty Anchor", "Key Lento", "Tavern. The bar interior on this page."],
        ],
      },
    },
    {
      id: "posters",
      heading: "Posters inside clubs",
      paragraphs: [
        "The Vault's red poster, scanned with WAiNK, unlocks The Vault Radio. Jack of Hearts holds one of The Sniper of La Perle posters. Those are playlist scans, not a 100% club row. The [checklist](/checklist) does not ask you to visit every club.",
        "Turn on food and drink on the [map](/map) when you want a bar pin. A pin can sit on the block, not the exact stool.",
      ],
    },
  ],
  faqs: [
    { question: "How many strip clubs are in GTA 6?", answer: "Three we can name: Nine1Nine and Jack of Hearts in Crosstown, and Delights in Port Gellhorn." },
    { question: "Is there a nightclub?", answer: "The Vault, in Vice City. Scanning the red poster inside unlocks its playlist." },
    { question: "Do clubs count for 100%?", answer: "Not as a club list. Playlist scans and pool opponents are separate rows." },
  ],
  related: [mapLink, checkLink, { href: "/where-to-find/clubs", title: "Club list", kind: "business" }, { href: "/collectibles/unique-playlists", title: "Playlists", kind: "collectible" }],
  replaces: [],
  sources: [{ label: "Where to find: clubs" }, { label: "Rockstar profile for Boobie Ike, Jack of Hearts" }],
};

export const carWashGuide: LongGuide = {
  slug: "car-washes",
  path: "/guides/car-washes",
  title: "GTA 6 Car Washes: All 6 Locations, How to Use One, and When to Repair Instead",
  heading: "Car washes",
  description:
    "All 6 GTA 6 car washes in Vice City, how to find them on the map, and why a repair, not a wash, is the stop when the car is also damaged or wanted. Unofficial.",
  keywords: [
    "GTA 6 car wash",
    "GTA 6 car wash locations",
    "GTA 6 clean car",
    "GTA 6 Park N Glow",
    "GTA 6 how to wash car",
  ],
  updated: "2026-12-19",
  image: "/images/footage/places/pay-n-spray-salton.webp",
  imageAlt: "A yellow Pegassi Charred Toros in the Salton Pay 'n' Spray, with Repair highlighted",
  kind: "vehicle",
  intro: [
    "There are six car washes in GTA 6, and every one of them is in Vice City. Drive through a wash and the dirt comes off. That is the whole job. A wash does not fix dents, change the paint, or stop the police recognizing a car they already know.",
    "Repairing the car also cleans it, so a wash is optional. If the car is damaged, go to a pump, a Pay 'n' Spray, or a mod shop and skip the wash. Washing is not on the [checklist](/checklist).",
  ],
  facts: [
    { label: "Count", value: "6, all in Vice City" },
    { label: "What a wash does", value: "Cleans dirt only" },
    { label: "Also cleans", value: "A repair, including at a pump" },
    { label: "Does not", value: "Repair damage or clear heat" },
    { label: "Map filter", value: "Vehicles, then Car Washes" },
    { label: "Checklist", value: "Not a 100% row" },
  ],
  sections: [
    {
      id: "checklist",
      heading: "Quick checklist",
      paragraphs: [
        "Use this before you drive across Vice City for a rinse. The rest of the page is the how and the where.",
      ],
      bullets: [
        "Need dirt gone and the paint kept: any of the six washes.",
        "Need dents or a dead engine fixed: Repair at a pump, a Pay 'n' Spray, or a mod shop. The repair cleans the car as well.",
        "Need the police to stop recognizing the car: a respray, not a wash. Break line of sight first. That job is on the [mod shops guide](/guides/mod-shops-and-customization).",
        "Need to keep a stolen car: register it before you spend time cleaning it. An unregistered car you lose is gone. See [best cars to steal](/guides/best-cars-to-steal).",
        "Outside Vice City: there is no wash. Repair the car if it is muddy.",
        "Hunting 100%: skip the washes. They are not a checklist row.",
      ],
    },
    {
      id: "find",
      heading: "Find a wash on the map",
      paragraphs: [
        "PowerPyx says a wash appears as a blue car icon once you uncover that part of the map. Open the map, choose Vehicles, then Car Washes. The list names every wash you have found, and a counter shows how many of the six you have.",
        "RON Gas and Xero Gas sit on the Gas Stations list, not the Car Washes list. If the GPS drops you at pumps, you picked the fuel stop. Our [Leonida map](/map) is the site map for pins we have placed. The in-game Vehicles filter is still the list that counts discovered washes. Area pins that help you get close: [Salton](/map?pin=confirmed:salton), [Balsero](/map?pin=confirmed:balsero), [Southside](/map?pin=confirmed:southside-vice-city), and [La Perle](/map?pin=confirmed:la-perle).",
      ],
      steps: [
        "Uncover the Vice City district so the blue car icon can appear.",
        "Open the map and filter Vehicles, then Car Washes.",
        "Pick the wash nearest your route and set a waypoint.",
        "Drive to the wash bay, not the fuel pumps on the same brand lot.",
      ],
    },
    {
      id: "use",
      heading: "Drive through",
      paragraphs: [
        "Tech4Gamers describes the wash as a drive-through: take the car you want cleaned into the bay, and it comes out the other side clean. Game8 says washes exist for dirt, mud, and other environmental mess, and that they are mostly for immersion because a repair also cleans the car.",
        "Park N Glow is the one name on the list with no district attached. PowerPyx, Dexerto, and our own location list all print it as Park N Glow. Tech4Gamers says the in-game map list gives it no neighborhood, so select Park N Glow under Vehicles, then Car Washes, and set a waypoint.",
      ],
      steps: [
        "Sit in the car you want cleaned.",
        "Line up with the wash entrance, not a pump. A Services prompt means you are at fuel or repair, which is the [fuel and pumps](/guides/fuel-and-gas) stop.",
        "Drive through the bay and come out the other side.",
        "If you only needed the dirt gone, you are done. If the car is also damaged, repair it instead and skip this stop.",
      ],
      unconfirmed:
        "We have not filmed a wash canopy or a price prompt for this page. Do not treat a dollar figure from a clip as a statewide rate until a second published guide prints the same prompt.",
    },
    {
      id: "list",
      heading: "All six washes",
      paragraphs: [
        "Names and areas below match PowerPyx, Tech4Gamers, and our [car wash list](/where-to-find/car-washes). Three are RON Car Wash branches, two are Xero Car Wash branches, and Park N Glow is the independent one. We have not filmed every canopy.",
      ],
      image: {
        src: "/images/footage/locations/southside-vice-city.webp",
        alt: "Driving through Southside Vice City, with a Southside and Peacock Bay road sign",
        caption: "Southside, from our playthrough. One of the two Xero car washes is in this district. The wash itself is not in this frame.",
        width: 1280,
        height: 720,
      },
      table: {
        caption: "Vice City car washes. Landmarks are district notes, not a promise that the wash shares a driveway.",
        head: ["Wash", "Area", "Useful nearby"],
        rows: [
          ["RON Car Wash", "Salton", "Pay 'n' Spray in Salton. Ron Gas and Xero Gas are on the fuel list."],
          ["Park N Glow", "Vice City, no district on the list", "The only independent wash. Waypoint the name."],
          ["RON Car Wash", "Balsero", "Ron Gas is listed in Balsero. Do not confuse the two."],
          ["Xero Car Wash", "Southside", "PTT Youngin$ trap house off SW 3rd Ave, next to this wash. The watch there is on the luxury watches list."],
          ["Xero Car Wash", "La Perle", "Pay 'n' Spray in La Perle. Xero Gas and Arrow Gas are on the fuel list."],
          ["RON Car Wash", "Bayside", "Same district as the Chapter 3 Bayside apartment."],
        ],
      },
    },
    {
      id: "stops",
      heading: "Which stop to remember",
      paragraphs: [
        "From Chapter 3 the story apartment is in Bayside, so the Bayside RON wash is the one already in the neighborhood you live in. That apartment note is on the [properties and garages guide](/guides/properties-and-garages). Tech4Gamers also flags Bayside as the handy wash once that home unlocks.",
        "Salton is the full-service district on our lists: a wash, a Pay 'n' Spray, and fuel. La Perle pairs a wash with its own Pay 'n' Spray pin on the [map](/map?pin=confirmed:pay-n-spray-la-perle). Southside is the wash next to the trap-house collectible on SW 3rd Ave, and Phil's Ammu-Nation is the expanded gun store in that district.",
      ],
      image: {
        src: "/images/footage/locations/la-perle.webp",
        alt: "Driving toward the La Perle sign under the I-97 and I-404 overpass",
        caption: "La Perle from our playthrough. The Xero car wash and the La Perle Pay 'n' Spray are both in this neighborhood.",
        width: 1280,
        height: 720,
      },
      bullets: [
        "Salton: [area pin](/map?pin=confirmed:salton). Repair photo at the top of this page is the Salton Pay 'n' Spray, not the wash.",
        "La Perle: [Pay 'n' Spray pin](/map?pin=confirmed:pay-n-spray-la-perle) if the car is also damaged.",
        "Southside: [area pin](/map?pin=confirmed:southside-vice-city). The collectible line is on the cards list, next to the Xero wash.",
        "Bayside: no separate wash pin on our map yet. Use the in-game Car Washes filter, or start from the Bayside apartment.",
        "Southside watch: the B&G Ark Royal Ashore on that trap-house counter is listed under [luxury watches](/collectibles/luxury-watches).",
      ],
    },
    {
      id: "repair",
      heading: "Repair, respray, or wash",
      paragraphs: [
        "A gas pump's Repair option patches light damage and cleans the paint. That menu is on the [fuel guide](/guides/fuel-and-gas) and the [mod shops guide](/guides/mod-shops-and-customization). A Pay 'n' Spray or a mod shop fixes heavier damage. Tech4Gamers says a wash does not repair the car and does not clear police heat. A respray is what stops officers recognizing that vehicle, and the Pay 'n' Spray doors stay shut while the cops can still see you.",
        "Game8 also says a car can be cleaned by repairing it or by having it delivered by Joey. Joey's Chapter 1 repair call is on the mod shops page. Outside Vice City there is no wash on the six-count lists, so a repair is the clean you can actually get in the Keys, Port Gellhorn, or the northern counties.",
      ],
      image: {
        src: "/images/footage/guides/gas-station-services.webp",
        alt: "A pickup stopped beside a gas pump with the Services prompt on screen",
        caption: "The pump Services prompt from our playthrough. Repair here cleans the car. This is not a car wash bay.",
        width: 1280,
        height: 720,
      },
      table: {
        caption: "Pick the stop that matches the job",
        head: ["You want", "Go to", "Also cleans?"],
        rows: [
          ["Dirt gone, same paint", "Any of the six washes", "That is the wash"],
          ["Light damage fixed", "Pump Repair", "Yes"],
          ["Heavy damage fixed", "Pay 'n' Spray or mod shop", "Yes, with the repair"],
          ["Police to forget the car", "Respray", "A new color, not a rinse"],
          ["A bike fixed", "Mod shop or pump; Pay 'n' Spray will not serve bikes", "Repair still cleans"],
        ],
      },
      steps: [
        "Look at the car. Dirt only: wash, or repair if you are already at a pump.",
        "Damage as well: skip the wash and repair.",
        "Wanted on that car: lose the cops, then respray. A wash will not do it.",
        "Stolen and unregistered: register or garage it before you bother cleaning it.",
      ],
    },
    {
      id: "tips",
      heading: "Tips",
      paragraphs: [
        "PowerPyx calls a wash optional, a fun stop if you want to try it. Use that as the rule when you are short on time.",
      ],
      bullets: [
        "RON Car Wash and RON Gas are different map entries. Same for Xero.",
        "If you are already repairing at the Salton Pay 'n' Spray, the car comes out clean. A second stop at the Salton wash is only for the wash itself.",
        "Keep the wash for a car you plan to keep. Cleaning a throwaway steal is wasted time.",
      ],
    },
  ],
  faqs: [
    { question: "How many car washes are in GTA 6?", answer: "Six, all in Vice City: three RON, two Xero, and Park N Glow." },
    { question: "Are there car washes outside Vice City?", answer: "No. The published lists put all six in Vice City. Elsewhere, repair the car if you want it clean." },
    { question: "How else do you clean a car?", answer: "Repair it. A pump Repair, a Pay 'n' Spray, a mod shop, and Joey's repair delivery all leave the car clean." },
    { question: "Does a wash lose the cops?", answer: "No. A wash only removes dirt. A respray is what clears vehicle heat, after you break line of sight." },
    { question: "Where is Park N Glow?", answer: "In Vice City. The map list gives it no district, so select Park N Glow under Vehicles, then Car Washes, and set a waypoint." },
    { question: "Do car washes count for 100%?", answer: "No." },
  ],
  related: [
    mapLink,
    checkLink,
    { href: "/where-to-find/car-washes", title: "Car wash list", kind: "store" },
    { href: "/guides/fuel-and-gas", title: "Fuel and pumps", kind: "vehicle" },
    { href: "/guides/mod-shops-and-customization", title: "Mod shops and repairs", kind: "vehicle" },
    { href: "/guides/properties-and-garages", title: "Properties and garages", kind: "guide" },
    { href: "/where-to-find/pay-n-spray", title: "Pay 'n' Spray list", kind: "store" },
  ],
  replaces: [],
  sources: [
    { label: "Where to find: car washes" },
    { label: "PowerPyx, all car washes", href: "https://www.powerpyx.com/gta-6-all-car-washes-locations/" },
    { label: "Tech4Gamers, all car wash locations", href: "https://gta.tech4gamers.com/gta-6/guides/car-wash-locations/" },
    { label: "Game8, all car wash locations", href: "https://game8.co/games/GTA-6/archives/640395" },
    { label: "Dexerto, car wash locations", href: "https://www.dexerto.com/wikis/gta-6/car-wash-locations/" },
    { label: "Our properties guide, Bayside apartment in Chapter 3" },
    { label: "Our collectibles notes, Xero Car Wash on SW 3rd Ave" },
  ],
};

export const electronicsGuide: LongGuide = {
  slug: "electronics-and-headphones",
  path: "/guides/electronics-and-headphones",
  title: "GTA 6 Headphones and Electronics Stores",
  heading: "Headphones and electronics stores",
  description: "Where to buy headphones in GTA 6 so the radio works on foot, and how many electronics stores the list counts. Unofficial.",
  keywords: ["GTA 6 headphones", "GTA 6 electronics store", "GTA 6 radio on foot"],
  updated: "2026-12-21",
  image: "/images/official/news/radio-stations.webp",
  imageAlt: "GTA 6 radio stations. Image: Rockstar Games",
  kind: "radio",
  intro: [
    "The radio wheel works in a car without a shop. On foot you need headphones or earbuds. Rockstar's October 8 radio post says both radio and podcasts can play in a vehicle or on foot, through headphones or earbuds connected to the characters' phones. The pair we have a checked price for is $119 at Zeke's Gadgets in Hamlet.",
    "The location list counts 15 electronics stores: 13 in Vice-Dale County, one in Leonard County, one in Kelly County. They sell headphones, earbuds and phone cases. The full station list stays on the [radio page](/radio). This page is the shop, the on-foot controls, and the case rack.",
  ],
  facts: [
    { label: "On foot", value: "Headphones, then hold D-pad Left" },
    { label: "Example price", value: "$119 at Zeke's Gadgets, Hamlet" },
    { label: "Stores on the list", value: "15" },
    { label: "Map icon", value: "Orange headphones" },
    { label: "Stations", value: "22, on the radio page" },
    { label: "Checklist", value: "Not a 100% row" },
  ],
  sections: [
    {
      id: "foot",
      heading: "Listen while you walk",
      paragraphs: [
        "Buy a pair, put them on, then hold D-pad Left the same way you open the radio in a car. Pick a station with the right stick or with L1 and R1. Cross or A turns the audio on and off. The [controls guide](/guides/controls-and-settings#radio) has the in-car version of that menu.",
        "If the pair is in your inventory but not on your head, the on-foot menu will not play. Hold L1 or LB, move to the items tab, and turn the headphones on. GameSpot also says a wardrobe can put them back on. Unique playlists, once you have scanned the posters, play in a car or on headphones. Those posters are on the [unique playlists page](/collectibles/unique-playlists).",
      ],
      steps: [
        "Buy headphones or earbuds at an electronics store.",
        "Wear them, or equip them from the items tab.",
        "Hold D-pad Left.",
        "Pick a station, or switch to podcasts.",
        "Press Cross or A if you want the audio off.",
      ],
    },
    {
      id: "zekes",
      heading: "Zeke's Gadgets in Hamlet",
      paragraphs: [
        "Hamlet is the early stop. Zeke's Gadgets sits in the yellow strip with the pawn shop, under a blue ZEKES GADGETS sign. The banner under the arch says WE DO REPAIRS. That line is shop dressing. Car repairs stay at a pump or a mod shop, which is on the [fuel guide](/guides/fuel-and-gas) and the [mod shops guide](/guides/mod-shops-and-customization).",
        "Walk the wall inside and use the prompt when HEADPHONES or PHONE CASES shows. On PlayStation that prompt is Triangle. Published shop write-ups put Clef earbuds at $119 in the cheap colors. Shacknews counted six colors on the $119 pair at this shop. Our own notes also recorded $119 here. Other colors, and the over-ear pair, cost more. We have not printed a statewide price list.",
      ],
      image: {
        src: "/images/footage/electronics-stores/zekes-gadgets.webp",
        alt: "The front of Zeke's Gadgets electronics store in Hamlet",
        caption: "Zeke's Gadgets in Hamlet, the early shop for the $119 headphones.",
        width: 1280,
        height: 720,
      },
      unconfirmed: "Over-ear prices in published write-ups sit around $200 to $220. We have not stood at every shelf, so this page keeps $119 as the checked Hamlet figure.",
    },
    {
      id: "podcasts",
      heading: "Podcasts use the same headphones",
      paragraphs: [
        "Podcasts are not a phone app. The [radio page](/radio) puts them on the On Demand tab of the radio menu, so they do not count as one of the 22 stations. Rockstar has not published the show names. The short official note is on the [podcasts page](/phone/podcasts) and the [headphones page](/phone/headphones).",
        "GameSpot's on-foot steps say that with headphones on, hold D-pad Left, then use Down to reach the podcasts. If a show will not start, check that the pair is worn before you treat it as a missing station.",
      ],
    },
    {
      id: "cases",
      heading: "Phone cases",
      paragraphs: [
        "A case is a shop purchase. The phone's Settings app changes wallpaper and ringtone, which is on the [phone guide](/guides/phone-and-apps). It does not swap the cover. Stand at the Phone Cases rack, open the prompt, and move across four tabs: Plain Color, Camo, Patterned and Branded.",
        "Published PS5 menus agree on the cheap end: $30 for a plain color, $45 for camo, $60 for a patterned case. Branded cases cost more. A Manatees case is the one several shop write-ups priced at $120. Buy & Equip puts the case on now. Buy keeps it so you can switch later. A case you already own, including the starter cover, shows Equip and does not charge again.",
      ],
      table: {
        caption: "Phone case tabs in published shop menus",
        head: ["Tab", "What the write-ups agree on"],
        rows: [
          ["Plain Color", "$30"],
          ["Camo", "$45, including Camo Splinter"],
          ["Patterned", "$60"],
          ["Branded", "Higher than the other tabs, up to $120 for Manatees"],
        ],
      },
      steps: [
        "Find an electronics store and walk to the Phone Cases rack.",
        "Open the prompt. On PS5 that is Triangle.",
        "Change tab with L1 and R1.",
        "Buy & Equip to wear it now, or Buy to keep it.",
      ],
      unconfirmed: "We have not logged every branded name. Narcos at $75 appears in one shop write-up and not in another, so it is not on the table.",
    },
    {
      id: "find",
      heading: "Find a store on the map",
      paragraphs: [
        "Electronics stores mark themselves with an orange headphone icon once that part of the map is uncovered. Open the map, choose Style, then Electronics. The counter shows how many you have found. The named list, county by county, is on the [electronics store page](/where-to-find/electronics-stores). The [map](/map) is the pin set we have placed.",
        "Any one shop is enough for headphones and a case. You do not need all 15. Handy names once you are in town: Tech Point in Tequesta, Tech Point in Ocean Beach, Simply Sound, Cell Phone Zone, Empowered Electronics in Leonard County, and Game Horde in Kelly County. Game Horde is the Port Gellhorn shop several case guides used.",
      ],
      table: {
        caption: "The 15 stores on the location list",
        head: ["County", "Stores"],
        rows: [
          ["Vice-Dale (13)", "Zekes Gadgets, Tech Point Tequesta, Electronick, Simply Sound, Super Friki Inc., Cell Phone Zone, Electric Boulevard, Best Priced Electrical Supplies, Tech Point Ocean Beach, Beta Audio and Electronics, Easy Electronics, ACPC, Aural Expert"],
          ["Leonard (1)", "Empowered Electronics"],
          ["Kelly (1)", "Game Horde"],
        ],
      },
    },
    {
      id: "stores",
      heading: "What the stores are for",
      paragraphs: [
        "Headphones and earbuds are the radio. Phone cases are the look of the handset. Neither job is a combat upgrade, and neither one fills a [checklist](/checklist) row. Finding the orange icon is a map habit, not a 100% hunt.",
        "Tips that save a trip: buy the $119 pair while you are already in Hamlet for Chapter 1, wear it before you walk a long stretch, and change the case only if you care how the phone looks. Cash on hand is spent first in at least one published case purchase, so a $120 branded case can empty your pocket and then take the rest from BuckMe.",
      ],
    },
  ],
  faqs: [
    { question: "How do you listen to the radio on foot?", answer: "Buy headphones or earbuds, wear them, and hold D-pad Left. Cross or A turns the audio off." },
    { question: "How much are headphones in GTA 6?", answer: "$119 at Zeke's Gadgets in Hamlet on the notes we checked. Other colors and over-ear pairs cost more." },
    { question: "How many electronics stores are there?", answer: "15 on the location list: 13 in Vice-Dale County, one in Leonard County, and one in Kelly County." },
    { question: "Where do you buy a phone case?", answer: "At an electronics store, on the Phone Cases rack. The phone Settings app does not change the case." },
    { question: "Do electronics stores count for 100%?", answer: "No. The checklist has no electronics-store row. Unique playlists are a separate scan." },
    { question: "Where is the station list?", answer: "On the radio page. This guide is the shop, the on-foot controls, and phone cases." },
  ],
  related: [
    mapLink,
    checkLink,
    { href: "/radio", title: "Radio stations", kind: "radio" },
    { href: "/where-to-find/electronics-stores", title: "Electronics stores", kind: "store" },
    { href: "/guides/controls-and-settings#radio", title: "Controls", line: "Radio and headphones", kind: "guide" },
    { href: "/guides/phone-and-apps", title: "Phone and apps", kind: "phone" },
    { href: "/phone/headphones", title: "Headphones note", kind: "phone" },
    { href: "/collectibles/unique-playlists", title: "Unique playlists", kind: "collectible" },
  ],
  replaces: [],
  sources: [
    { label: "Where to find: electronics stores" },
    { label: "Our controls guide, headphones at Zeke's Gadgets" },
    { label: "Rockstar Newswire, radio and podcasts on foot, October 8, 2026" },
    { label: "PowerPyx, all electronics stores", href: "https://www.powerpyx.com/gta-6-all-electronics-stores-locations/" },
    { label: "Shacknews, headphones", href: "https://www.shacknews.com/article/151414/how-to-get-headphones-gta6" },
    { label: "GameSpot, music and podcasts on the phone", href: "https://www.gamespot.com/articles/how-to-listen-to-music-and-podcasts-on-your-phone-in-gta-6/" },
    { label: "GTA Playbook, Zeke's Gadgets", href: "https://gtaplaybook.com/gta6/locations/zekes-gadgets/" },
    { label: "How To Video Game, phone cases", href: "https://howtovideogame.com/gta-6-phone-case/" },
  ],
};

export const weatherGuide: LongGuide = {
  slug: "weather-and-sleep",
  path: "/guides/weather-and-sleep",
  title: "GTA 6 Weather and Sleeping: The Forecast and the Safehouse Bed",
  heading: "Weather, time of day, and sleep",
  description: "How the GTA 6 weather app and safehouse bed work, including the four wake-up times. Unofficial.",
  keywords: ["GTA 6 weather", "GTA 6 skip time", "GTA 6 sleep"],
  updated: "2026-12-17",
  image: "/images/official/media/screenshots-places-grassrivers-grassrivers-02.webp",
  imageAlt: "The Grassrivers. Image: Rockstar Games",
  kind: "guide",
  intro: [
    "Weather in Leonida is local. It can rain in one area while the next stays dry, and storms leave puddles. The Weather app on the phone shows the conditions where you are and a short forecast.",
    "To jump the clock, use the bed in a safehouse. That is Rest, then Sleep, then a wake-up time. It is not Photo Studio and it is not a cheat.",
  ],
  facts: [
    { label: "Forecast", value: "Weather app on the phone" },
    { label: "Skip time", value: "Safehouse bed" },
    { label: "Wake at", value: "7:00 AM, 12:30 PM, 6:00 PM, or 12:01 AM" },
  ],
  sections: [
    {
      id: "weather",
      heading: "The forecast",
      paragraphs: [
        "Open the phone and the Weather app. The [phone guide](/guides/phone-and-apps) lists it with the apps that are there from the start. A stuck sky was a launch bug. Later patch notes say weather that sat unchanged, or changed too fast, was fixed. If the sky will not move, install the current update before you treat it as a feature.",
      ],
    },
    {
      id: "sleep",
      heading: "Sleep at a safehouse",
      paragraphs: ["The bed is the clock. These are the four wake-up choices on the controls page."],
      steps: ["Go to a safehouse.", "Use Rest at the bed.", "Choose Sleep.", "Pick 7:00 AM, 12:30 PM, 6:00 PM, or 12:01 AM."],
      table: {
        caption: "Wake-up times",
        head: ["Choice", "Use it when"],
        rows: [
          ["7:00 AM", "You want daylight"],
          ["12:30 PM", "You want the middle of the day"],
          ["6:00 PM", "You want early night"],
          ["12:01 AM", "A night-only event, such as the UFO road"],
        ],
      },
    },
  ],
  faqs: [
    { question: "How do you change the time in GTA 6?", answer: "Sleep in a safehouse bed and pick one of the four wake-up times." },
    { question: "Is weather the same everywhere?", answer: "No. It is local. One area can be in rain while the next is dry." },
    { question: "Is there a weather cheat?", answer: "A cycle-weather cheat exists after the story. The cheat page has the code. Using a cheat turns off trophies and saving for that session." },
  ],
  related: [mapLink, checkLink, { href: "/guides/phone-and-apps", title: "Phone apps", kind: "phone" }, { href: "/guides/properties-and-garages", title: "Safehouses", kind: "property" }],
  replaces: [],
  sources: [{ label: "Our phone guide, Weather app" }, { label: "Our controls guide, safehouse bed" }],
};

export const impoundGuide: LongGuide = {
  slug: "impound-lots",
  path: "/guides/impound-lots",
  title: "GTA 6 Impound: Getting the Car Back",
  heading: "Impound lots and getting the car back",
  description: "What happens to your car when you are busted in GTA 6, and how Scooter Bros and the impound alarm fit in. Unofficial.",
  keywords: ["GTA 6 impound", "GTA 6 get car back", "GTA 6 Scooter Bros"],
  updated: "2026-12-17",
  image: "/images/footage/places/pay-n-spray-hamlet-garage.webp",
  imageAlt: "A car inside a Hamlet garage, from our gameplay",
  kind: "vehicle",
  intro: [
    "Busted sends you to your last safehouse. There is no jail minigame. The car you were using may go to the impound, and the cash in your pocket is gone. Money already in BuckMe stays.",
    "The first impound you are sent to rob is the Hamlet lot in Unwanted Attention, Chapter 1. That is a story theft, not the way you recover your own car later.",
  ],
  facts: [
    { label: "Busted", value: "Last safehouse, cash on you is lost" },
    { label: "The car", value: "May be impounded" },
    { label: "Recovery", value: "Scooter Bros after Moses" },
    { label: "Premium", value: "$12,500, three service credits a day" },
  ],
  sections: [
    {
      id: "busted",
      heading: "What busted takes",
      paragraphs: [
        "The [health guide](/guides/health-and-wasted) has the full wasted-versus-busted table. The impound part is only the car. Owned guns stay in the locker or the trunk. Guns you only picked up are gone.",
      ],
    },
    {
      id: "back",
      heading: "Getting it back",
      paragraphs: [
        "After the Chapter 2 mission Moses, Scooter Bros can bring a registered car back, including one that was destroyed. The fee goes up with distance and damage. Premium is $12,500 once and covers three service credits a day, including impound pickups. The [phone guide](/guides/phone-and-apps) has that price.",
        "A December patch fixed impound lots whose alarms did not sound when you opened them. Stealing a car back was already a wanted-level job. After the update the alarm is supposed to sound as well. Do not treat a silent alarm as the rule.",
      ],
      steps: ["Lose the cops before you deal with the car.", "Open Scooter Bros.", "Call the impounded car if it is registered.", "Or go to the lot, knowing the alarm and the stars are both in play."],
    },
  ],
  faqs: [
    { question: "Where does your car go when you are busted?", answer: "It may be impounded. You wake at your last safehouse." },
    { question: "How do you get an impounded car back?", answer: "Scooter Bros, after Moses, for a registered car. Premium covers impound pickups inside its three daily credits." },
    { question: "Does the impound alarm stay silent?", answer: "A patch fixed lots whose alarms did not sound. Expect the alarm." },
  ],
  related: [mapLink, checkLink, { href: "/guides/health-and-wasted", title: "Wasted and busted", kind: "guide" }, { href: "/guides/phone-and-apps", title: "Scooter Bros", kind: "phone" }],
  replaces: [],
  sources: [{ label: "Our health guide and phone guide" }, { label: "Rockstar patch notes, impound alarms, via our since-launch page" }],
};

export const whereToEatGuide: LongGuide = {
  slug: "where-to-eat",
  path: "/guides/where-to-eat",
  title: "GTA 6 Food: Heart Icons, Clerks, and What We Will Not Rank",
  heading: "Where to eat",
  description: "How food heals in GTA 6, and where the snack actually is: clerks, street vendors, cafes, and fast food. Unofficial.",
  keywords: ["GTA 6 food", "GTA 6 health", "GTA 6 street food"],
  updated: "2026-12-17",
  image: "/images/official/frames/store-robbery.webp",
  imageAlt: "A store aisle. Image: Rockstar Games",
  kind: "guide",
  intro: [
    "Food with a heart icon restores health. It is a top-up. Zombix, bought from a convenience clerk, is the heal you trust in a fight. The [health guide](/guides/health-and-wasted) has that split. This page is where you buy the snack.",
    "We do not have a checked menu of every item and its price. There is no best-burger ranking on this site.",
  ],
  facts: [
    { label: "In a fight", value: "Zombix from a clerk" },
    { label: "Between fights", value: "Heart-icon food" },
    { label: "Street food on the list", value: "A long vendor list, not a price list" },
    { label: "Checklist", value: "Eating is not a 100% row" },
  ],
  sections: [
    {
      id: "heal",
      heading: "What to buy",
      paragraphs: [
        "Hold L1 or LB, move to the items tab, and use Zombix with Square or X. Buy it before the shooting starts. The shop counter is not available while someone is shooting at you.",
        "Heart-icon food and drink restore health more slowly. The Fitness app can show Hungry. A meal does not finish a strength level. That is the workout window.",
      ],
    },
    {
      id: "where",
      heading: "Where the counters are",
      paragraphs: [
        "Convenience stores, street vendors, cafes, and fast food are separate lists under Where to find. Fast food is reported to give a temporary stat buff. We have not printed a buff table.",
        "The [map](/map) food-and-drink layer is the pin set. The [checklist](/checklist) does not ask you to eat.",
      ],
      table: {
        caption: "Which list to open",
        head: ["You want", "Open"],
        rows: [
          ["Zombix", "A convenience clerk"],
          ["A snack between fights", "Street food, a cafe, or fast food"],
          ["A bar, not a meal", "The clubs guide and the pool page"],
        ],
      },
    },
  ],
  faqs: [
    { question: "What heals you fastest?", answer: "Zombix, from a convenience clerk, used from the items tab." },
    { question: "Does food level up strength?", answer: "No. Strength is the workout window. Food is the red health bar, and Hungry on the Fitness app." },
    { question: "Is there a best meal?", answer: "Not on this site. We have not checked every price." },
  ],
  related: [mapLink, checkLink, { href: "/guides/health-and-wasted", title: "Health", kind: "guide" }, { href: "/where-to-find/street-food", title: "Street food", kind: "store" }],
  replaces: [],
  sources: [{ label: "Our health guide" }, { label: "Where to find: street food, cafes, fast food, convenience stores" }],
};

export const beachesGuide: LongGuide = {
  slug: "beaches",
  path: "/guides/beaches",
  title: "GTA 6 Beaches: Ocean Beach, Shore Drive, and the Water",
  heading: "Beaches and the shore",
  description: "What Rockstar has shown of GTA 6's Vice City shore, and what we will not pretend to list. Unofficial.",
  keywords: ["GTA 6 beach", "GTA 6 Ocean Beach", "GTA 6 Shore Drive"],
  updated: "2026-12-17",
  image: "/images/official/media/screenshots-places-vice-city-vice-city-03.webp",
  imageAlt: "Vice City beach and skyline. Image: Rockstar Games",
  kind: "location",
  intro: [
    "Ocean Beach is the named waterfront in official copy. Shore Drive is the road the Vintage Vice City pack tells you to cruise, and Shore Court is the garage 'a stone's throw from the glistening sands of Ocean Beach.'",
    "A full list of every named beach is not confirmed here. The picture on this page is an official Vice City shore shot, not a directory.",
  ],
  facts: [
    { label: "Named shore", value: "Ocean Beach" },
    { label: "Road", value: "Shore Drive" },
    { label: "Garage", value: "Shore Court, Ultimate Edition pack" },
    { label: "Water toys", value: "Jet skis are on the official Keys shots" },
  ],
  sections: [
    {
      id: "ocean",
      heading: "Ocean Beach and Shore Drive",
      paragraphs: [
        "Official art for the '55 Vapid Stanier calls it an ode to Shore Drive and invites you to cruise that road. Shore Court stores the car and has a weapon locker plus a place to leave stolen goods for a fence. The pin is on Shore Drive because Rockstar has not published a building coordinate.",
        "Vice City screenshots show the beach, hotels, and the skyline. Hotel names beyond the Ocean View Hotel's official alt text stay off this page.",
      ],
    },
    {
      id: "water",
      heading: "What you do on the water",
      paragraphs: [
        "Jet skis and scuba are official Keys activities, not a Vice City beach checklist. The [planes, boats, and bikes guide](/guides/planes-boats-and-bikes) has the jet ski behind Jason's house. The [map](/map) has leisure pins for the Keys water and the Grassrivers airboats. Those pins mark the region, not a single ramp.",
        "The [checklist](/checklist) does not have a beach row.",
      ],
      unconfirmed: "A numbered list of every beach is not confirmed. We are not printing one.",
    },
  ],
  faqs: [
    { question: "What is the main Vice City beach called?", answer: "Ocean Beach, in official copy." },
    { question: "Where is Shore Court?", answer: "On Shore Drive, described as a short walk from Ocean Beach. It is a personal garage in the Vintage Vice City pack." },
    { question: "Do beaches count for 100%?", answer: "No beach row is on the checklist." },
  ],
  related: [mapLink, checkLink, { href: "/guides/map-regions", title: "Regions", kind: "location" }, { href: "/guides/planes-boats-and-bikes", title: "Boats and jet skis", kind: "vehicle" }],
  replaces: [],
  sources: [{ label: "Rockstar, Vintage Vice City pack copy for Shore Drive and Shore Court" }, { label: "Our map notes for Ocean Beach" }],
};

export const airportsGuide: LongGuide = {
  slug: "airports-and-no-fly",
  path: "/guides/airports-and-no-fly",
  title: "GTA 6 Airports and the Mile Zero No-Fly Zone",
  heading: "Airports and the no-fly zone",
  description: "The early plane and helicopter in GTA 6, and why Mile Zero Air Station sends fighters after you. Unofficial.",
  keywords: ["GTA 6 airport", "GTA 6 Mile Zero", "GTA 6 plane"],
  updated: "2026-12-17",
  image: "/images/official/locations/leonida-keys.webp",
  imageAlt: "The Leonida Keys. Image: Rockstar Games",
  kind: "vehicle",
  intro: [
    "You can be in the air in Chapter 1 without a ticket. A crop plane sits near Jason's house, and a helicopter sits on a dock in Southwind. The military field is a different place.",
    "Mile Zero Air Station is on Goose Key. Guides warn that flying near it brings fighter jets. Leave it until you mean to be there.",
  ],
  facts: [
    { label: "Early plane", value: "Bottcher Duster, off Boundary Road" },
    { label: "Early helicopter", value: "Buckingham Maverick, Southwind dock" },
    { label: "Military", value: "Mile Zero Air Station, Goose Key" },
    { label: "Throttle", value: "R2 or RT. L2 or LT slows down" },
  ],
  sections: [
    {
      id: "early",
      heading: "The first aircraft",
      paragraphs: [
        "The Bottcher Duster is at a small airstrip off Boundary Road in Mariana County, about 1.4 km from Jason's house, from Chapter 1. Hold R2 or RT, pull back to lift, click L3 for the gear.",
        "The Maverick is in Southwind: past the Sherwin Boatworks and Chicki's Tiki Bar signs, through the open gate, onto the dock. Rooftop pads in Vice City have more. Auto-drive does not fly the aircraft for you.",
      ],
    },
    {
      id: "mile-zero",
      heading: "Mile Zero",
      paragraphs: [
        "The base holds a jet and a tank. The [planes guide](/guides/planes-boats-and-bikes) is the longer version. This page is the warning: do not wander into the pattern and expect a civilian airport.",
        "A drone is not a plane. Top Fun vans are a different toy, on the [drone guide](/guides/top-fun-drones). We have not tested whether a Top Fun van sits inside Mile Zero.",
      ],
      unconfirmed: "We have not printed a full civilian airport directory. Vice City International appears on the gas-station list as an area name. That is not a terminal guide.",
    },
  ],
  faqs: [
    { question: "Where is the first plane?", answer: "A Bottcher Duster at a strip off Boundary Road, near Jason's house, from Chapter 1." },
    { question: "What happens at Mile Zero?", answer: "It is a military field on Goose Key. Flying near it brings fighter jets." },
    { question: "Can auto-drive fly?", answer: "No." },
  ],
  related: [mapLink, checkLink, { href: "/guides/planes-boats-and-bikes", title: "Planes, boats, and bikes", kind: "vehicle" }, { href: "/guides/top-fun-drones", title: "Drones", kind: "activity" }],
  replaces: [],
  sources: [{ label: "Our planes, boats, and bikes guide" }],
};

export const paydayGuide: LongGuide = {
  slug: "payday-and-marked-bills",
  path: "/guides/payday-and-marked-bills",
  title: "GTA 6 Payday Loans and Marked Bills",
  heading: "Payday loans and marked bills",
  description: "When GTA 6 payday loan shops open, why the cash is marked, and who buys it after the Dye Pack Jammer. Unofficial.",
  keywords: ["GTA 6 payday loans", "GTA 6 marked bills", "GTA 6 Dye Pack Jammer"],
  updated: "2026-12-17",
  image: "/images/footage/brands/fleeca.webp",
  imageAlt: "A Fleeca counter, from our gameplay",
  kind: "money",
  intro: [
    "Payday loan shops are a Chapter 3 target. They open after Credit Check, the same mission that gives the Dye Pack Jammer. Without the jammer, dye packs ruin the cash.",
    "The location list counts 7 shops: 6 in Vice-Dale County and 1 in Kelly County. You need all 7 for the robbery line of 100%.",
  ],
  facts: [
    { label: "Opens", value: "Credit Check, Chapter 3" },
    { label: "Tool", value: "Dye Pack Jammer" },
    { label: "Shops", value: "7" },
    { label: "Buyer", value: "Yasmani, for marked bills" },
  ],
  sections: [
    {
      id: "open",
      heading: "When they open",
      paragraphs: [
        "Credit Check raises the checking cap to $500,000 and gives the jammer. Marked bills cannot be fenced before that. Banks use the same rule. The [heists guide](/guides/heists-and-robberies) is the longer robbery page.",
      ],
      steps: ["Finish Credit Check.", "Confirm the Dye Pack Jammer is yours.", "Hit a payday shop.", "Lose the cops.", "Sell the marked bills to Yasmani."],
    },
    {
      id: "sell",
      heading: "Who pays",
      paragraphs: [
        "Fences buy narcotics, jewelry, and marked bills. They do not buy guns. Yasmani, in Chapter 3, pays best for jewelry and marked bills. Brian and Dunk are earlier and pay less. The [fences guide](/guides/selling-to-fences) has the prices' order.",
        "The [checklist](/checklist) wants every payday shop, and a dollar total of marked bills fenced, not merely stolen. A bag in the trunk has not counted.",
      ],
      table: {
        caption: "Marked bills",
        head: ["Step", "Rule"],
        rows: [
          ["Before the jammer", "Do not expect the bills to sell"],
          ["After Credit Check", "Shops and banks are targets"],
          ["Buyer", "Yasmani pays best"],
          ["100%", "All 7 shops, and the fenced dollar total"],
        ],
      },
    },
  ],
  faqs: [
    { question: "When do payday loans open?", answer: "Chapter 3, after Credit Check." },
    { question: "Why won't the cash sell?", answer: "It is marked. You need the Dye Pack Jammer from Credit Check, then a fence. Yasmani pays best." },
    { question: "How many shops are there?", answer: "Seven on the location list." },
  ],
  related: [mapLink, checkLink, { href: "/where-to-find/payday-loans", title: "Payday loan shops", kind: "money" }, { href: "/guides/selling-to-fences", title: "Fences", kind: "money" }],
  replaces: [],
  sources: [{ label: "Where to find: payday loans" }, { label: "Our heists guide and fences guide" }],
};

export const qualityTimeGuide: LongGuide = {
  slug: "quality-time",
  path: "/guides/quality-time",
  title: "GTA 6 Quality Time: Pool, Golf, the Gym, and the Zoo",
  heading: "Quality time with your partner",
  description: "What GTA 6 counts as time together: pool, mini-golf, basketball, the gym, and a zoo visit named in an interview. Unofficial.",
  keywords: ["GTA 6 relationship", "GTA 6 zoo", "GTA 6 partner activities"],
  updated: "2026-12-17",
  image: "/images/official/frames/mini-golf.webp",
  imageAlt: "Mini-golf. Image: Rockstar Games",
  kind: "activity",
  intro: [
    "Rob Nelson has described pool, mini-golf, kayaking, and a zoo visit as time Jason and Lucia can spend together. The relationship meter is the point, not a separate career.",
    "The [pool, golf, and meditation guide](/guides/pool-golf-and-meditation) has the checklist numbers. This page is the shared afternoon.",
  ],
  facts: [
    { label: "Call them", value: "Hold D-pad Right" },
    { label: "Pool", value: "5 of 7 opponents for 100%" },
    { label: "Mini-golf", value: "2 of 3 courses" },
    { label: "Zoo", value: "Named in an interview. No checked zoo map yet." },
  ],
  sections: [
    {
      id: "together",
      heading: "Get them to show up",
      paragraphs: [
        "Hold Right on the D-pad and use the partner menu, or set a waypoint and have them meet you. Ignored texts count against the relationship. The [Jason and Lucia guide](/guides/jason-and-lucia) has the four statuses.",
      ],
      steps: ["Hold D-pad Right.", "Call your partner or set a meet-up.", "Play pool, shoot hoops, or go to the gym together.", "Answer the texts before you disappear."],
    },
    {
      id: "what",
      heading: "What we can name",
      paragraphs: ["These are the shared activities with a checklist number, plus the zoo line we will not invent a map for."],
      table: {
        caption: "Time together",
        head: ["Activity", "What we know"],
        rows: [
          ["Pool", "Beat any 5 of 7 opponents. Seven bars are named on the pool page."],
          ["Mini-golf", "2 of 3 courses. King Gator is the alligator course in Cal's screenshot."],
          ["Basketball", "90 hoops. One is under the stairs at Jason's house."],
          ["Gym", "A membership, and the workout window. The skills guide has the daily cap."],
          ["Zoo", "Nelson listed a zoo visit. We do not have a checked entrance."],
        ],
      },
      unconfirmed: "A zoo location, a ticket price, and a relationship bonus for the visit are not confirmed. They are not on the map.",
    },
  ],
  faqs: [
    { question: "How do you spend time with your partner?", answer: "Call them from the partner menu, then play pool, basketball, mini-golf, or go to the gym together." },
    { question: "Is there a zoo?", answer: "An interview names a zoo visit. We have not confirmed an entrance, so there is no pin." },
    { question: "What counts for 100%?", answer: "5 of 7 pool opponents, 2 of 3 mini-golf courses, and 90 basketball hoops. The zoo is not on that list." },
  ],
  related: [mapLink, checkLink, { href: "/guides/pool-golf-and-meditation", title: "Pool, golf, meditation", kind: "activity" }, { href: "/guides/jason-and-lucia", title: "Relationship", kind: "character" }],
  replaces: [],
  sources: [{ label: "IGN interview with Rob Nelson, via our activities notes" }, { label: "Our pool, golf, and meditation guide" }],
};

export const dec17Guides: LongGuide[] = [
  photoStudioGuide,
  fuelAndGasGuide,
  nightlifeGuide,
  carWashGuide,
  electronicsGuide,
  weatherGuide,
  impoundGuide,
  whereToEatGuide,
  beachesGuide,
  airportsGuide,
  paydayGuide,
  qualityTimeGuide,
];
