/**
 * Collectible hubs for content batch 18.
 * Spread into collectibleGuides in collectible-guides.ts. No per-item pages.
 */
import type { CollectibleGuide } from "./collectible-guides";
import {
  burgLabSources,
  magazineStyleSources,
  magazineTattooSources,
  targetDeckSources,
} from "./batch18-sources";

const sibling = [
  { href: "/collectibles/magazine-tattoos", label: "Magazine tattoos" },
  { href: "/collectibles/magazine-styles", label: "Magazine styles" },
  { href: "/collectibles/target-decks", label: "Bret's Target Decks" },
  { href: "/collectibles/burg-underwater-labs", label: "BURG underwater labs" },
];

export const batch18CollectibleGuides: CollectibleGuide[] = [
  {
    slug: "magazine-tattoos",
    title: "Magazine tattoos",
    heading: "All 17 magazine tattoos",
    metaTitle: "GTA 6 Magazine Tattoos – All 17 Locations",
    metaDescription:
      "All 17 GTA 6 magazine tattoos, where to scan each one with WAiNK, the county split, and how they count toward the 70 of 79 Discovered Styles for 100%. Unofficial.",
    line: "17 tattoo magazines. Scan them with WAiNK.",
    intro:
      "Seventeen tattoo magazines are hidden around Leonida, and you scan each cover with the WAiNK app instead of picking it up. A scan unlocks new tattoos at the tattoo studios for both Jason and Lucia, and a studio's Magazine Styles section shows the ones you already have. These magazines are one of four Discovered Styles groups, and 100% only needs any 70 of the 79 looks on that list.",
    quick: [
      { label: "Magazines", value: "17" },
      { label: "By county", value: "Mariana 1, Kelly 7, Vice-Dale 3, Leonard 0, Lummox 6" },
      { label: "Unlocks", value: "Tattoos for Jason and Lucia" },
      { label: "For 100%", value: "Any 70 of 79 Discovered Styles" },
      { label: "Track them", value: "Progress > Collections > Exploration > Discovered Styles" },
    ],
    tips: [
      { label: "How to scan", value: "Hold Up on the D-pad to open WAiNK, then scan the cover. Don't pick the magazine up" },
      { label: "Both characters", value: "One scan adds the tattoo for Jason and for Lucia" },
      {
        label: "Names",
        value: "Sources differ on two titles: Circle of Hell Skull is also called Circles of Hell, and Home Sweet Home is also called Home Street Home",
      },
      { label: "Leonard County", value: "None of the 17 tattoo magazines are in Leonard County" },
    ],
    groups: [
      {
        heading: "Mariana County",
        itemPages: false,
        items: [
          {
            slug: "the-freedom-raft",
            name: "The Freedom Raft",
            value: "Mariana",
            line: "On the right as you land at the abandoned festival beach on the north edge of the Permit Keys, which is also a WAiNK curiosity spot.",
            facts: [{ label: "County", value: "Mariana" }],
            pin: "confirmed:leonida-keys",
          },
        ],
      },
      {
        heading: "Kelly County",
        itemPages: false,
        items: [
          {
            slug: "glide-or-die-hovercraft",
            name: "Glide or Die Hovercraft",
            value: "Kelly",
            line: "By the deck chairs and cooler at a crashed hovercraft on a lone island south-east of Borrachero Sound.",
            facts: [{ label: "County", value: "Kelly" }],
          },
          {
            slug: "circle-of-hell-skull",
            name: "Circle of Hell Skull",
            value: "Kelly",
            line: "On the side of a house near the northern gang robbery spot, where you can hear metal music, and sources differ on the name (Circles of Hell).",
            facts: [
              { label: "County", value: "Kelly" },
              { label: "Also called", value: "Circles of Hell" },
            ],
          },
          {
            slug: "home-sweet-home",
            name: "Home Sweet Home",
            value: "Kelly",
            line: "Outside a trailer on Butternut Road, between Port Gellhorn and the Starlet Motel, and sources differ on the name (Home Street Home).",
            facts: [
              { label: "County", value: "Kelly" },
              { label: "Also called", value: "Home Street Home" },
            ],
            pin: "confirmed:port-gellhorn",
          },
          {
            slug: "bridge-to-enlightenment",
            name: "Bridge to Enlightenment",
            value: "Kelly",
            line: "Under the wooden bridge by the yellow tent, on the north-east road out of the Starlet Motel.",
            facts: [{ label: "County", value: "Kelly" }],
            pin: "confirmed:starlet-motel",
          },
          {
            slug: "teed-off-dino",
            name: "Tee'd Off Dino",
            value: "Kelly",
            line: "On the stone tables behind the main building at Dino Golf.",
            facts: [{ label: "County", value: "Kelly" }],
          },
          {
            slug: "the-tower-tarot",
            name: "The Tower Tarot",
            value: "Kelly",
            line: "Inside Hoffman Observatory on Moonstone Highway, after you climb the van and the metal steps and drop in through the top opening.",
            facts: [{ label: "County", value: "Kelly" }],
          },
          {
            slug: "men-from-mars",
            name: "Men From Mars & Women From Venus",
            value: "Kelly",
            line: "In the yard by the patio chairs at the Spaceship House, the one with the UFO roof, on Cedar Street in Ambrosia.",
            facts: [{ label: "County", value: "Kelly" }],
            pin: "confirmed:ambrosia",
          },
        ],
      },
      {
        heading: "Vice-Dale County",
        itemPages: false,
        items: [
          {
            slug: "backyard-wrestling-belt",
            name: "Backyard Wrestling Belt & Luchadora",
            value: "Vice-Dale",
            line: "On the sofa in front of the sign at the BAM backyard wrestling ring in central Hamlet.",
            facts: [{ label: "County", value: "Vice-Dale" }],
            pin: "confirmed:hamlet",
          },
          {
            slug: "humanatee",
            name: "Humanatee & Seductive Mermaid",
            value: "Vice-Dale",
            line: "In the side storage room of a storage building in eastern Catalan Key.",
            facts: [{ label: "County", value: "Vice-Dale" }],
          },
          {
            slug: "vice-city-monster-sculpture",
            name: "Vice City Monster Sculpture",
            value: "Vice-Dale",
            line: "By a broken chair at the Neptune statue under the Dominoe Street bridge, between Washington Island and Flamingo Island.",
            facts: [{ label: "County", value: "Vice-Dale" }],
            pin: "confirmed:washington-beach",
          },
        ],
      },
      {
        heading: "Lummox County",
        itemPages: false,
        items: [
          {
            slug: "fairyland-forest-gnome",
            name: "Fairyland Forest Gnome",
            value: "Lummox",
            line: "On the roof of an abandoned trailer with a blue chair on top, at a sharp S-bend on SR-73.",
            facts: [{ label: "County", value: "Lummox" }],
          },
          {
            slug: "zombie-deer",
            name: "Zombie Deer",
            value: "Lummox",
            line: "Inside the Benson Real Estate office in Grayson, which only opens after the Pet Sematary mystery.",
            facts: [{ label: "County", value: "Lummox" }],
          },
          {
            slug: "beached-cargo",
            name: "Beached Cargo",
            value: "Lummox",
            line: "Inside one of the blue containers on the beach at the wreck of the Meerwunder, on the north tip of the south-east Featherstone island, and you need a boat.",
            facts: [{ label: "County", value: "Lummox" }],
          },
          {
            slug: "wandering-cowboy",
            name: "Wandering Cowboy & Wandering Cowgirl",
            value: "Lummox",
            line: "In the church in Bonanza, behind a wooden barrier you blow up with an explosive.",
            facts: [{ label: "County", value: "Lummox" }],
          },
          {
            slug: "graffiti-point",
            name: "Graffiti Point",
            value: "Lummox",
            line: "In the top room of the ranger tower in Mount Kalaga National Park.",
            facts: [{ label: "County", value: "Lummox" }],
            pin: "confirmed:mount-kalaga-national-park",
          },
          {
            slug: "even-death-cant-part-us",
            name: "Even Death Can't Part Us & One Life One Love",
            value: "Lummox",
            line: "At Lover's Rock camp, the red tent on the Mount Kalaga National Park trail off Forest Mill Road.",
            facts: [{ label: "County", value: "Lummox" }],
            pin: "confirmed:mount-kalaga-national-park",
          },
        ],
      },
    ],
    mapLinks: [
      { pin: "confirmed:leonida-keys", label: "Leonida Keys" },
      { pin: "confirmed:port-gellhorn", label: "Port Gellhorn" },
      { pin: "confirmed:starlet-motel", label: "Starlet Motel" },
      { pin: "confirmed:ambrosia", label: "Ambrosia" },
      { pin: "confirmed:hamlet", label: "Hamlet" },
      { pin: "confirmed:washington-beach", label: "Washington Beach" },
      { pin: "confirmed:mount-kalaga-national-park", label: "Mount Kalaga" },
    ],
    related: [
      { href: "/collectibles/magazine-styles", label: "Magazine styles" },
      { href: "/guides/clothing-hair-tattoos#styles", label: "Discovered styles" },
      { href: "/collectibles/luxury-watches", label: "Luxury watches" },
      { href: "/guides/permanent-stat-upgrades", label: "Permanent stat upgrades" },
      { href: "/collectibles/magazines-books-comics", label: "Magazines, books and comics" },
      { href: "/collectibles/waink-locations", label: "WAiNK locations" },
      { href: "/guides/100-percent-completion", label: "100% checklist" },
      { href: "/collectibles/target-decks", label: "Bret's Target Decks" },
      { href: "/collectibles/burg-underwater-labs", label: "BURG underwater labs" },
      { href: "/collectibles", label: "All collectibles" },
    ],
    faqs: [
      {
        question: "How many magazine tattoos are in GTA 6?",
        answer:
          "17. Scan each one with WAiNK. By county that is Mariana 1, Kelly 7, Vice-Dale 3, Leonard 0 and Lummox 6. A tattoo studio's Magazine Styles section shows which ones you already have.",
        sources: magazineTattooSources,
      },
      {
        question: "Do magazine tattoos count toward 100% in GTA 6?",
        answer:
          "They are part of Discovered Styles. That list is 13 Jason styles, 15 Lucia styles, 17 tattoo magazines and 34 luxury watches, 79 in total. 100% needs any 70 of the 79. Track them under Progress > Collections > Exploration > Discovered Styles.",
        sources: magazineTattooSources,
      },
      {
        question: "Who can use a tattoo from a magazine in GTA 6?",
        answer:
          "Both Jason and Lucia. Scanning the magazine unlocks the new tattoos at tattoo studios for each of them.",
        sources: magazineTattooSources,
      },
      {
        question: "Why do two tattoo magazine names not match?",
        answer:
          "Sources differ. Circle of Hell Skull is also listed as Circles of Hell, and Home Sweet Home is also listed as Home Street Home. The spots are the house near the northern gang robbery, and the trailer on Butternut Road between Port Gellhorn and the Starlet Motel.",
        sources: magazineTattooSources,
      },
    ],
    sources: magazineTattooSources,
  },
  {
    slug: "magazine-styles",
    title: "Magazine styles",
    heading: "Jason and Lucia magazine styles",
    metaTitle: "GTA 6 Magazine Styles – Jason 13 and Lucia 15",
    metaDescription:
      "All 13 Jason and 15 Lucia GTA 6 magazine styles, where to scan each one with WAiNK, how the looks show up at Hair & Beauty Salons, and the 70 of 79 rule for 100%. Unofficial.",
    line: "13 styles for Jason, 15 for Lucia. Scan the magazines.",
    intro:
      "Style magazines are scanned with the WAiNK app, and they are separate from the magazines, books and comics you pick up and read. Jason's scans unlock hairstyles and facial hair, Lucia's unlock hairstyles and makeup, and the new looks then show up at Hair & Beauty Salons. With the 17 tattoo magazines and 34 luxury watches, Discovered Styles comes to 79, and 100% needs any 70.",
    quick: [
      { label: "Jason", value: "13 (Mariana 4, Vice-Dale 8, Kelly 1)" },
      { label: "Lucia", value: "15 (Mariana 3, Vice-Dale 9, Leonard 1, Kelly 2)" },
      { label: "Shows up at", value: "Hair & Beauty Salons" },
      { label: "For 100%", value: "Any 70 of 79 Discovered Styles" },
      { label: "Track them", value: "Progress > Collections > Exploration > Discovered Styles" },
    ],
    tips: [
      { label: "How to scan", value: "Hold Up on the D-pad to open WAiNK and scan the cover. These are not the readable magazines" },
      { label: "What unlocks", value: "Jason gets hairstyles and facial hair. Lucia gets hairstyles and makeup" },
      {
        label: "One name",
        value: "Sources differ on Sunset Blush: another guide lists that makeup as Sunset Beach. The house is on Sunset Drive near Donnie's trailer",
      },
      {
        label: "Watches",
        value: "31 of the 34 luxury watch spots are confirmed on the luxury watches page, and you wear them from the wardrobe at home under Accessories",
      },
    ],
    groups: [
      {
        heading: "Jason (13)",
        itemPages: false,
        items: [
          {
            slug: "square-goatee",
            name: "Square Goatee",
            value: "Facial hair",
            line: "On the bed in the small wooden house across from The Rusty Anchor on Key Lento.",
            facts: [{ label: "Unlocks", value: "Facial hair" }],
            pin: "confirmed:the-rusty-anchor",
          },
          {
            slug: "red-braided-cornrows-topknot",
            name: "Red-Braided Cornrows Topknot",
            value: "Hair",
            line: "On the rooftop patio of the octagon-shaped house on Dolphin Drive in north-east Key Lento, up the left steps.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
            pin: "confirmed:leonida-keys",
          },
          {
            slug: "mutton-chops",
            name: "Mutton Chops",
            value: "Facial hair",
            line: "On the table to the right of reception at the Plaza Island Motel on Sweetbay Road in Watson Bay.",
            facts: [{ label: "Unlocks", value: "Facial hair" }],
            pin: "confirmed:watson-bay",
          },
          {
            slug: "cowboy-horseshoe-mustache",
            name: "Cowboy Horseshoe Mustache",
            value: "Facial hair",
            line: "On a chair in the bedroom of the house on Kingston Road, across the bridge from the Plaza Island Motel.",
            facts: [{ label: "Unlocks", value: "Facial hair" }],
            pin: "confirmed:watson-bay",
          },
          {
            slug: "platinum-undercut-mullet",
            name: "Platinum Undercut Mullet",
            value: "Hair",
            line: "At the far end of the porch of the last beach house on Ignatius Road, in north-west Port Gellhorn before Wild Hog Point.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
            pin: "confirmed:port-gellhorn",
          },
          {
            slug: "green-and-red-shards",
            name: "Green & Red Shards Buzz Cut",
            value: "Hair",
            line: "Up the metal stairs at Mrs B's in the south-west Tequesta shopping complex, beside the Ammu-Nation, the clothes store and the sneaker store.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
            pin: "confirmed:tequesta",
          },
          {
            slug: "light-blonde-wavy-spikes",
            name: "Light Blonde Wavy Spikes",
            value: "Hair",
            line: "On a lounger by the villa pool on Ocean Sound Road, at the south tip of Catalan Key.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
          },
          {
            slug: "hipster-mustache",
            name: "Hipster Mustache",
            value: "Facial hair",
            line: "On the roof deck of the building next to the south Tequesta police station, reached by the elevator.",
            facts: [{ label: "Unlocks", value: "Facial hair" }],
            pin: "confirmed:tequesta",
          },
          {
            slug: "rose-buzz-cut",
            name: "Rose Buzz Cut",
            value: "Hair",
            line: "In the blue house on NW 26th Street in Balsero.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
            pin: "confirmed:balsero",
          },
          {
            slug: "lumberjack",
            name: "Lumberjack",
            value: "Facial hair",
            line: "On the sofa in a trailer on NW 22nd Place in Balsero.",
            facts: [{ label: "Unlocks", value: "Facial hair" }],
            pin: "confirmed:balsero",
          },
          {
            slug: "van-dyke",
            name: "Van Dyke",
            value: "Facial hair",
            line: "At NOLA in the Decor District, next to the round fountain sculpture.",
            facts: [{ label: "Unlocks", value: "Facial hair" }],
            pin: "confirmed:decor-district",
          },
          {
            slug: "rainbow-leopard-buzz-cut",
            name: "Rainbow Leopard Buzz Cut",
            value: "Hair",
            line: "At the chess tables in the park on the south edge of Bayside.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
          },
          {
            slug: "blonde-brown-curtains",
            name: "Blonde-Brown Side Part Curtains",
            value: "Hair",
            line: "On the rooftop pool at The Emerald on Thompson Avenue in Vice Beach, reached by the elevator.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
          },
        ],
      },
      {
        heading: "Lucia (15)",
        itemPages: false,
        items: [
          {
            slug: "sunset-blush",
            name: "Sunset Blush",
            value: "Makeup",
            line: "In a house on Sunset Drive near Donnie's trailer, and sources differ on the name (Sunset Beach).",
            facts: [
              { label: "Unlocks", value: "Makeup" },
              { label: "Also called", value: "Sunset Beach" },
            ],
            pin: "confirmed:watson-bay",
          },
          {
            slug: "pop-star",
            name: "Pop Star",
            value: "Makeup",
            line: "At the back of the Abismo Key State Park building, by the Staff Only door.",
            facts: [{ label: "Unlocks", value: "Makeup" }],
            pin: "confirmed:abismo-key",
          },
          {
            slug: "high-bun-mymy-clip",
            name: "High Bun & MyMy Clip",
            value: "Hair",
            line: "On a lounge chair on the third floor of the mansion on Coconut Cove Court in north-west Capri.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
            pin: "confirmed:capri",
          },
          {
            slug: "lilac-brown-beachy-waves",
            name: "Lilac-Brown 90s Beachy Waves",
            value: "Hair",
            line: "By the deck chairs at the Starlet Motel pool.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
            pin: "confirmed:starlet-motel",
          },
          {
            slug: "smoky-blue",
            name: "Smoky Blue",
            value: "Makeup",
            line: "At the motel pool on the SR-32 junction in Port Gellhorn.",
            facts: [{ label: "Unlocks", value: "Makeup" }],
            pin: "confirmed:port-gellhorn",
          },
          {
            slug: "diamond-pink-cat-eye",
            name: "Diamond-Adorned Pink Cat Eye",
            value: "Makeup",
            line: "In the fourth house on the northernmost street of Belville, the only Lucia magazine style in Leonard County.",
            facts: [{ label: "Unlocks", value: "Makeup" }, { label: "County", value: "Leonard" }],
            pin: "confirmed:belville",
          },
          {
            slug: "ear-web-buzz-cut",
            name: "Ear Web Buzz Cut",
            value: "Hair",
            line: "In the one-storey house in Hamlet next to the backyard wrestling ring.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
            pin: "confirmed:hamlet",
          },
          {
            slug: "gothic-garnet",
            name: "Gothic Garnet",
            value: "Makeup",
            line: "In the small storage room of the red-shutter warehouse across from the Palmetto Avenue police station in Hamlet.",
            facts: [{ label: "Unlocks", value: "Makeup" }],
            pin: "confirmed:hamlet",
          },
          {
            slug: "80s-pop-shimmer",
            name: "80s Pop Shimmer",
            value: "Makeup",
            line: "In the staff room of the green Turnout Warehouse building on NW 17th Street in Balsero.",
            facts: [{ label: "Unlocks", value: "Makeup" }],
            pin: "confirmed:balsero",
          },
          {
            slug: "rose-high-twin-buns",
            name: "Rose High Twin Buns",
            value: "Hair",
            line: "In Apartment 05 on the ground floor at the Drip Drops robbery spot on Del Rio Boulevard in La Perle, and expect a fight.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
            pin: "confirmed:la-perle",
          },
          {
            slug: "tiger-eyes",
            name: "Tiger Eyes",
            value: "Makeup",
            line: "In the office of the Lot6 bar in Stockyard, entered from the street side by the mural.",
            facts: [{ label: "Unlocks", value: "Makeup" }],
            pin: "confirmed:stockyard",
          },
          {
            slug: "floral-bun",
            name: "Floral Bun & Wavy Framing",
            value: "Hair",
            line: "Inside the garage of the horse-mural building on NE 6th Avenue in the Decor District, once you open it.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
            pin: "confirmed:decor-district",
          },
          {
            slug: "orange-purple-cat-eye",
            name: "Orange-Purple Neon Cat Eye",
            value: "Makeup",
            line: "On the counter by the stove in the Lux Apollo Heights penthouse in south-west Ocean Beach, reached by the east elevator.",
            facts: [{ label: "Unlocks", value: "Makeup" }],
            pin: "confirmed:ocean-beach",
          },
          {
            slug: "spiky-bun",
            name: "Spiky Bun & Framing",
            value: "Hair",
            line: "On the counter by the jacuzzi on the roof of Annabelle Hotel & Suites, using the vendor entrance on Thompson Avenue and then the elevator.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }],
          },
          {
            slug: "pixie-cut",
            name: "Pixie Cut",
            value: "Hair",
            line: "On the rooftop of a hotel on Shorebeach Road, where you drop to the terrace with the pool, and one guide calls that hotel the Albany Hotel.",
            facts: [{ label: "Unlocks", value: "Hairstyle" }, { label: "Also called", value: "Albany Hotel, in one guide" }],
          },
        ],
      },
      {
        heading: "Luxury watches",
        itemPages: false,
        items: [
          {
            slug: "luxury-watches",
            name: "Luxury watches",
            value: "34",
            line: "31 of the 34 luxury watch spots are confirmed on the luxury watches page, and you wear them from the wardrobe at home under Accessories.",
            facts: [{ label: "Count", value: "34" }, { label: "Worn from", value: "Wardrobe at home, Accessories" }],
          },
        ],
      },
    ],
    mapLinks: [
      { pin: "confirmed:the-rusty-anchor", label: "The Rusty Anchor" },
      { pin: "confirmed:leonida-keys", label: "Key Lento" },
      { pin: "confirmed:watson-bay", label: "Watson Bay" },
      { pin: "confirmed:port-gellhorn", label: "Port Gellhorn" },
      { pin: "confirmed:tequesta", label: "Tequesta" },
      { pin: "confirmed:balsero", label: "Balsero" },
      { pin: "confirmed:decor-district", label: "Decor District" },
      { pin: "confirmed:abismo-key", label: "Abismo Key" },
      { pin: "confirmed:capri", label: "Capri" },
      { pin: "confirmed:starlet-motel", label: "Starlet Motel" },
      { pin: "confirmed:belville", label: "Belville" },
      { pin: "confirmed:hamlet", label: "Hamlet" },
      { pin: "confirmed:la-perle", label: "La Perle" },
      { pin: "confirmed:stockyard", label: "Stockyard" },
      { pin: "confirmed:ocean-beach", label: "Ocean Beach" },
    ],
    related: sibling.filter((link) => link.href !== "/collectibles/magazine-styles").concat([
      { href: "/guides/clothing-hair-tattoos#styles", label: "Clothes, hair and tattoos" },
      { href: "/collectibles/luxury-watches", label: "Luxury watches" },
      { href: "/guides/permanent-stat-upgrades", label: "Permanent stat upgrades" },
      { href: "/collectibles/magazines-books-comics", label: "Magazines, books and comics" },
      { href: "/collectibles/waink-locations", label: "WAiNK locations" },
      { href: "/guides/100-percent-completion", label: "100% checklist" },
      { href: "/collectibles", label: "All collectibles" },
    ]),
    faqs: [
      {
        question: "How many magazine styles do Jason and Lucia have in GTA 6?",
        answer:
          "Jason has 13, split Mariana 4, Vice-Dale 8 and Kelly 1. Lucia has 15, split Mariana 3, Vice-Dale 9, Leonard 1 and Kelly 2. Scan each magazine with WAiNK. The looks then appear at Hair & Beauty Salons.",
        sources: magazineStyleSources,
      },
      {
        question: "Are style magazines the same as the magazines you read?",
        answer:
          "No. Magazines, books and comics are a separate collectible you pick up and read. Style magazines stay where they are. You scan the cover with WAiNK, and that unlocks hair, facial hair or makeup.",
        sources: magazineStyleSources,
      },
      {
        question: "How do magazine styles count for 100% in GTA 6?",
        answer:
          "They sit inside Discovered Styles with the 17 tattoo magazines and 34 luxury watches, 79 in total. 100% needs any 70. Track the list under Progress > Collections > Exploration > Discovered Styles.",
        sources: magazineStyleSources,
      },
      {
        question: "Where are the luxury watches in GTA 6?",
        answer:
          "31 of the 34 spots are confirmed on the luxury watches page, and you wear them from the wardrobe at home under Accessories.",
        sources: magazineStyleSources,
      },
      {
        question: "Why is Sunset Blush also called Sunset Beach?",
        answer:
          "Sources differ on that makeup's name. One guide lists it as Sunset Beach. The magazine is in a house on Sunset Drive near Donnie's trailer.",
        sources: magazineStyleSources,
      },
    ],
    sources: magazineStyleSources,
  },
  {
    slug: "target-decks",
    title: "Bret's Target Decks",
    heading: "Bret's 15 Target Decks",
    metaTitle: "GTA 6 Bret's Target Decks – All 15 Hunts",
    metaDescription:
      "All 15 of Bret's Target Decks in GTA 6: the animals, the right gun, how Good and Pristine carcasses sell, and the Bret's Rebel reward. Unofficial.",
    line: "15 hunts for Jason. All 15 count for 100%.",
    intro:
      "Bret's Target Decks are 15 hunting jobs, and all 15 count toward 100%. They are Jason only, and they start after his Chapter 2 job Veteran Hunted, with each new deck arriving as a text from Bret. If that text doesn't come, play on your own as Jason, and a save and reload often gets the message through.",
    quick: [
      { label: "Decks", value: "15, all needed for 100%" },
      { label: "Who", value: "Jason only, after Veteran Hunted" },
      { label: "Sells", value: "Good or Pristine only" },
      { label: "Shop", value: "Killtelligence Provisions" },
      { label: "Reward", value: "Bret's Rebel" },
    ],
    tips: [
      {
        label: "A clean kill",
        value: "Ruined carcasses don't sell. Pristine means the recommended gun and a hit on the weak spots Focus shows, the head or the heart",
      },
      {
        label: "Big animals",
        value: "Wild boar, crocodile, bear, panther, alligator and caiman can't be carried. Take a photo and Bret collects them. Smaller animals go in your vehicle, then to Killtelligence Provisions",
      },
      {
        label: "The guns",
        value: "Killtelligence SM-69 is the rifle Bret gives you. Wartham W-22 is the deck 1 reward. Hawk & Little Mediator is the third gun these decks call for",
      },
      {
        label: "The truck",
        value: "Finishing all 15 rewards Bret's Rebel, an off-road truck. Register it, or leave it at Bret's shop and use it from there",
      },
    ],
    groups: [
      {
        heading: "All 15 decks",
        itemPages: false,
        items: [
          {
            slug: "adrenal-glands-and-venison",
            name: "Adrenal Glands and Venison",
            value: "Deck 1",
            line: "Whitetail buck and whitetail doe with the Killtelligence SM-69, from three spots in Bret's text, and sources differ on the area (Mount Kalaga or around Port Gellhorn).",
            facts: [
              { label: "Gun", value: "Killtelligence SM-69" },
              { label: "Area", value: "Sources differ: Mount Kalaga or around Port Gellhorn" },
            ],
          },
          {
            slug: "hog-endocrine-glands",
            name: "Hog Endocrine Glands",
            value: "Deck 2",
            line: "Leonida wild white tom and eastern spotted skunk with the Wartham W-22, plus a wild boar with the Killtelligence SM-69, in Lummox County, and the tom is easier at night.",
            facts: [{ label: "County", value: "Lummox" }],
          },
          {
            slug: "cane-toad-venom-glands",
            name: "Cane Toad Venom Glands",
            value: "Deck 3",
            line: "Cane toad, nutria and Nile monitor with the Wartham W-22, out in the swamp, and watch for gators.",
            facts: [{ label: "Gun", value: "Wartham W-22" }],
          },
          {
            slug: "rattlesnake-venom",
            name: "Rattlesnake Venom and an Armadillo Shell",
            value: "Deck 4",
            line: "Golden fox, eastern diamondback rattlesnake and nine-banded armadillo, all with the Wartham W-22.",
            facts: [{ label: "Gun", value: "Wartham W-22" }],
          },
          {
            slug: "black-fur",
            name: "Black Fur and Predator Glands",
            value: "Deck 5",
            line: "Northern black coyote and black fox with the Hawk & Little Mediator, and the Leonida black panther with the Killtelligence SM-69 from a distance.",
            facts: [{ label: "Panther", value: "Killtelligence SM-69, keep your distance" }],
          },
          {
            slug: "crocodile-meat",
            name: "Crocodile Meat and Cottonmouth Glands",
            value: "Deck 6",
            line: "American crocodile with the Killtelligence SM-69, and Leonida cottonmouth and marsh rabbit with the Wartham W-22, in Grassrivers water.",
            facts: [{ label: "Where", value: "Grassrivers" }],
            pin: "confirmed:grassrivers",
          },
          {
            slug: "white-fur-and-feathers",
            name: "White Fur and Feathers",
            value: "Deck 7",
            line: "Northern albino raccoon (only at night, after 19:30), Canada goose and white river otter, all with the Wartham W-22.",
            facts: [{ label: "Raccoon", value: "Night only, after 19:30" }],
          },
          {
            slug: "boar-and-bear",
            name: "Boar Meat and Bear Meat",
            value: "Deck 8",
            line: "Gloriana opossum at night with the Wartham W-22, and spotted wild boar and American black bear with the Killtelligence SM-69.",
            facts: [{ label: "Opossum", value: "Night, Wartham W-22" }],
          },
          {
            slug: "turtle-shells",
            name: "Turtle Shells and Iguana Genes",
            value: "Deck 9",
            line: "Gulf Coast box turtle and blue axanthic iguana with the Wartham W-22, and Leonida black bobcat with the Hawk & Little Mediator, around Bobcat Key.",
            facts: [{ label: "Where", value: "Bobcat Key" }],
            pin: "confirmed:bobcat-key",
          },
          {
            slug: "musk-glands",
            name: "Musk Glands and Gator Skin",
            value: "Deck 10",
            line: "Round-tailed muskrat and mosaic mottled duck with the Wartham W-22, and an albino American alligator with the Killtelligence SM-69.",
            facts: [{ label: "Alligator", value: "Killtelligence SM-69" }],
          },
          {
            slug: "iguana-glands",
            name: "Iguana Glands and Turtle Meat",
            value: "Deck 11",
            line: "Super red iguana and softshell turtle with the Wartham W-22, and a piebald whitetail buck with the Killtelligence SM-69, on Corsair Key and the south Hamlet shores.",
            facts: [{ label: "Where", value: "Corsair Key and south Hamlet" }],
          },
          {
            slug: "rare-pelts",
            name: "Rare Pelts and Rarer Glands",
            value: "Deck 12",
            line: "Northern silver coyote with the Hawk & Little Mediator, soot-spotted cottontail rabbit with the Wartham W-22, and albino spectacled caiman with the Killtelligence SM-69, south of Buckskin Swamp, in Gullet Marsh and along Pelican River.",
            facts: [{ label: "Where", value: "South of Buckskin Swamp, Gullet Marsh, Pelican River" }],
          },
          {
            slug: "snapmatic-panther",
            name: "Snapmatic Panther",
            value: "Deck 13",
            line: "One unique panther on Belpoint Island, west of Capri, reached by boat or helicopter, with the Killtelligence SM-69.",
            facts: [{ label: "Gun", value: "Killtelligence SM-69" }],
          },
          {
            slug: "snapmatic-coyote",
            name: "Snapmatic Coyote",
            value: "Deck 14",
            line: "One unique coyote north of Belville, near the water, with the Hawk & Little Mediator.",
            facts: [{ label: "Gun", value: "Hawk & Little Mediator" }],
            pin: "confirmed:belville",
          },
          {
            slug: "snapmatic-white-fox",
            name: "Snapmatic White Fox",
            value: "Deck 15",
            line: "One unique white fox around the small ponds by Emerald Springs, with the Hawk & Little Mediator.",
            facts: [{ label: "Gun", value: "Hawk & Little Mediator" }],
          },
        ],
      },
    ],
    mapLinks: [
      { pin: "confirmed:grassrivers", label: "Grassrivers" },
      { pin: "confirmed:bobcat-key", label: "Bobcat Key" },
      { pin: "confirmed:belville", label: "Belville" },
      { pin: "confirmed:mount-kalaga-national-park", label: "Mount Kalaga" },
      { pin: "confirmed:lake-leonida", label: "Lake Leonida" },
    ],
    related: [
      { href: "/guides/side-activities#hunting", label: "Hunting with Bret" },
      { href: "/guides/100-percent-completion", label: "100% checklist" },
      { href: "/collectibles/magazine-tattoos", label: "Magazine tattoos" },
      { href: "/collectibles/magazine-styles", label: "Magazine styles" },
      { href: "/collectibles/burg-underwater-labs", label: "BURG underwater labs" },
      { href: "/collectibles", label: "All collectibles" },
    ],
    faqs: [
      {
        question: "How many Target Decks does Bret have in GTA 6?",
        answer:
          "15. Jason needs all 15 for 100%. They open after the Chapter 2 job Veteran Hunted, and each deck arrives as a text from Bret. If he doesn't text, play on your own as Jason. Saving and reloading often brings the message up.",
        sources: targetDeckSources,
      },
      {
        question: "Why won't Bret buy an animal in GTA 6?",
        answer:
          "Only Good or Pristine carcasses sell. A Ruined one doesn't. Pristine means the recommended gun and a hit on the weak spots Focus shows, the head or the heart. Big animals (wild boar, crocodile, bear, panther, alligator and caiman) can't be carried: take a photo and Bret collects them.",
        sources: targetDeckSources,
      },
      {
        question: "Which gun does each Target Deck use?",
        answer:
          "The Killtelligence SM-69 is the rifle Bret gives you. The Wartham W-22 is the reward from deck 1. The Hawk & Little Mediator is the third gun. Each deck above names the gun for its animals.",
        sources: targetDeckSources,
      },
      {
        question: "Where is the first Target Deck in GTA 6?",
        answer:
          "Adrenal Glands and Venison is a whitetail buck and a whitetail doe, both with the Killtelligence SM-69. Bret's text gives three spots to choose from. Sources differ on the area: one list puts them in Mount Kalaga, and another says around Port Gellhorn.",
        sources: targetDeckSources,
      },
      {
        question: "What do you get for finishing Bret's Target Decks?",
        answer:
          "Bret's Rebel, an off-road truck. Register it, or leave it at Bret's shop, Killtelligence Provisions, and use it from there.",
        sources: targetDeckSources,
      },
    ],
    sources: targetDeckSources,
  },
  {
    slug: "burg-underwater-labs",
    title: "BURG underwater labs",
    heading: "The five BURG underwater labs",
    metaTitle: "GTA 6 BURG Underwater Labs – All 5 and Safe Code 80085",
    metaDescription:
      "All five BURG underwater labs in GTA 6, how to swim into each one, the meteorite safe code 80085, and where to sell meteorites to Captain Kenton. Unofficial.",
    line: "Five sunken labs. The first safe is 80085.",
    intro:
      "Five sunken BURG research labs sit on the seabed, each one under a large yellow buoy and platform you can see from the surface. Dive under that platform and swim in from below, and bring scuba gear you can take from a boat that carries a set. The lab west of Mile Zero Air Station has a safe, and the code is written in the messages on the computer in the same room.",
    quick: [
      { label: "Labs", value: "5" },
      { label: "How you get in", value: "Dive under the yellow platform" },
      { label: "Safe code", value: "80085, on the lab computer" },
      { label: "Inside", value: "A meteorite" },
      { label: "Buyer", value: "Captain Kenton, Key Lento" },
    ],
    tips: [
      { label: "Read it first", value: "The safe code 80085 is in the messages on the computer in the same room as the safe" },
      { label: "What it starts", value: "The meteorite starts the Locate Underwater Meteorite task, which sends you to check the other labs" },
      { label: "Selling", value: "Sell the meteorites to Captain Kenton in Key Lento once you have checked the labs the task points you to" },
      { label: "Air supply", value: "The November 30, 2026 title update fixed running out of oxygen while wearing scuba gear, so a long swim between the buoy and the lab door is safer now" },
    ],
    groups: [
      {
        heading: "All five labs",
        itemPages: false,
        items: [
          {
            slug: "lab-1",
            name: "Lab 1",
            value: "Mariana",
            line: "West of Mile Zero Air Station in Mariana County, under the yellow buoy, and this is the lab whose safe holds the meteorite.",
            facts: [{ label: "Safe", value: "80085" }, { label: "County", value: "Mariana" }],
          },
          {
            slug: "lab-2",
            name: "Lab 2",
            value: "Leonard",
            line: "East of Little Hardin Island in Leonard County, under the same kind of yellow buoy as the other labs.",
            facts: [{ label: "County", value: "Leonard" }],
          },
          {
            slug: "lab-3",
            name: "Lab 3",
            value: "Kelly",
            line: "West of Wild Hog Point in Kelly County, with the entrance underneath the yellow platform.",
            facts: [{ label: "County", value: "Kelly" }],
          },
          {
            slug: "lab-4",
            name: "Lab 4",
            value: "Mariana",
            line: "North of Mile Zero Air Station in Mariana County, again under a large yellow buoy.",
            facts: [{ label: "County", value: "Mariana" }],
          },
          {
            slug: "lab-5",
            name: "Lab 5",
            value: "Mariana",
            line: "East of Key Lento in Mariana County, the last of the three labs in that county.",
            facts: [{ label: "County", value: "Mariana" }],
            pin: "confirmed:leonida-keys",
          },
        ],
      },
    ],
    mapLinks: [{ pin: "confirmed:leonida-keys", label: "Leonida Keys" }],
    related: [
      { href: "/collectibles/underwater-discoveries", label: "All 33 underwater discoveries" },
      { href: "/guides/safe-codes#underwater-lab", label: "Safe codes" },
      { href: "/guides/100-percent-completion", label: "100% checklist" },
      { href: "/collectibles/magazine-tattoos", label: "Magazine tattoos" },
      { href: "/collectibles/magazine-styles", label: "Magazine styles" },
      { href: "/collectibles/target-decks", label: "Bret's Target Decks" },
      { href: "/collectibles", label: "All collectibles" },
    ],
    faqs: [
      {
        question: "Where are the BURG underwater labs in GTA 6?",
        answer:
          "There are five, each under a large yellow buoy. Lab 1 is west of Mile Zero Air Station and Lab 4 is north of it, both in Mariana County. Lab 5 is east of Key Lento, also Mariana. Lab 2 is east of Little Hardin Island in Leonard County. Lab 3 is west of Wild Hog Point in Kelly County. Dive under the platform and swim in from below.",
        sources: burgLabSources,
      },
      {
        question: "What is the BURG safe code in GTA 6?",
        answer:
          "80085. It opens the safe in the lab west of Mile Zero Air Station. The code is in the messages on the computer in the same room. The safe holds a meteorite.",
        sources: burgLabSources,
      },
      {
        question: "What do you do with the underwater meteorite?",
        answer:
          "Taking it starts the Locate Underwater Meteorite task, which sends you to check the other labs. Sell meteorites to Captain Kenton in Key Lento.",
        sources: burgLabSources,
      },
      {
        question: "How do you dive the BURG labs without running out of air?",
        answer:
          "Bring scuba gear, which you can find on a boat that carries it. The November 30, 2026 title update fixed running out of oxygen while wearing scuba gear.",
        sources: burgLabSources,
      },
      {
        question: "Which counties have BURG labs?",
        answer:
          "Mariana has three (west of Mile Zero, north of Mile Zero, and east of Key Lento). Leonard has the lab east of Little Hardin Island. Kelly has the lab west of Wild Hog Point.",
        sources: burgLabSources,
      },
    ],
    sources: burgLabSources,
  },
];
