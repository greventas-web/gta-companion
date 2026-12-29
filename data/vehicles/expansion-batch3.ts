import type { Vehicle } from "@/types/vehicle";

/**
 * Six SCOOP-container Standouts that had no catalog page.
 * Stats and prices are listed only where two published catalogs agree.
 */
export const expansionBatch3Vehicles: Vehicle[] = [
  {
    id: 23001,
    slug: "vapid-murica-dominator",
    name: "Vapid Murica Dominator",
    manufacturer: "Vapid",
    category: "Muscle",
    image: "/images/showroom/vehicles/vapid-murica-dominator.webp",
    imageAlt: "Vapid Murica Dominator on a sunlit Vice City coastal road",
    description:
      "The Vapid Murica Dominator is a Stock Car Standout of the Dominator, found unlocked in a SCOOP container at Port Vice City. A second copy can appear parked at Ambrosia, locked and alarmed.",
    firstAppearance: "Grand Theft Auto VI",
    status: "Confirmed",
    gallery: [],
    class: "Muscle",
    updated: "December 29, 2026",
    stats: { speed: 6.5, acceleration: 7, handling: 5.5, offRoadHandling: 2.8, strength: 3 },
    seats: 2,
    sellValue: "$3,050",
    registerCost: "$11,250",
    tracker: "Standard",
    standoutSet: "Stock Car",
    rareOrHidden: true,
    whereToFind:
      "Unlocked in a SCOOP container at Port Vice City. A second copy can sit parked at Ambrosia Raceway, locked and alarmed.",
    howToGetSteps: [
      "Finish Meet the Heders and take the Cut-Off Tool.",
      "Open the Port Vice City SCOOP container and drive the unlocked car out.",
      "Register it at a Pay 'n' Spray if you want to keep it.",
    ],
    locations: [
      {
        name: "Port Vice City SCOOP container",
        detail: "Unlocked Murica Dominator in a container at the port. Guards and workers can turn hostile.",
      },
    ],
    mapPins: [{ pin: "layer:scoop:scoop-murica-dominator", label: "Port Vice City container" }],
    paragraphs: [
      "The Vapid Murica Dominator is the patriotic Stock Car version of the Dominator. It sits in a SCOOP container at Port Vice City, a short drive from the Black Widow Emerus on the same docks. The container copy is unlocked once the padlock is cut. A second Murica Dominator can appear parked at Ambrosia, and that one is locked and alarmed, so the container is the cleaner pickup.",
      "Two published catalogs agree on the card: speed 6.5, acceleration 7.0, asphalt handling 5.5, off-road handling 2.8 and strength 3. They also agree on $3,050 to sell and $11,250 to register, with a standard tracker. Registering at a Pay 'n' Spray removes that tracker. Scan the car in your own game before you spend the fee, because damage changes the sell quote.",
      "The docks are a working port. Workers and guards can turn on you while you cut the lock, so clear the immediate area or cut quickly and leave. The box sits at the bottom of a stack along the road, with other SCOOP containers nearby. Do not confuse this car with the base Dominator on the street: the Murica livery is the Standout, and only that named car counts for the Stock Car set.",
      "Keep it if you want a loud muscle car with a standard tracker you can clear. Sell it if you only needed the cash. The SCOOP guide lists the other container vehicles, and the base Dominator is the ordinary street car this Standout is built from.",
      "Use the exact map pin for the Port Vice City container. Older area pins on the SCOOP layer still open, but they do not name the car inside. After you drive out, lose any wanted level before you register, because a damaged body lowers what a fence will pay.",
    ],
    faqs: [
      { question: "Where is the Murica Dominator?", answer: "In a SCOOP container at Port Vice City. A second copy can sit parked at Ambrosia, locked and alarmed." },
      { question: "How much does the Murica Dominator sell for?", answer: "$3,050 to sell and $11,250 to register, with a standard tracker." },
    ],
    sources: [
      { label: "MetaForge", href: "https://metaforge.app/gta-6/gta-6-scoop-container-cars" },
      { label: "All Things GTA", href: "https://allthingsgta.com/vehicles/" },
    ],
  },
  {
    id: 23002,
    slug: "maibatsu-blue-drake-penumbra",
    name: "Maibatsu Blue Drake Penumbra",
    manufacturer: "Maibatsu",
    category: "Coupe",
    image: "/images/showroom/vehicles/maibatsu-blue-drake-penumbra.webp",
    imageAlt: "Maibatsu Blue Drake Penumbra on a sunlit Vice City coastal road",
    description:
      "The Maibatsu Blue Drake Penumbra is a Stock Car Standout of the Penumbra, found in a SCOOP container at Gellhorn International Raceway. A second copy can sit at Ambrosia, locked and alarmed.",
    firstAppearance: "Grand Theft Auto VI",
    status: "Confirmed",
    gallery: [],
    class: "Coupe",
    updated: "December 29, 2026",
    stats: { speed: 6.3, acceleration: 6.9, handling: 5.7, offRoadHandling: 2.6, strength: 3 },
    seats: 2,
    sellValue: "$1,850",
    registerCost: "$6,750",
    tracker: "Standard",
    standoutSet: "Stock Car",
    rareOrHidden: true,
    whereToFind:
      "SCOOP container at Gellhorn International Raceway, behind the building by the grandstand. A second copy can sit at Ambrosia, locked and alarmed.",
    howToGetSteps: [
      "Finish Meet the Heders and take the Cut-Off Tool.",
      "Open the raceway container and drive the Penumbra out.",
      "Register it if you want to keep it.",
    ],
    locations: [
      {
        name: "Gellhorn International Raceway",
        detail: "SCOOP container behind the building at the north end of the grandstand.",
      },
    ],
    mapPins: [{ pin: "layer:scoop:scoop-blue-drake-penumbra", label: "Raceway container" }],
    paragraphs: [
      "The Maibatsu Blue Drake Penumbra is a Stock Car Standout of the Penumbra, with a dragon graphic and the number 83. The unlocked copy sits in a SCOOP container at Gellhorn International Raceway, behind the building at the north end of the grandstand, beside stacks of pallets. A second copy can appear at Ambrosia, locked and alarmed, so the raceway box is the one to open after Chapter 3.",
      "Two published catalogs agree on speed 6.3, acceleration 6.9, asphalt handling 5.7, off-road handling 2.6 and strength 3. They also agree on $1,850 to sell and $6,750 to register, with a standard tracker. That makes it a cheap keep if you want a Stock Car coupe, and a modest sale if you only want the cash.",
      "The raceway is quieter than the Port Vice City docks. Walk through the white gates, find the container by the pallets, and cut the lock. Scan the car before you leave so the Standout registers in Progress. The base Penumbra is the ordinary coupe; this page is only the Blue Drake.",
      "Pair this stop with the other Port Gellhorn containers: the Burning Cypher, the Monster Futo, the Chrome Street Blazer and the Smokescreen Carbon RS. The SCOOP guide has the full list and the exact pins.",
      "Register at a Pay 'n' Spray to clear the standard tracker. If the doors are shut and the prompt is missing, check that Meet the Heders is finished. A container car does not respawn as a free second copy once you have taken it, so decide whether to keep it before you sell or wreck it.",
    ],
    faqs: [
      { question: "Where is the Blue Drake Penumbra?", answer: "In a SCOOP container at Gellhorn International Raceway. A second copy can sit at Ambrosia, locked and alarmed." },
      { question: "How much does the Blue Drake Penumbra cost to register?", answer: "$6,750 to register and $1,850 to sell, with a standard tracker." },
    ],
    sources: [
      { label: "MetaForge", href: "https://metaforge.app/gta-6/gta-6-scoop-container-cars" },
      { label: "All Things GTA", href: "https://allthingsgta.com/vehicles/" },
    ],
  },
  {
    id: 23003,
    slug: "dinka-donk-verus",
    name: "Dinka Donk Verus",
    manufacturer: "Dinka",
    category: "Off-Road",
    image: "/images/showroom/vehicles/dinka-donk-verus.webp",
    imageAlt: "Dinka Donk Verus lifted quad on a sunlit Vice City coastal road",
    description:
      "The Dinka Donk Verus is a Leonida Man Standout of the Verus, a lifted quad on oversized wheels, found in a SCOOP container at the Rockridge canal scrapyard.",
    firstAppearance: "Grand Theft Auto VI",
    status: "Confirmed",
    gallery: [],
    class: "Off-Road",
    updated: "December 29, 2026",
    stats: { speed: 3.1, acceleration: 5.6, handling: 3.3, offRoadHandling: 4.2, strength: 4 },
    seats: 2,
    sellValue: "$950",
    registerCost: "$3,500",
    tracker: "None",
    standoutSet: "Leonida Man",
    rareOrHidden: true,
    whereToFind: "SCOOP container in the canal-side scrapyard in Rockridge, by the water.",
    howToGetSteps: [
      "Finish Meet the Heders and take the Cut-Off Tool.",
      "Open the Rockridge scrapyard container by the water.",
      "Register the quad if you want to keep it.",
    ],
    locations: [
      {
        name: "Rockridge scrapyard",
        detail: "Yellow SCOOP container at the water's edge in the canal scrapyard.",
      },
    ],
    mapPins: [{ pin: "layer:scoop:scoop-container-rockridge-vice-city-5", label: "Rockridge container" }],
    paragraphs: [
      "The Dinka Donk Verus is a Leonida Man Standout: a Verus quad lifted onto oversized wheels. It sits in a SCOOP container at the canal-side scrapyard in Rockridge, right at the water. The north Vice City car survey already named this find; this page is the catalog entry that survey was missing.",
      "Two published catalogs agree on speed 3.1, acceleration 5.6, asphalt handling 3.3, off-road handling 4.2 and strength 4. They agree on $3,500 to register and no tracker. Sell quotes sit at $950 on those same catalogs, with one other list printing $1,045, so treat $950 as the agreed floor and scan the card if you need the exact fence price.",
      "Nothing blocks the doors. Guides disagree on whether the yard is empty or staffed by hostile workers, so arrive ready for either. Cut the lock, scan the quad, and ride it out along the canal. The Verus is a two-seat quad, not a dirt bike, and it is happier on dirt than on the highway.",
      "Keep it if you want a loud off-road toy with no tracker. Sell it if the garage is full. The SCOOP guide pairs this stop with the other Vice City boxes, including the Oubliette Coquette in La Perle.",
      "Use the labelled Rockridge pin rather than a generic area pin. The older SCOOP pin id is unchanged, so a shared link still opens the same container, now with the vehicle name on the popup.",
    ],
    faqs: [
      { question: "Where is the Donk Verus?", answer: "In a SCOOP container at the Rockridge canal scrapyard, by the water." },
      { question: "Does the Donk Verus have a tracker?", answer: "No. Two catalogs list no tracker, $3,500 to register, and about $950 to sell." },
    ],
    sources: [
      { label: "MetaForge", href: "https://metaforge.app/gta-6/gta-6-scoop-container-cars" },
      { label: "All Things GTA", href: "https://allthingsgta.com/vehicles/" },
      { label: "gta.guide", href: "https://gta.guide/gta-6/vehicles/verus/donk" },
    ],
  },
  {
    id: 23004,
    slug: "dinka-flipside-enduro",
    name: "Dinka Flipside Enduro",
    manufacturer: "Dinka",
    category: "Bike",
    image: "/images/showroom/vehicles/dinka-flipside-enduro.webp",
    imageAlt: "Dinka Flipside Enduro dirt bike on a sunlit coastal road",
    description:
      "The Dinka Flipside Enduro is an All-Terrain Standout of the Enduro, a dirt bike found in a SCOOP container on a wooded trail near Mount Kalaga, east of Grayson.",
    firstAppearance: "Grand Theft Auto VI",
    status: "Confirmed",
    gallery: [],
    class: "Bike",
    updated: "December 29, 2026",
    stats: { speed: 3.9, acceleration: 5.7, handling: 5.2, offRoadHandling: 7.6, strength: 4 },
    seats: 2,
    sellValue: "$650",
    registerCost: "$2,400",
    tracker: "None",
    standoutSet: "All-Terrain",
    rareOrHidden: true,
    roadRating: "519",
    offRoadRating: "706",
    whereToFind: "SCOOP container on a wooded dirt trail near Mount Kalaga, east of Grayson.",
    howToGetSteps: [
      "Finish Meet the Heders and take the Cut-Off Tool.",
      "Follow the dirt trail into the trees and open the container.",
      "Register the bike if you want to keep it.",
    ],
    locations: [
      {
        name: "Mount Kalaga trail",
        detail: "Orange or yellow SCOOP container on a wooded trail east of Grayson.",
      },
    ],
    mapPins: [{ pin: "layer:scoop:scoop-flipside-enduro", label: "Mount Kalaga container" }],
    paragraphs: [
      "The Dinka Flipside Enduro is an All-Terrain Standout of the Enduro, a trail bike with an orange tank. It sits in a SCOOP container on a wooded dirt trail near Mount Kalaga, east of Grayson. There are no guards and nothing blocking the doors, which makes it one of the quietest container pickups after Chapter 3.",
      "Two published catalogs agree on speed 3.9, acceleration 5.7, asphalt handling 5.2, off-road handling 7.6 and strength 4. They also agree on $650 to sell, $2,400 to register, and no tracker. The off-road rating is the useful number: this bike is built for the trail you rode in on, not for a highway run back to Vice City.",
      "Follow the dirt track into the trees until the container stands by a bend. Cut the lock, scan the bike, and ride it out the way you came. The base Enduro is the Ultimate Edition army bike at Jason's safehouse; this page is only the Flipside.",
      "The sale is small, so keep it if you want a dirt bike with no tracker. The SCOOP guide lists the other rural boxes, including the Sandblasted Cliffhanger at Breakwater Quarry.",
      "Use the labelled Mount Kalaga pin. The older area pin nearby still opens, but the new pin names the bike. Register at a Pay 'n' Spray if you want the Enduro in a garage rather than left on the trail.",
    ],
    faqs: [
      { question: "Where is the Flipside Enduro?", answer: "In a SCOOP container on a wooded trail near Mount Kalaga, east of Grayson." },
      { question: "How much does the Flipside Enduro sell for?", answer: "$650 to sell and $2,400 to register, with no tracker." },
    ],
    sources: [
      { label: "MetaForge", href: "https://metaforge.app/gta-6/gta-6-scoop-container-cars" },
      { label: "GTA Boss", href: "https://www.gtaboss.gg/gta-6/vehicles/dinka-flipside-enduro" },
      { label: "All Things GTA", href: "https://allthingsgta.com/vehicles/" },
    ],
  },
  {
    id: 23005,
    slug: "maibatsu-royal-sanchez",
    name: "Maibatsu Royal Sanchez",
    manufacturer: "Maibatsu",
    category: "Bike",
    image: "/images/showroom/vehicles/maibatsu-royal-sanchez.webp",
    imageAlt: "Maibatsu Royal Sanchez dirt bike on a sunlit coastal road",
    description:
      "The Maibatsu Royal Sanchez is a Standout Sanchez dirt bike with red rims, found in a SCOOP container in the north Mariana rail yard beside the Caliente Picador.",
    firstAppearance: "Grand Theft Auto VI",
    status: "Confirmed",
    gallery: [],
    class: "Bike",
    updated: "December 29, 2026",
    stats: { speed: 5, acceleration: 7.3, handling: 5.2, offRoadHandling: 2.4 },
    registerCost: "$3,950",
    tracker: "None",
    rareOrHidden: true,
    whereToFind: "SCOOP container by the ruined brick building in the north Mariana rail yard, a short walk from the Caliente Picador.",
    howToGetSteps: [
      "Finish Meet the Heders and take the Cut-Off Tool.",
      "Open the Sanchez container by the brick building.",
      "Take the Caliente Picador in the same yard if you want both.",
    ],
    locations: [
      {
        name: "North Mariana rail yard",
        detail: "SCOOP container against the ruined brick building, near the Caliente Picador.",
      },
    ],
    mapPins: [{ pin: "layer:scoop:scoop-container-mariana-county-13", label: "Rail yard container" }],
    paragraphs: [
      "The Maibatsu Royal Sanchez is a black Sanchez dirt bike with red rims. It sits in a SCOOP container against a ruined brick building in the north Mariana rail yard, a short walk from the Caliente Picador. Take both in one trip: the Picador needs the yard bulldozer, and the Sanchez box does not.",
      "Two published catalogs agree on speed 5.0, acceleration 7.3, asphalt handling 5.2 and off-road handling 2.4. They agree on $3,950 to register and no tracker. Sell quotes do not agree: one catalog prints $500 and another prints $1,050, so this page leaves the sell value blank until those lists match. Scan the bike if you need the fence price in your save.",
      "The yard is northeast of the Grassrivers label. Find the Picador stack by the tracks, then walk to the brick wall for the Sanchez. Cut the lock, scan the bike, and ride it out. The base Sanchez is the ordinary dirt bike; this page is only the Royal.",
      "Keep it if you want a cheap no-tracker bike. The SCOOP guide has the rail-yard pair and the other rural containers.",
      "The labelled pin is the existing Mariana County SCOOP pin, with the same id as before. A shared link still opens that container, now named for the Sanchez.",
    ],
    faqs: [
      { question: "Where is the Royal Sanchez?", answer: "In a SCOOP container by the ruined brick building in the north Mariana rail yard, near the Caliente Picador." },
      { question: "How much does the Royal Sanchez cost to register?", answer: "$3,950, with no tracker. Published sell quotes do not agree, so scan the bike for the fence price." },
    ],
    sources: [
      { label: "MetaForge", href: "https://metaforge.app/gta-6/gta-6-scoop-container-cars" },
      { label: "All Things GTA", href: "https://allthingsgta.com/vehicles/" },
    ],
  },
  {
    id: 23006,
    slug: "karin-monster-futo",
    name: "Karin Monster Futo",
    manufacturer: "Karin",
    category: "Coupe",
    image: "/images/showroom/vehicles/karin-monster-futo.webp",
    imageAlt: "Karin Monster Futo on tall off-road tires on a sunlit coastal road",
    description:
      "The Karin Monster Futo is a Leonida Man Standout of the Futo '85, a small coupe on tall off-road tires, found in a SCOOP container behind Kingpin Bowling in Port Gellhorn.",
    firstAppearance: "Grand Theft Auto VI",
    status: "Confirmed",
    gallery: [],
    class: "Coupe",
    updated: "December 29, 2026",
    stats: { speed: 4, acceleration: 4.6, handling: 3, offRoadHandling: 6.9, strength: 3.5 },
    seats: 2,
    registerCost: "$4,750",
    tracker: "None",
    standoutSet: "Leonida Man",
    rareOrHidden: true,
    roadRating: "391",
    offRoadRating: "583",
    whereToFind: "SCOOP container in the overgrown yard behind Kingpin Bowling in Port Gellhorn.",
    howToGetSteps: [
      "Finish Meet the Heders and take the Cut-Off Tool.",
      "Climb into the overgrown yard behind Kingpin Bowling and open the container.",
      "Register the Futo if you want to keep it.",
    ],
    locations: [
      {
        name: "Kingpin Bowling yard",
        detail: "Orange SCOOP container in the overgrown lot behind the bowling alley.",
      },
    ],
    mapPins: [{ pin: "layer:scoop:scoop-monster-futo", label: "Kingpin Bowling container" }],
    paragraphs: [
      "The Karin Monster Futo is a Leonida Man Standout of the Futo '85, a small coupe sitting on tall off-road tires. It sits in an orange SCOOP container in the overgrown yard behind Kingpin Bowling in Port Gellhorn, near the trailers and the trees. The Gutterball Moreland 850 shotgun is a separate find inside the bowling alley, not inside this container.",
      "Two published catalogs agree on speed 4.0, acceleration 4.6, asphalt handling 3.0, off-road handling 6.9 and strength 3.5. They agree on $4,750 to register and no tracker. Sell quotes do not agree: one list prints $300 and another prints $1,300, so this page leaves the sell value blank. Scan the car for the fence price in your save.",
      "Climb the fence into the yard. One report mentions an armed man; other visits found nobody. Cut the lock, scan the Futo, and drive it out. The off-road bar is the point of this car: it is a road coupe wearing dirt tires, and it handles grass better than asphalt.",
      "The base Futo '85 is the ordinary coupe. This page is only the Monster. Pair the stop with Kingpin Bowling itself if you are already in Port Gellhorn for the Chapter 2 hideout.",
      "Use the labelled Monster Futo pin. The SCOOP guide lists the other Port Gellhorn containers, including the Burning Cypher and the Blue Drake Penumbra.",
    ],
    faqs: [
      { question: "Where is the Monster Futo?", answer: "In a SCOOP container in the overgrown yard behind Kingpin Bowling in Port Gellhorn." },
      { question: "How much does the Monster Futo cost to register?", answer: "$4,750, with no tracker. Published sell quotes do not agree, so scan the car for the fence price." },
    ],
    sources: [
      { label: "MetaForge", href: "https://metaforge.app/gta-6/gta-6-scoop-container-cars" },
      { label: "GTA Boss", href: "https://www.gtaboss.gg/gta-6/vehicles/karin-monster-futo" },
      { label: "All Things GTA", href: "https://allthingsgta.com/vehicles/" },
    ],
  },
];

export const expansionBatch3VehicleSlugs = new Set(expansionBatch3Vehicles.map((vehicle) => vehicle.slug));

export function applyVehicleExpansionBatch3(catalog: Vehicle[]): Vehicle[] {
  const extra = new Map(expansionBatch3Vehicles.map((vehicle) => [vehicle.slug, vehicle]));
  const seen = new Set<string>();
  const next = catalog.map((vehicle) => {
    const upgrade = extra.get(vehicle.slug);
    if (!upgrade) return vehicle;
    seen.add(vehicle.slug);
    return { ...vehicle, ...upgrade, id: vehicle.id };
  });
  for (const vehicle of expansionBatch3Vehicles) {
    if (!seen.has(vehicle.slug)) next.push(vehicle);
  }
  return next;
}
