/**
 * Unique photos for every /locations card and detail hero.
 * Batch 3 and 4 site-sweep stills, plus earlier unique stills already in the repo.
 */
export type SitePhoto = { src: string; alt: string };

const L = "/images/locations";
const F = "/images/footage/locations";

export const LOCATION_PHOTOS: Record<string, SitePhoto> = {
  "vice-city": {
    src: "/images/official/locations/vice-city.webp",
    alt: "The Vice City sign at dusk, with a jet overhead",
  },
  "leonida-keys": {
    src: "/images/official/locations/leonida-keys.webp",
    alt: "The Leonida Keys island chain",
  },
  grassrivers: {
    src: "/images/footage/animals/american-alligator.webp",
    alt: "An alligator on a grassy bank in the Grassrivers",
  },
  "mount-kalaga": {
    src: `${L}/mount-kalaga.webp`,
    alt: "A forested mountain valley and river in Mount Kalaga",
  },
  "port-gellhorn": {
    src: "/images/footage/properties/starlet-motel-sign.webp",
    alt: "The Starlet Motel sign in Port Gellhorn",
  },
  ambrosia: {
    src: `${L}/ambrosia.webp`,
    alt: "Sugar cane fields and a mill at golden hour in Ambrosia",
  },
  "ocean-beach": {
    src: `${L}/ocean-beach.webp`,
    alt: "Ocean Beach shoreline with pastel art deco hotels, palms, and lifeguard towers",
  },
  "washington-beach": {
    src: `${L}/washington-beach.webp`,
    alt: "Washington Beach waterfront at night, with neon hotels, palms, and a docked boat",
  },
  "little-cuba": {
    src: `${L}/little-cuba.webp`,
    alt: "A sunny Little Cuba street with pastel buildings, cafe tables, classic cars, and paper banners",
  },
  stockyard: {
    src: `${L}/stockyard.webp`,
    alt: "A Stockyard alley lined with colorful murals and a parked muscle car",
  },
  "downtown-vice-city": {
    src: `${L}/downtown-vice-city.webp`,
    alt: "Rainy neon downtown Vice City at night, with towers and a lit Ferris wheel",
  },
  hamlet: {
    src: `${F}/hamlet.webp`,
    alt: "Hamlet in Vice-Dale County",
  },
  tequesta: {
    src: `${L}/tequesta.webp`,
    alt: "A Tequesta residential street with palms and a parking garage",
  },
  "peacock-bay": {
    src: `${L}/peacock-bay.webp`,
    alt: "Pastel Peacock Bay waterfront buildings at dusk",
  },
  "decor-district": {
    src: `${L}/decor-district.webp`,
    alt: "Pastel Decor District shops along a palm-lined sidewalk",
  },
  bayside: {
    src: `${L}/bayside.webp`,
    alt: "A palm-lined Bayside street with mid-rise apartments",
  },
  rockridge: {
    src: `${L}/rockridge.webp`,
    alt: "An elevated metro line over a palm-lined Rockridge street",
  },
  "southside-vice-city": {
    src: `${F}/southside-vice-city.webp`,
    alt: "A highway sign for Southside and Peacock Bay, with the Vice City skyline behind it",
  },
  crosstown: {
    src: `${L}/crosstown.webp`,
    alt: "A Crosstown street with a colorful mural and parked cars",
  },
  "la-perle": {
    src: `${F}/la-perle.webp`,
    alt: "Highway signs for La Perle and Mariana County, with a red convertible in front",
  },
  balsero: {
    src: `${L}/balsero.webp`,
    alt: "A wet industrial Balsero alley at sunset",
  },
  salton: {
    src: `${L}/salton.webp`,
    alt: "An open garage workshop in Salton at sunset",
  },
  "waxman-island": {
    src: `${L}/waxman-island.webp`,
    alt: "Aerial view of wooded Waxman Island with waterfront homes",
  },
  "vc-port": {
    src: `${L}/vc-port.webp`,
    alt: "VC Port with cargo cranes, containers, and a cruise ship",
  },
  "shore-drive": {
    src: `${L}/shore-drive.webp`,
    alt: "Shore Drive promenade with art deco hotels at sunset",
  },
  "vice-city-international-airport": {
    src: `${L}/vice-city-international-airport.webp`,
    alt: "Vice City International Airport terminal, control tower, and runway",
  },
  "y-hotel": {
    src: `${L}/y-hotel.webp`,
    alt: "The Y Hotel on the beachfront at dusk",
  },
  "ocean-view-hotel": {
    src: "/images/official/editions/vintage_vice_city_pack_01.webp",
    alt: "Ocean View Hotel",
  },
  "penmarch-isle": {
    src: `${F}/penmarch-isle.webp`,
    alt: "A bridge road on Penmarch Isle, with palm trees and the Vice City skyline across the water",
  },
  "oldby-island": {
    src: `${F}/oldby-island.webp`,
    alt: "A palm-lined street on Oldby Island, with art deco buildings, shops and traffic lights",
  },
  "washington-island": {
    src: `${L}/washington-island.webp`,
    alt: "Aerial view of Washington Island with houses, docks, and turquoise water",
  },
  "catalan-island": {
    src: `${L}/catalan-island.webp`,
    alt: "Aerial view of Catalan Island and its causeway",
  },
  "rialto-islands": {
    src: `${L}/rialto-islands.webp`,
    alt: "Luxury Rialto Islands waterfront villas, a pool, and docked yachts",
  },
  "la-perle-trap-house": {
    src: `${L}/la-perle-trap-house.webp`,
    alt: "A modest La Perle house at night in the rain",
  },
  "san4san-stash-house": {
    src: `${L}/san4san-stash-house.webp`,
    alt: "A weathered San4San stash house with a motorcycle at dusk",
  },
  capri: {
    src: `${L}/capri.webp`,
    alt: "White coastal villas and palms along a sunny Capri street",
  },
  "key-lento": {
    src: `${F}/key-lento.webp`,
    alt: "Key Lento in the Leonida Keys",
  },
  southwind: {
    src: `${L}/southwind.webp`,
    alt: "A weathered waterfront bar on stilts at Southwind",
  },
  "watson-bay": {
    src: `${F}/watson-bay.webp`,
    alt: "An overhead sign for 82 East toward Watson Bay and Hamlet",
  },
  "abismo-key": {
    src: `${L}/abismo-key.webp`,
    alt: "Aerial view of Abismo Key, a small mangrove island with a wooden dock",
  },
  "bobcat-key": {
    src: `${L}/bobcat-key.webp`,
    alt: "Aerial view of Bobcat Key with a white dome on the island",
  },
  "waning-sands": {
    src: `${L}/waning-sands.webp`,
    alt: "A small Waning Sands beach-town street lined with palms",
  },
  belville: {
    src: `${L}/belville.webp`,
    alt: "A quiet Belville suburban street with ranch houses",
  },
  "lake-leonida": {
    src: `${L}/lake-leonida.webp`,
    alt: "Misty Lake Leonida shoreline with airboats and pines",
  },
  grayson: {
    src: `${L}/grayson.webp`,
    alt: "Foggy pine woods around a rural Grayson gas station",
  },
  millport: {
    src: `${L}/millport.webp`,
    alt: "A foggy mountain mill town at Millport",
  },
  "gambit-bay": {
    src: `${L}/gambit-bay.webp`,
    alt: "Calm Gambit Bay at sunset with a boat at a wooden dock",
  },
  "leonida-penitentiary": {
    src: `${F}/leonida-penitentiary.webp`,
    alt: "Leonida Penitentiary",
  },
  "vercetti-estate": {
    src: `${L}/vercetti-estate.webp`,
    alt: "The white Vercetti Estate mansion with a pool on the water",
  },
  "vice-dale-county": {
    src: `${L}/vice-dale-county.webp`,
    alt: "Aerial view of Vice-Dale County wetlands, beach, and distant skyline",
  },
  "mariana-county": {
    src: `${L}/mariana-county.webp`,
    alt: "Aerial view of Mariana County keys, bridges, and turquoise water",
  },
  "leonard-county": {
    src: `${L}/leonard-county.webp`,
    alt: "A marsh boardwalk in Leonard County under a bright sky",
  },
  "kelly-county": {
    src: `${L}/kelly-county.webp`,
    alt: "A rural two-lane highway through open Kelly County country",
  },
  "lummox-county": {
    src: `${L}/lummox-county.webp`,
    alt: "Rolling green hills and forested mountains in Lummox County",
  },
};

export function locationPhoto(slug: string): SitePhoto | undefined {
  return LOCATION_PHOTOS[slug];
}
