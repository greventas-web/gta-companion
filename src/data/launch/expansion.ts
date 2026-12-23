/**
 * Extra Browse entries added on launch week (November 18, 2026).
 * Every line is checked against published post-launch sources; the internal
 * log is launch-prep/patches/match-and-expand-factcheck.md (never on pages).
 * Story characters stop at Chapter 3, with no plot past it.
 */
import { ammuStores } from "@/lib/simple/ammu";
import { whereToFindTopics, wherePlaces } from "@/src/data/launch/where-to-find";

export type ExtraCategory =
  | "locations"
  | "businesses"
  | "stores"
  | "characters"
  | "brands"
  | "clothing"
  | "animals"
  | "activities";

export type ExtraEntry = {
  slug: string;
  name: string;
  group: string;
  /** 1 or 2 short sentences. */
  summary: string;
  /** Short meta for the card, e.g. "Vice City" or "Fence". */
  meta?: string;
  price?: string;
  image?: string;
  imageAlt?: string;
  /** confirmed:<id> map pin. */
  pin?: string;
  facts?: { label: string; value: string }[];
  links?: { href: string; label: string }[];
  /** Cards that open another page (where-to-find, Ammu-Nation) instead of a /<category>/<slug> page. */
  href?: string;
};

const p = (id: string) => `confirmed:${id}`;

const locations: ExtraEntry[] = [
  // Vice-Dale County
  { slug: "ocean-beach", name: "Ocean Beach", group: "Vice-Dale County", meta: "Vice City", image: "/images/sweep/locations/ocean-beach.webp", imageAlt: "A sunny Ocean Beach boardwalk with palms, pastel umbrellas, and the ocean", pin: p("ocean-beach"), summary: "Vice City beachfront inspired by South Beach and Ocean Drive, and the densest district in Leonida with 114 map pins: 54 enterable landmarks, 12 stunt jumps, 9 lifeguard towers, and 7 banks or vaults. Shore Drive runs along the water past the Ocean View Hotel, a Clevelander homage, and Hotel Boardwalk, a Hotel Breakwater homage.", facts: [{ label: "Map pins", value: "114" }, { label: "Landmarks", value: "54 enterable" }, { label: "Stunt jumps", value: "12" }, { label: "Banks / vaults", value: "7" }, { label: "Inspired by", value: "South Beach / Ocean Drive" }], links: [{ href: "/where-to-find/clothing-stores", label: "Clothing stores here" }, { href: "/locations/ocean-view-hotel", label: "Ocean View Hotel" }] },
  { slug: "washington-beach", name: "Washington Beach", group: "Vice-Dale County", meta: "Vice City", image: "/images/sweep/locations/washington-beach.webp", imageAlt: "A wet Washington Beach nightlife street at night, lined with neon signs and palms", pin: p("washington-beach"), summary: "Beachfront nightlife strip just north of Ocean Beach, with 20 map pins, 6 WAiNK scan spots, a Fleeca branch, the Y Hotel, and the Northside Ave helipad rooftop holding the Internal Affairs FF-SR unique sniper. The Ultimate Edition Shitzu Squalo is docked here.", facts: [{ label: "Map pins", value: "20" }, { label: "WAiNK scans", value: "6" }, { label: "Unique sniper", value: "Internal Affairs FF-SR" }] },
  { slug: "little-cuba", name: "Little Cuba", group: "Vice-Dale County", meta: "Vice City", image: "/images/sweep/locations/little-cuba.webp", imageAlt: "A colorful Little Cuba street with pastel storefronts, a vintage car, and palms", pin: p("little-cuba"), summary: "Vibrant Vice City cultural neighborhood inspired by Little Havana, with 23 map pins, Cuban cafes, restaurants, 9 landmarks, a Payday Loans store, busy panaderías, a souvenir store, and the Euroform Automotive mod shop.", facts: [{ label: "Map pins", value: "23" }, { label: "Landmarks", value: "9" }, { label: "Inspired by", value: "Little Havana" }] },
  { slug: "stockyard", name: "Stockyard", group: "Vice-Dale County", meta: "Vice City", image: "/images/sweep/locations/stockyard.webp", imageAlt: "A Stockyard alley with colorful murals, a parked car, and warehouse walls", pin: p("stockyard"), summary: "Street-art and warehouse district inspired by Wynwood, home to Stock 305, Electric Fang Tattoo, Vice Vinyl, Stockyard Speedshop, and the garage housing the Invetero Vice Vinyl Coquette. A standout survey parks a Sunrise Emperor in an alley here, next to Chido! and Clip & Fade.", facts: [{ label: "Inspired by", value: "Wynwood" }, { label: "Standout car", value: "Invetero Vice Vinyl Coquette" }] },
  { slug: "downtown-vice-city", name: "Downtown Vice City", group: "Vice-Dale County", meta: "Vice City", pin: p("downtown-vice-city"), summary: "High-rise financial core inspired by Downtown Miami and Brickell, with 35 map pins, a lit Ferris wheel skyline, Lombank branches, 2 major vaults, Slinger, Alpha Sports and Endzone clothing stores, and a Pay 'n' Spray.", facts: [{ label: "Map pins", value: "35" }, { label: "Major vaults", value: "2" }, { label: "Inspired by", value: "Downtown Miami and Brickell" }] },
  { slug: "hamlet", name: "Hamlet", group: "Vice-Dale County", meta: "Vice-Dale County", image: "/images/footage/locations/hamlet.webp", pin: p("hamlet"), summary: "A town in Vice-Dale County with Sara's Unisex Salon, Kurt's Barber Shop, Hamlet Thrift and a Pay 'n' Spray." },
  { slug: "tequesta", name: "Tequesta", group: "Vice-Dale County", meta: "Vice City", pin: p("tequesta"), summary: "A Vice City neighborhood with a Slinger clothing store. The 7th Avenue Garage is just to its northwest." },
  { slug: "peacock-bay", name: "Peacock Bay", group: "Vice-Dale County", meta: "Vice City", pin: p("peacock-bay"), summary: "A Vice City neighborhood with Slinger and Nola clothing stores." },
  { slug: "decor-district", name: "Decor District", group: "Vice-Dale County", meta: "Vice City", pin: p("decor-district"), summary: "A Vice City neighborhood with Slinger, This / That, Nola and Ferruccio Tucci shops. It sits in the north-Vice City band covered by a December 2, 2026 standout survey." },
  { slug: "bayside", name: "Bayside", group: "Vice-Dale County", meta: "Vice City", summary: "North Vice City neighborhood. A standout survey parks an Anarchist Dominator on top of a garage here, above the 247 supermarket and west of Perkins Deli." },
  { slug: "rockridge", name: "Rockridge", group: "Vice-Dale County", meta: "Vice City", summary: "North Vice City neighborhood. A standout survey includes Vanessa's Growler, the Kinetic Dominator at Synergy Plaza, Emilio's Lectro and a Blue Silk Walton by the metro." },
  { slug: "southside-vice-city", name: "Southside", group: "Vice-Dale County", meta: "Vice City", image: "/images/footage/locations/southside-vice-city.webp", imageAlt: "A highway sign for Southside and Peacock Bay, with the Vice City skyline behind it", pin: p("southside-vice-city"), summary: "A Vice City district where the PTT Youngin$ gang keeps its compound." },
  { slug: "crosstown", name: "Crosstown", group: "Vice-Dale County", meta: "Vice City", pin: p("crosstown"), summary: "A Vice City neighborhood and home of Rideout Customs. Dolos Exotic Car Rental, at NW 9th St and North Vice Ave, is where a standout survey found the Lipgloss Vitello and the Honeycomb Emerus." },
  { slug: "la-perle", name: "La Perle", group: "Vice-Dale County", meta: "Vice City", image: "/images/footage/locations/la-perle.webp", imageAlt: "Highway signs for La Perle and Mariana County, with a red convertible in front", pin: p("la-perle"), summary: "The collector's district, with 41 map pins, 16 collectible cards, 4 crackable safes, and its own Pay 'n' Spray, on the essential route for 100% completionists. A standout survey parks a Charred Toros outside a San4San house next to the fire station, and a Blood Fever Sovereign in that station's rear garage on Del Rio Blvd.", facts: [{ label: "Map pins", value: "41" }, { label: "Collectible cards", value: "16" }, { label: "Crackable safes", value: "4" }] },
  { slug: "balsero", name: "Balsero", group: "Vice-Dale County", meta: "Vice City", pin: p("balsero"), summary: "Vehicle and stealth hotspot with 21 map pins: a Pay 'n' Spray, Lowballers Customs mod shop, 3 under-the-bridge stunts, the Leonida Carrier warehouse (Canis Gunrunner Kamacho), and the Black Eagle warehouse (Lucia-only unique M306 TMR and Kalinga .50). A standout survey also puts a Cultist Nightblade in a warehouse by SR-25.", facts: [{ label: "Map pins", value: "21" }, { label: "Under-the-bridge stunts", value: "3" }, { label: "Unique weapons", value: "Black Eagle M306 TMR and Kalinga .50, Lucia only" }] },
  { slug: "salton", name: "Salton", group: "Vice-Dale County", meta: "Vice City", pin: p("salton"), summary: "A Vice City neighborhood near the airport, with a Pay 'n' Spray." },
  { slug: "waxman-island", name: "Waxman Island", group: "Vice-Dale County", meta: "Vice-Dale County", summary: "An island in Vice-Dale County with a Pay 'n' Spray." },
  { slug: "vc-port", name: "VC Port", group: "Vice-Dale County", meta: "Vice City", pin: p("vc-port"), summary: "Vice City's port, the cruise ship capital of the world, and a cargo hub paired with VCIA. The water-accessible north cargo yellow SCOOP container holds the Mercenary LMG 6.", facts: [{ label: "Unique weapon", value: "Mercenary LMG 6" }, { label: "Approach", value: "By water, north cargo area" }], links: [{ href: "/locations/vice-city-international-airport", label: "Vice City International Airport" }] },
  { slug: "shore-drive", name: "Shore Drive", group: "Vice-Dale County", meta: "Ocean Beach", pin: p("shore-drive"), summary: "The waterfront road through Ocean Beach, lined with art deco hotels." },
  { slug: "vice-city-international-airport", name: "Vice City International Airport", group: "Vice-Dale County", meta: "Vice City", pin: p("vice-city-international-airport"), summary: "Vice City's airport in south Vice-Dale County and a major transport hub, with the 7th Avenue Garage just east of it. Combined with Port Vice City the two sites hold 28 map pins, including 6 collectible cards and 5 stunt jumps at VCIA.", facts: [{ label: "Combined pins with Port Vice City", value: "28" }, { label: "Collectible cards", value: "6" }, { label: "Stunt jumps at VCIA", value: "5" }], links: [{ href: "/locations/vc-port", label: "VC Port" }] },
  { slug: "y-hotel", name: "Y Hotel", group: "Vice-Dale County", meta: "Washington Beach", pin: p("y-hotel"), summary: "A hotel in Washington Beach, just north of Ocean Beach." },
  { slug: "ocean-view-hotel", name: "Ocean View Hotel", group: "Vice-Dale County", meta: "Ocean Beach", image: "/images/official/editions/vintage_vice_city_pack_01.webp", pin: p("ocean-view-hotel"), summary: "An art deco hotel on Shore Drive in Ocean Beach." },
  // Vice City islands, named on the in-game map and by the minimap in our footage
  { slug: "penmarch-isle", name: "Penmarch Isle", group: "Vice City islands", meta: "Island", image: "/images/footage/locations/penmarch-isle.webp", imageAlt: "A bridge road on Penmarch Isle, with palm trees and the Vice City skyline across the water", summary: "An island in the Vice City area. The minimap shows its name when you drive onto it, and the map labels it close to Washington Island and Oldby Island.", links: [{ href: "/locations/oldby-island", label: "Oldby Island" }, { href: "/locations/washington-island", label: "Washington Island" }] },
  { slug: "oldby-island", name: "Oldby Island", group: "Vice City islands", meta: "Island", image: "/images/footage/locations/oldby-island.webp", imageAlt: "A palm-lined street on Oldby Island, with art deco buildings, shops and traffic lights", summary: "An island in the Vice City area with palm-lined streets, art deco blocks and shops. The minimap shows its name as you drive in, and the map labels it just below Washington Island.", links: [{ href: "/locations/penmarch-isle", label: "Penmarch Isle" }, { href: "/locations/washington-island", label: "Washington Island" }] },
  { slug: "washington-island", name: "Washington Island", group: "Vice City islands", meta: "Island", summary: "An island in the Vice City area. The map labels it above Oldby Island and near Penmarch Isle.", links: [{ href: "/locations/oldby-island", label: "Oldby Island" }, { href: "/locations/penmarch-isle", label: "Penmarch Isle" }, { href: "/locations/washington-beach", label: "Washington Beach" }] },
  { slug: "catalan-island", name: "Catalan Island", group: "Vice City islands", meta: "Island", summary: "An island on the Vice City map, south-east of Bayside and next to Vespucci Island and the Rialto Islands. The map also names Catalan Bay nearby." },
  { slug: "rialto-islands", name: "Rialto Islands and Starfish Island", group: "Vice City islands", meta: "Vice City", summary: "Ultra-wealthy island estates and the number one exotic car hunting ground in GTA VI, with 16+ rare-car pins, including Andrew Node's Thrax on Savile Circle. Also here: Dante's Vitello, Class Act Comet, Dolce Vita RSX, Royal Ruby Emerus, Paul Walker Tribute Penumbra on Vespucci Island, and the Principe Burnished Alvino superbike.", facts: [{ label: "Rare-car pins", value: "16+" }, { label: "Fastest car", value: "Andrew Node's Thrax, Savile Circle" }, { label: "Royal Ruby Emerus register", value: "$29,900" }], links: [{ href: "/guides/fastest-car-andrew-nodes-thrax", label: "Andrew Node's Thrax guide" }] },
  // San4San hideouts, read from the map cards and the minimap in our footage
  { slug: "la-perle-trap-house", name: "La Perle Trap House", group: "Gang hideouts", meta: "La Perle", pin: p("la-perle"), summary: "A San4San trap house in La Perle. The map card says San4San hang out in this La Perle house and move cocaine through it.", facts: [{ label: "Where", value: "La Perle, Vice City" }, { label: "Gang", value: "San4San" }, { label: "Security", value: "High" }, { label: "Take value", value: "$2,900 - $7,500 on the map card in our run" }, { label: "Map card", value: "It read All key valuables found, and Lucia's card offered Invite Jason" }], links: [{ href: "/locations/san4san-stash-house", label: "San4San Stash House" }, { href: "/locations/la-perle", label: "La Perle" }, { href: "/guides/gang-hideouts", label: "Raid gang hideouts" }] },
  { slug: "san4san-stash-house", name: "San4San Stash House", group: "Gang hideouts", meta: "La Perle", pin: p("la-perle"), summary: "A San4San hideout in La Perle. The minimap names it San4San Stash House as you reach the yard, and gang members fight you in the yard and inside.", facts: [{ label: "Where", value: "La Perle, Vice City" }, { label: "Gang", value: "San4San" }, { label: "Look for", value: "A Haitian flag over the front door" }, { label: "Picked up inside", value: "Weed, Cocaine, Zombix, Purple Drank, a Macizo Cigar and Adrenaline" }, { label: "Weapons we picked up", value: "W-10 SMG, KZ-59 Assault Rifle and Nipper .38 Pistol" }], links: [{ href: "/locations/la-perle-trap-house", label: "La Perle Trap House" }, { href: "/businesses/janjaks-garage", label: "Janjak's Garage" }, { href: "/weapons/wortham-w-10", label: "Wortham W-10" }, { href: "/weapons/kozlov-kz-59", label: "Kozlov KZ-59" }, { href: "/weapons/scorpio-nipper-38", label: "Scorpio Nipper .38" }] },
  // Mariana County
  { slug: "capri", name: "Capri", group: "Mariana County", meta: "Mariana County", pin: p("capri"), summary: "A rich town with Nola and Ferruccio Tucci formal wear and the Vela Rota Drive Garage." },
  { slug: "key-lento", name: "Key Lento", group: "Mariana County", meta: "Leonida Keys", image: "/images/footage/locations/key-lento.webp", pin: p("jasons-place"), summary: "The Leonida Keys town where Jason lives and where the story begins, with The Rusty Anchor bar, Kenton's dive business, and the year-round Christmas House on Sunset Drive. A November 25 survey lists 12 standout cars here, including the Spiderweb Coquette in a north Key Lento party-house garage (code 092319, or check the wall photo).", facts: [{ label: "Christmas House", value: "Sunset Drive, bay side" }, { label: "Standout cars", value: "12 in the November 25 survey" }], links: [{ href: "/guides/gta-6-christmas-house-snow", label: "Christmas House and snow guide" }] },
  { slug: "southwind", name: "Southwind", group: "Mariana County", meta: "Mariana County", pin: p("southwind"), summary: "A place in Mariana County with a Pay 'n' Spray." },
  { slug: "watson-bay", name: "Watson Bay", group: "Mariana County", meta: "Mariana County", image: "/images/footage/locations/watson-bay.webp", imageAlt: "An overhead sign for 82 East toward Watson Bay and Hamlet", pin: p("watson-bay"), summary: "Grassrivers town and home of the Paradise Garage, where the Ultimate Edition '67 Vapid Dominator Buggy is kept. Guns Aplenty! here sells the exclusive Fincredible Laird 350 sniper for $2,000.", facts: [{ label: "Unique sniper", value: "Fincredible Laird 350, $2,000" }] },
  { slug: "abismo-key", name: "Abismo Key", group: "Mariana County", meta: "Leonida Keys", pin: p("abismo-key"), summary: "A small key at the southern end of the Leonida Keys." },
  { slug: "bobcat-key", name: "Bobcat Key", group: "Mariana County", meta: "Leonida Keys", pin: p("bobcat-key"), summary: "A key in Mariana County with the Experimental Dome on its south curve." },
  // Leonard County
  { slug: "waning-sands", name: "Waning Sands", group: "Leonard County", meta: "Leonard County", pin: p("waning-sands"), summary: "A Leonard County town with This / That, Mid, Ferruccio Tucci and Alpha Sports shops." },
  { slug: "belville", name: "Belville", group: "Leonard County", meta: "Leonard County", pin: p("belville"), summary: "A town in southern Leonard County with the Persistence Road Garage and Tactical Outlet Guns." },
  { slug: "lake-leonida", name: "Lake Leonida", group: "Leonard County", meta: "Leonard County", pin: p("lake-leonida"), summary: "A lake in Leonard County and home of One-Eyed Willie's off-road mod shop." },
  // Lummox County
  { slug: "grayson", name: "Grayson", group: "Lummox County", meta: "Lummox County", summary: "A Lummox County town with a Pay 'n' Spray." },
  { slug: "millport", name: "Millport", group: "Lummox County", meta: "Lummox County", pin: p("millport"), summary: "A Lummox County town with a Pay 'n' Spray." },
  // Waters and landmarks
  { slug: "gambit-bay", name: "Gambit Bay", group: "Waters and landmarks", meta: "Fishing", pin: p("gambit-bay"), summary: "A bay known for fishing. The Ultimate Edition Shitzu Squalo is built for it." },
  { slug: "leonida-penitentiary", name: "Leonida Penitentiary", group: "Waters and landmarks", meta: "Prison", image: "/images/footage/locations/leonida-penitentiary.webp", summary: "The state prison where Lucia served time before the story begins." },
  { slug: "vercetti-estate", name: "The Vercetti Estate", group: "Waters and landmarks", meta: "Estate", summary: "A Vice City estate. The Ultimate Edition Hawk & Little Morgan revolvers come from it." },
  // Counties
  { slug: "vice-dale-county", name: "Vice-Dale County", group: "Counties", meta: "County", summary: "The county around Vice City, from Downtown and Ocean Beach out to Hamlet." },
  { slug: "mariana-county", name: "Mariana County", group: "Counties", meta: "County", summary: "Leonida's southern county, with the Leonida Keys, Key Lento, Capri and Watson Bay." },
  { slug: "leonard-county", name: "Leonard County", group: "Counties", meta: "County", summary: "The county north of Vice City, with Waning Sands, Belville and Lake Leonida." },
  { slug: "kelly-county", name: "Kelly County", group: "Counties", meta: "County", summary: "The county of Port Gellhorn and Ambrosia." },
  { slug: "lummox-county", name: "Lummox County", group: "Counties", meta: "County", summary: "Leonida's northern county, with Grayson, Millport and Mount Kalaga National Park." },
];

const businesses: ExtraEntry[] = [
  { slug: "starlet-motel", name: "Starlet Motel", group: "Motels and hotels", meta: "Kelly County", image: "/images/footage/properties/starlet-motel.webp", imageAlt: "The Starlet Motel sign beside the road, with the motel office behind it", pin: p("starlet-motel"), summary: "A motel on Historic Route 628, just east of Port Gellhorn. Jason and Lucia use it as a hideout in Chapter 2." },
  { slug: "allied-crystal-sugar-refinery", name: "Allied Crystal sugar refinery", group: "Industry", meta: "Ambrosia", image: "/images/sweep/businesses/allied-crystal-sugar-refinery.webp", imageAlt: "A sugar refinery complex with silos and smokestacks at sunset", pin: p("allied-crystal-sugar-refinery"), summary: "The sugar refinery that gives Ambrosia most of its jobs." },
  { slug: "delights", name: "Delights", group: "Bars and clubs", meta: "Port Gellhorn", image: "/images/footage/businesses/delights.webp", imageAlt: "The Delights Cabaret sign at night, with neon Girls signs and a marquee", pin: p("delights"), summary: "A strip club on Interstate 404 in Port Gellhorn." },
  { slug: "the-rusty-anchor", name: "The Rusty Anchor", group: "Bars and clubs", meta: "Key Lento", image: "/images/footage/businesses/the-rusty-anchor.webp", imageAlt: "Inside The Rusty Anchor, with a band on stage and the name on the backdrop", pin: p("the-rusty-anchor"), summary: "A bar in Key Lento that you can walk into." },
  { slug: "vyb-club", name: "VYB Club", group: "Bars and clubs", meta: "Ocean Beach", image: "/images/sweep/businesses/vyb-club.webp", imageAlt: "A neon-lit club entrance on a wet Ocean Beach street at dusk", pin: p("y-hotel"), summary: "A club in Ocean Beach, near the Y Hotel." },
  { slug: "gellhorn-raceway", name: "Gellhorn Raceway", group: "Race venues", meta: "Racing", image: "/images/sweep/businesses/gellhorn-raceway.webp", imageAlt: "A dirt oval raceway with a control tower and palm trees at sunset", summary: "A race venue. Ten wins across it, Thrillbilly Mud Club and Boone Speedway unlock the Repair Vehicle cheat.", links: [{ href: "/cheats#repair-vehicle", label: "Repair Vehicle cheat" }] },
  { slug: "thrillbilly-mud-club", name: "Thrillbilly Mud Club", group: "Race venues", meta: "Mud racing", image: "/images/sweep/businesses/thrillbilly-mud-club.webp", imageAlt: "A muddy off-road track with tire ruts and palms at sunset", summary: "A mud racing venue. Its wins count toward the Repair Vehicle cheat.", links: [{ href: "/cheats#repair-vehicle", label: "Repair Vehicle cheat" }] },
  { slug: "boone-speedway", name: "Boone Speedway", group: "Race venues", meta: "Racing", image: "/images/sweep/businesses/boone-speedway.webp", imageAlt: "An empty oval speedway with grandstands and a sunset skyline", summary: "A speedway. Its wins count toward the Repair Vehicle cheat.", links: [{ href: "/cheats#repair-vehicle", label: "Repair Vehicle cheat" }] },
  { slug: "fleeca", name: "Fleeca", group: "Chains", meta: "Bank", image: "/images/footage/brands/fleeca.webp", imageAlt: "A Fleeca Bank teller counter, with FLEECA BANK lettering on the green wall", summary: "A bank chain. Its branches pay far more than small stores when robbed." },
  { slug: "pay-n-spray", name: "Pay 'n' Spray", group: "Chains", meta: "19 shops", image: "/images/sweep/businesses/pay-n-spray.webp", imageAlt: "A teal sports car parked in a Pay 'n' Spray garage bay at sunset", summary: "Repaint your car to lose the cops, or sell older cars here.", links: [{ href: "/where-to-find/pay-n-spray", label: "All 19 Pay 'n' Spray shops" }] },
  { slug: "janjaks-garage", name: "Janjak's Garage", group: "Garages and workshops", meta: "La Perle", image: "/images/footage/businesses/janjaks-garage.webp", imageAlt: "The front office wall at Janjak's Garage, with Automobile Parts and Service and Break Repair & Service signs, a window, notices and a Haitian flag over the door", pin: p("la-perle"), summary: "A San4San garage in La Perle. Its signs read Automobile Parts and Service and Break Repair & Service, and a Haitian flag hangs over the office door.", facts: [{ label: "Where", value: "La Perle, Vice City" }, { label: "Gang", value: "San4San, named on screen while you are inside" }, { label: "Notices", value: "Full payment must be made, no excuses, no exceptions. All used tire sales are final." }, { label: "Tire room", value: "Terada Tires and T-East signs, with stacks of tires" }, { label: "Safe", value: "A keypad safe in the back office. In our run it gave $3,882 and $1,517 in cash. Code in the safe codes guide." }, { label: "In the yard", value: "A Vapid Stanier G2 taxi was parked in the lot in our run" }], links: [{ href: "/brands/terada-tires", label: "Terada Tires" }, { href: "/guides/safe-codes", label: "Safe codes" }, { href: "/vehicles/vapid-stanier-g2-taxi", label: "Vapid Stanier G2" }, { href: "/locations/la-perle", label: "La Perle" }, { href: "/locations/san4san-stash-house", label: "San4San Stash House" }] },
  { slug: "watkins-auto-parts", name: "Watkins Auto Parts", group: "Chains", meta: "Port Gellhorn", image: "/images/footage/businesses/watkins-auto-parts.webp", imageAlt: "The Watkins Auto Parts building, with a van parked at the open garage door", pin: p("pay-n-spray-port-gellhorn"), summary: "A Port Gellhorn auto parts shop with a Pay 'n' Spray." },
];

/** Tattoo studios: 10 plus Electric Fang (already on /stores). */
const tattoo: [string, string, string, string, string?][] = [
  ["The Inked Mermaid", "Key Lento", "Mariana County", "American Traditional"],
  ["Layin' Ink", "Hamlet", "Vice-Dale County", "Black & Gray"],
  ["Dominion Ink", "Vice City", "Vice-Dale County", "Anime"],
  ["Hyper Ink", "Vice City", "Vice-Dale County", "Illustrative"],
  ["Cross My Heart Tattoos", "Vice City", "Vice-Dale County", "New School", "cross-my-heart"],
  ["Inkomplete Tattoo Co.", "Vice City", "Vice-Dale County", "Old School"],
  ["Twa Ponya Tattoo", "Vice City", "Vice-Dale County", "Neo-Traditional"],
  ["Black Spot Tattoo", "Vice Beach", "Vice-Dale County", "Geometric & Blackwork"],
  ["Blood Sugar Tattoo", "Ambrosia", "Kelly County", "Lettering"],
  ["Freedom Tattoo", "Port Gellhorn", "Kelly County", "Stick & Poke"],
];

export function extraSlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’'!.]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const areaPin: Record<string, string> = {
  "Key Lento": p("leonida-keys"),
  Hamlet: p("hamlet"),
  Ambrosia: p("ambrosia"),
  "Port Gellhorn": p("port-gellhorn"),
};

/** Already on /stores; skip their where-to-find twins. */
const ON_STORES = /^(stock 305|sara.s unisex salon|rideout customs|one-eyed willie|electric fang)/i;

function whereStores(topicSlug: string, group: string, meta: string): ExtraEntry[] {
  const topic = whereToFindTopics.find((item) => item.slug === topicSlug);
  if (!topic) return [];
  return wherePlaces(topic)
    .filter((place) => !ON_STORES.test(place.name))
    .map((place) => ({
      slug: `${topicSlug}-${place.slug}`,
      name: topicSlug === "pay-n-spray" ? `Pay 'n' Spray ${place.name}` : place.name,
      group,
      meta: [meta, place.area && place.area !== place.name ? place.area : undefined].filter(Boolean).join(" · "),
      price: place.price,
      pin: place.pin ?? place.areaPin,
      summary: "",
      href: `/where-to-find/${topicSlug}/${place.slug}`,
    }));
}

const tattooPhotos: Record<string, { image: string; imageAlt: string }> = {
  "the-inked-mermaid": {
    image: "/images/sweep/stores/the-inked-mermaid.webp",
    imageAlt: "A beach tattoo studio with a mermaid mural, flash art, and the ocean outside",
  },
  "layin-ink": {
    image: "/images/sweep/stores/layin-ink.webp",
    imageAlt: "A dark tattoo studio with a black chair, flash sheets, and a window with blinds",
  },
  "dominion-ink": {
    image: "/images/sweep/stores/dominion-ink.webp",
    imageAlt: "A neon tattoo studio with pink and blue murals and two tattoo chairs",
  },
  "hyper-ink": {
    image: "/images/sweep/stores/hyper-ink.webp",
    imageAlt: "A tattoo studio with illustrated wall art, a leather chair, and a city window",
  },
  "cross-my-heart": {
    image: "/images/sweep/stores/cross-my-heart.webp",
    imageAlt: "A pink-lit tattoo studio with mural walls, a chair, and a neon heart sign",
  },
  "inkomplete-tattoo-co": {
    image: "/images/sweep/stores/inkomplete-tattoo-co.webp",
    imageAlt: "A tattoo studio with flash-covered walls, a chair, and a magenta neon strip",
  },
  "twa-ponya-tattoo": {
    image: "/images/sweep/stores/twa-ponya-tattoo.webp",
    imageAlt: "A tattoo studio with purple curtains, framed flash, and a black chair",
  },
  "black-spot-tattoo": {
    image: "/images/sweep/stores/black-spot-tattoo.webp",
    imageAlt: "A bright tattoo studio with a black chair, framed geometric flash, and a street window",
  },
  "blood-sugar-tattoo": {
    image: "/images/sweep/stores/blood-sugar-tattoo.webp",
    imageAlt: "A dim tattoo studio with a leather chair, flash art, and an open door to the street",
  },
  "freedom-tattoo": {
    image: "/images/sweep/stores/freedom-tattoo.webp",
    imageAlt: "A rustic tattoo studio with flash-covered walls, a chair, and a rainy window",
  },
};

const stores: ExtraEntry[] = [
  ...tattoo.map(([name, area, county, style, slug]) => {
    const id = slug ?? extraSlug(name);
    const photo = tattooPhotos[id];
    return {
      slug: id,
      name,
      group: "Tattoo studios",
      meta: `${style} · ${area}`,
      pin: areaPin[area],
      image: photo?.image,
      imageAlt: photo?.imageAlt,
      summary: `A tattoo studio in ${area}, ${county}. Its style is ${style}.`,
      facts: [
        { label: "Style", value: style },
        { label: "Where", value: `${area}, ${county}` },
      ],
    };
  }),
  {
    slug: "uncle-jacks-liquor",
    name: "Uncle Jack's Liquor",
    group: "Other shops",
    meta: "Port Gellhorn",
    pin: p("uncle-jacks-liquor"),
    image: "/images/sweep/stores/uncle-jacks-liquor.webp",
    imageAlt: "A liquor store interior with bottle shelves, a cooler, and neon signs",
    summary: "A liquor store in Port Gellhorn.",
  },
  ...whereStores("clothing-stores", "Clothing stores", "Clothes"),
  ...whereStores("hair-salons", "Hair salons and barbers", "Hair"),
  ...ammuStores.map((store) => ({
    slug: `ammu-${store.slug}`,
    name: store.name,
    group: "Gun stores",
    meta: `${store.inventory} · ${store.area}`,
    pin: undefined,
    summary: "",
    href: `/ammu-nation-locations/${store.slug}`,
  })),
  ...whereStores("mod-shops", "Mod shops", "Mods"),
  ...whereStores("pay-n-spray", "Pay 'n' Spray", "Repaint"),
];

const characters: ExtraEntry[] = [
  { slug: "lori", name: "Lori", group: "Story characters", meta: "Leonida Keys", image: "/images/footage/characters/lori.webp", summary: "Brian Heder's third wife. She helps run his boat yard in the Keys and is known for her sangria.", links: [{ href: "/characters/brian-heder", label: "Brian Heder" }] },
  { slug: "kenton-rees", name: "Kenton Rees", group: "Story characters", meta: "Treasure diving", image: "/images/footage/characters/kenton-rees.webp", summary: "An old friend of Brian who runs a scuba boat business in Key Lento. He sends Jason on treasure dives.", links: [{ href: "/guides/make-money-fast#chapter-1", label: "Treasure diving for Kenton" }] },
  { slug: "moses-watkins", name: "Moses Watkins", group: "Story characters", meta: "Car fence · Port Gellhorn", image: "/images/footage/characters/moses-watkins.webp", imageAlt: "Moses Watkins in a garage, facing the camera, with stacked tires behind him", summary: "A Port Gellhorn car fence you meet in Chapter 2. He gives you the tools to steal mid-range cars and buys them.", links: [{ href: "/guides/make-money-fast#chapter-2", label: "Sell cars to Moses" }] },
  { slug: "dunk-porter", name: "Dunk Porter", group: "Story characters", meta: "Fence", image: "/images/sweep/characters/dunk-porter.webp", imageAlt: "A dark alley storefront with neon signs and a wet street at night", summary: "A Chapter 2 contact who buys drugs, jewelry and marked bills." },
  { slug: "yasmani-cabrera", name: "Yasmani Cabrera", group: "Story characters", meta: "Fence · Jewelry", image: "/images/sweep/characters/yasmani-cabrera.webp", imageAlt: "A jewelry display case with gold pieces and a city skyline at dusk", summary: "Your jewelry buyer from early Chapter 3. He sends tips on stores to rob.", links: [{ href: "/guides/make-money-fast#chapter-3-jewelry", label: "Rob jewelry stores" }] },
  { slug: "randy-kozlov", name: "Randy Kozlov", group: "Story characters", meta: "Car fence · Vice City", image: "/images/sweep/characters/randy-kozlov.webp", imageAlt: "Three sports cars parked in a dark garage with palm trees outside", summary: "A car fence in western Vice City from mid Chapter 3. He wants high-end cars and pays more for clean ones.", links: [{ href: "/guides/make-money-fast#chapter-3-cars-banks", label: "Randy's wish list" }] },
  { slug: "wyman", name: "Wyman", group: "Ultimate Edition", meta: "Car collector", image: "/images/sweep/characters/wyman.webp", imageAlt: "A dusty barn garage with a covered classic car and workshop tools", summary: "A car collector who asks you to find and restore abandoned classic cars. Ultimate Edition only.", links: [{ href: "/where-to-find/garages/paradise-garage", label: "Paradise Garage" }, { href: "/guides/hidden-cars#wyman", label: "Wyman car locations" }] },
];

const chain = (name: string, kind: string, where: string): ExtraEntry => ({
  slug: extraSlug(name),
  name,
  group: "Clothing chains",
  meta: kind,
  summary: `A ${kind.toLowerCase()} clothing chain. Shops in ${where}.`,
  facts: [{ label: "Shops in", value: where }],
  links: [{ href: "/where-to-find/clothing-stores", label: "All clothing stores" }],
});

const brands: ExtraEntry[] = [
  chain("Slinger", "Streetwear", "Southside, Peacock Bay, Tequesta, Downtown, Decor District and Ocean Beach"),
  chain("This / That", "Streetwear", "Decor District, Ocean Beach and Waning Sands"),
  chain("Mid", "Streetwear", "Ocean Beach and Waning Sands"),
  chain("Suburban", "Streetwear", "Vice-Dale County"),
  chain("Urban Legendz", "Streetwear", "Vice-Dale County"),
  chain("Drip Drops", "Streetwear", "Vice-Dale County"),
  chain("Alpha Sports", "Sportswear", "Downtown, Ocean Beach and Waning Sands"),
  chain("Endzone", "Sportswear", "Downtown, Ocean Beach and Washington Beach"),
  { ...chain("Eris", "Sportswear", "Vice-Dale County"), image: "/images/footage/brands/eris.webp" },
  chain("Nola", "Formal", "Capri, Peacock Bay, Ocean Beach and Decor District"),
  chain("Ferruccio Tucci", "Formal", "Capri, Ocean Beach, Decor District and Waning Sands"),
  { slug: "terada-tires", name: "Terada Tires", group: "Tire brands", meta: "Tires", image: "/images/footage/brands/terada-tires.webp", imageAlt: "A red and white Terada Tires sign and a T-East sign above stacks of tires in the tire room at Janjak's Garage", summary: "A tire brand. Its red and white sign hangs in the tire room at Janjak's Garage in La Perle, beside a T-East sign.", links: [{ href: "/businesses/janjaks-garage", label: "Janjak's Garage" }] },
  { slug: "ammu-nation", name: "Ammu-Nation", group: "Store chains", meta: "24 gun stores", image: "/images/footage/brands/ammu-nation.webp", summary: "Leonida's gun store chain, with 24 branches across five counties.", links: [{ href: "/ammu-nation-locations", label: "All 24 stores" }] },
  { slug: "pay-n-spray", name: "Pay 'n' Spray", group: "Store chains", meta: "19 shops", summary: "The repaint chain. Lose the cops or sell older cars.", links: [{ href: "/where-to-find/pay-n-spray", label: "All 19 shops" }] },
  { slug: "fleeca", name: "Fleeca", group: "Store chains", meta: "Bank", image: "/images/footage/brands/fleeca.webp", imageAlt: "A Fleeca Bank teller counter, with FLEECA BANK lettering on the green wall", summary: "Leonida's bank chain." },
];

const clothing: ExtraEntry[] = [
  { slug: "streetwear", name: "Streetwear", group: "Styles", meta: "17 stores", image: "/images/official/editions/ultimate_edition_stock_305_02.webp", summary: "Casual and street clothes from Slinger, This / That, Mid, Suburban, Urban Legendz, Drip Drops and Stock 305.", facts: [{ label: "Stores", value: "17 casual & street stores: 6 Slinger, 4 This / That, 3 Mid, plus Suburban, Urban Legendz, Drip Drops and Stock 305 (Ultimate Edition)" }, { label: "Tip", value: "Shops of the same brand sell the same clothes, so one visit per brand is enough" }], links: [{ href: "/where-to-find/clothing-stores", label: "Where to buy" }] },
  { slug: "sportswear", name: "Sportswear", group: "Styles", meta: "Alpha Sports, Endzone, Eris", image: "/images/official/frames/gym-workout.webp", summary: "Sports clothes from Alpha Sports, Endzone and Eris.", facts: [{ label: "Stores", value: "11 sportswear stores: 6 Alpha Sports, 4 Endzone and 1 Eris" }], links: [{ href: "/where-to-find/clothing-stores", label: "Where to buy" }] },
  { slug: "formal-wear", name: "Formal wear", group: "Styles", meta: "Nola, Ferruccio Tucci", image: "/images/official/editions/vintage_vice_city_pack_exclusive_looks_01.webp", summary: "Suits and dresses from Nola and Ferruccio Tucci.", facts: [{ label: "Stores", value: "10 formal stores: 5 Nola and 5 Ferruccio Tucci, in Capri, Peacock Bay, Ocean Beach, Decor District and Waning Sands" }], links: [{ href: "/where-to-find/clothing-stores", label: "Where to buy" }] },
  { slug: "souvenirs-and-swimwear", name: "Souvenirs and swimwear", group: "Styles", meta: "24 shops", image: "/images/official/media/screenshots-places-vice-city-vice-city-05.webp", summary: "Tourist tees and swimwear from 24 beach and gift shops, such as The Wonder Whale and De'luge Swimwear.", facts: [{ label: "Stores", value: "24 souvenir and swimwear shops: 5 in Mariana County and 19 in Vice-Dale County" }, { label: "Ultimate Edition", value: "The Wonder Whale in Key Lento sells the Goodtime Gear pieces from Chapter 1" }], links: [{ href: "/where-to-find/clothing-stores", label: "Where to buy" }] },
  { slug: "thrift-clothes", name: "Thrift clothes", group: "Styles", meta: "5 thrift stores", price: "From $7", image: "/images/sweep/clothing/thrift-clothes.webp", imageAlt: "A sunlit thrift shop with clothing racks, plants, and a ceiling fan", summary: "Second-hand clothes from Nifty Threads Island Wear, Hamlet Thrift, Aline's Thrift Store, Dr Froogal and Bargain World. The cheapest clothes in the game.", facts: [{ label: "Stores", value: "Nifty Threads Island Wear (Mariana County), Hamlet Thrift, Aline's Thrift Store, Dr Froogal (Vice-Dale County) and Bargain World (Kelly County)" }, { label: "Prices", value: "Bargain World pieces cost about $7 to $35, and a full outfit off its Bargains rack about $9" }], links: [{ href: "/clothing/bargain-world-thrift-clothes", label: "Bargain World prices" }, { href: "/where-to-find/clothing-stores", label: "Where to buy" }] },
  { slug: "haircuts", name: "Haircuts", group: "Styles", meta: "18 salons", price: "$52 to $95", image: "/images/official/editions/ultimate_edition_saras_salon_02.webp", summary: "Change your hair at 18 salons and barbers across Leonida.", facts: [{ label: "Prices seen", value: "Cuts at Pearl House in Port Gellhorn cost $52 to $95" }, { label: "Menu", value: "Hairstyle, Hair Color and Makeup tabs, with a preview before you pay" }], links: [{ href: "/clothing/pearl-house-hairstyles", label: "Pearl House prices" }, { href: "/where-to-find/hair-salons", label: "All salons" }] },
  { slug: "tattoos", name: "Tattoos", group: "Styles", meta: "11 studios", image: "/images/official/editions/ultimate_edition_electric_fang_01.webp", summary: "Eleven tattoo studios, each with its own style, from American Traditional to Anime.", links: [{ href: "/stores#tattoo-studios", label: "All tattoo studios" }] },
];

const animal = (name: string, group: "Land" | "Sea" | "Birds", image?: string): ExtraEntry => ({
  slug: extraSlug(name),
  name,
  group,
  meta: group === "Birds" ? "Bird" : group,
  image,
  summary:
    group === "Sea"
      ? "A sea animal found in the waters around Leonida."
      : group === "Birds"
        ? "A bird you can spot across Leonida."
        : "A land animal you can find in Leonida.",
});

const animals: ExtraEntry[] = [
  animal("Nine-banded armadillo", "Land"),
  animal("Black bear", "Land"),
  animal("Raccoon", "Land"),
  animal("Snake", "Land", "/images/official/media/screenshots-places-grassrivers-grassrivers-07.webp"),
  animal("Cow", "Land"),
  animal("Frog", "Land"),
  animal("Shark", "Sea", "/images/footage/animals/shark.webp"),
  animal("Whale", "Sea"),
  animal("Manta ray", "Sea"),
  animal("Jellyfish", "Sea"),
  animal("Eel", "Sea", "/images/official/media/screenshots-places-leonida-keys-leonida-keys-04.webp"),
  animal("Lionfish", "Sea", "/images/official/media/screenshots-places-leonida-keys-leonida-keys-07.webp"),
  animal("Seagull", "Birds"),
  animal("Pigeon", "Birds"),
  animal("Duck", "Birds"),
  animal("Whooping crane", "Birds"),
];

const activities: ExtraEntry[] = [
  { slug: "street-races", name: "Street races", group: "More things to do", meta: "40 races", image: "/images/sweep/activities/street-races.webp", imageAlt: "Two sports cars racing down a wet neon Vice City street at sunset", summary: "There are 40 races in 6 groups, open from Chapter 1. Win for prize money.", links: [{ href: "/guides/make-money-fast#chapter-1", label: "Race prize money" }] },
  { slug: "treasure-diving", name: "Treasure diving", group: "More things to do", meta: "Key Lento", image: "/images/footage/activities/treasure-diving.webp", pin: p("activity-scuba-leonida-keys"), summary: "Dive at shipwrecks off Key Lento for Kenton and sell what you find.", links: [{ href: "/guides/make-money-fast#chapter-1", label: "Treasure diving for Kenton" }] },
  { slug: "dates", name: "Dates", group: "More things to do", meta: "With your partner", image: "/images/sweep/activities/dates.webp", imageAlt: "A rooftop table with drinks overlooking the Vice City skyline at sunset", summary: "Take your partner to bars, diners, coffee shops and rooftop restaurants." },
  { slug: "stealing-cars-to-sell", name: "Stealing cars to sell", group: "More things to do", meta: "Moses and Randy", image: "/images/footage/money-methods/sell-cars-to-moses.webp", imageAlt: "Moses standing in a garage doorway beside a prompt to sell a Shifter", summary: "Steal cars on order and sell them to Moses or Randy, or sell older cars at a Pay 'n' Spray.", links: [{ href: "/guides/make-money-fast#chapter-2", label: "Sell cars to Moses" }] },
];

export const extras: Record<ExtraCategory, ExtraEntry[]> = {
  locations,
  businesses,
  stores,
  characters,
  brands,
  clothing,
  animals,
  activities,
};

/** Entries that get their own /<category>/<slug> page. */
export function extraPages(category: ExtraCategory) {
  return extras[category].filter((entry) => !entry.href);
}

export function findExtra(category: ExtraCategory, slug: string) {
  return extraPages(category).find((entry) => entry.slug === slug);
}

export function extraGroups(category: ExtraCategory) {
  const groups: { name: string; list: ExtraEntry[] }[] = [];
  for (const entry of extras[category]) {
    let group = groups.find((item) => item.name === entry.group);
    if (!group) {
      group = { name: entry.group, list: [] };
      groups.push(group);
    }
    group.list.push(entry);
  }
  return groups;
}
