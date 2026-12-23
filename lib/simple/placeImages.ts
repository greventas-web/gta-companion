/**
 * Photos of one exact place, keyed by its page path. Each is our own GTA 6
 * gameplay still or an official Rockstar image of that same place.
 * Category cards on /where-to-find also use 16:9 location photos in
 * /images/where-to-find when a unique still of that category is needed.
 * Fact check: /workspace/videos/stills-inventory.md (Batch 3)
 */
type PlaceImage = { src: string; alt: string };

const F = "/images/footage";
const W = "/images/where-to-find";

const chucks: PlaceImage = {
  src: `${F}/brands/ammu-nation.webp`,
  alt: "Chuck's Tackle & Shot, an Ammu-Nation store in Key Lento",
};
const bigShots: PlaceImage = { src: `${F}/places/big-shots.webp`, alt: "Big Shots gun store" };
const coastal: PlaceImage = { src: `${F}/places/coastal-auto-care.webp`, alt: "Coastal Auto Care" };
const jasonsHouse: PlaceImage = { src: `${F}/properties/jasons-place.webp`, alt: "Jason's house in the Keys" };
const paynsprayKeyLento: PlaceImage = { src: `${F}/places/pay-n-spray-key-lento.webp`, alt: "Pay 'n' Spray Key Lento" };
const paynsprayGarage: PlaceImage = {
  src: `${F}/places/pay-n-spray-hamlet-garage.webp`,
  alt: "The Imponte Phoenix inside the Pay 'n' Spray in Hamlet",
};
const mosesSell: PlaceImage = {
  src: `${F}/money-methods/sell-cars-to-moses.webp`,
  alt: "Moses standing in a garage doorway beside a prompt to sell a Shifter",
};
const starlet: PlaceImage = {
  src: `${F}/properties/starlet-motel.webp`,
  alt: "The Starlet Motel sign beside the road, with the motel office behind it",
};
const sarenas: PlaceImage = {
  src: `${F}/places/sarenas-bargain-store.webp`,
  alt: "Inside Sarena's Bargain Store, with a sale sign, clothes racks, and snack shelves",
};
const gellhorn: PlaceImage = {
  src: `${F}/places/gellhorn-outfitters.webp`,
  alt: "Inside Gellhorn Outfitters, with the shop banner behind the counter and rifles on the wall",
};
const fleeca: PlaceImage = {
  src: `${F}/brands/fleeca.webp`,
  alt: "A Fleeca Bank teller counter, with FLEECA BANK lettering on the green wall",
};
const rustyAnchor: PlaceImage = {
  src: `${F}/businesses/the-rusty-anchor.webp`,
  alt: "Inside The Rusty Anchor, with a band on stage and the name on the backdrop",
};
const delights: PlaceImage = {
  src: `${F}/businesses/delights.webp`,
  alt: "The Delights Cabaret sign at night, with neon Girls signs and a marquee",
};

const uncleJacksBayside: PlaceImage = {
  src: `${F}/places/uncle-jacks-liquor-bayside.webp`,
  alt: "Uncle Jack's Liquor in Bayside, with LIQUOR STORE over the windows and a Jack's Got Your Back poster by the door",
};

const PLACE_IMAGES: Record<string, PlaceImage> = {
  "/where-to-find/liquor-stores/uncle-jacks-liquor-bayside": uncleJacksBayside,
  "/where-to-find/gun-stores": bigShots,
  "/where-to-find/gun-stores/chucks-tackle-and-shot": chucks,
  "/where-to-find/gun-stores/big-shots": bigShots,
  "/where-to-find/melee-and-explosives/chucks-tackle-and-shot": chucks,
  "/where-to-find/mod-shops": coastal,
  "/where-to-find/mod-shops/coastal-auto-care": coastal,
  "/where-to-find/pay-n-spray/key-lento": {
    src: `${F}/places/pay-n-spray-key-lento.webp`,
    alt: "Pay 'n' Spray Key Lento",
  },
  "/where-to-find/pay-n-spray/hamlet": {
    src: `${F}/places/pay-n-spray-hamlet.webp`,
    alt: "Pay 'n' Spray Hamlet",
  },
  "/where-to-find/garages/jasons-house": jasonsHouse,
  "/ammu-nation-locations": chucks,
  "/ammu-nation-locations/chucks-tackle-and-shot": chucks,
  "/ammu-nation-locations/big-shots": bigShots,
  "/properties": jasonsHouse,
  // Batch 4 (stills-inventory.md): hub and topic cards that link to these pages.
  "/where-to-find/pay-n-spray": paynsprayKeyLento,
  "/where-to-find/garages": {
    src: `${W}/garages.webp`,
    alt: "Three cars parked on the floor of a luxury garage, with palm trees and the ocean beyond the open bay",
  },
  "/where-to-find/clothing-stores": {
    src: "/images/official/editions/ultimate_edition_stock_305_01.webp",
    alt: "Stock 305 clothing store",
  },
  "/where-to-find/clubs": {
    src: "/images/official/media/screenshots-people-boobie-ike-boobie-ike-02.webp",
    alt: "A Vice City club scene",
  },
  "/where-to-find/bars": {
    src: "/images/official/locations/vice-city.webp",
    alt: "Official screenshot of the Vice City sign at dusk, with a jet overhead",
  },
  "/where-to-find/melee-and-explosives": {
    src: `${W}/melee-and-explosives.webp`,
    alt: "A baseball bat, crowbar, and machete on a crate in a dim storeroom of cases and duffel bags",
  },
  // Batch 5: our own footage replaces the official stills here.
  "/where-to-find/jewelry-stores-and-pawn-shops": {
    src: "/images/footage/jewelry-stores-and-pawn-shops/joyeria-empenos.webp",
    alt: "The Joyería Empeños pawn shop sign on a strip mall next to Zeke's Gadgets",
  },
  "/where-to-find/gas-stations": {
    src: `${W}/gas-stations.webp`,
    alt: "A pastel gas station canopy with pumps at sunset, palm trees behind the lot",
  },
  "/where-to-find/fences": {
    src: `${W}/fences.webp`,
    alt: "Gold watches and jewelry in a glass pawn counter, with a Vice City street at dusk outside",
  },
  "/where-to-find/payday-loans": {
    src: `${W}/payday-loans.webp`,
    alt: "A peach stucco storefront with palm trees and an empty parking lot",
  },
  "/where-to-find/car-washes": {
    src: `${W}/car-washes.webp`,
    alt: "A red sports car covered in foam inside a neon-lit car wash at sunset",
  },
  "/where-to-find/gyms": {
    src: `${W}/gyms.webp`,
    alt: "An open-air gym with dumbbells and benches facing the ocean at sunset",
  },
  "/where-to-find/street-food": {
    src: `${W}/street-food.webp`,
    alt: "A cook grilling skewers beside a food truck on a crowded beach boardwalk at sunset",
  },
  "/where-to-find/liquor-stores": {
    src: `${W}/liquor-stores.webp`,
    alt: "A neon-lit liquor storefront at night, bottles lining the windows on a wet street",
  },
  "/where-to-find/fast-food": {
    src: `${W}/fast-food.webp`,
    alt: "A pastel drive-in diner by the water at sunset, a vintage car parked at the curb",
  },
  "/where-to-find/electronics-stores": {
    src: `${W}/electronics-stores.webp`,
    alt: "A bright electronics showroom with laptops, phones, and headphones on white tables",
  },
  "/where-to-find/footwear-stores": {
    src: `${W}/footwear-stores.webp`,
    alt: "A pastel shoe store with sneakers on lit shelves and a display bench",
  },
  "/where-to-find/cafes": {
    src: `${W}/cafes.webp`,
    alt: "A pastel cafe takeout window with coffee, a croissant, and outdoor tables on a palm-lined street",
  },
  "/where-to-find/hair-salons": {
    src: "/images/footage/hair-salons/pearl-house-hair-salon.webp",
    alt: "Jason walking up to the Pearl House Hair Salon",
  },
  "/businesses/pay-n-spray": paynsprayGarage,
  "/wanted-system": {
    src: `${F}/places/wanted-hamlet-police.webp`,
    alt: "Jason escaping the Hamlet Police Department in the Imponte Phoenix with a wanted level",
  },
  // Gameplay stills, 22 Nov 2026. Our own footage of these exact places.
  "/businesses/watkins-auto-parts": {
    src: `${F}/businesses/watkins-auto-parts.webp`,
    alt: "The Watkins Auto Parts building, with a van parked at the open garage door",
  },
  "/activities/stealing-cars-to-sell": mosesSell,
  "/properties/starlet-motel": starlet,
  "/businesses/starlet-motel": starlet,
  "/phone/banking-app": {
    src: `${F}/phone/banking-app.webp`,
    alt: "BuckMe",
  },
  "/where-to-find/convenience-stores": sarenas,
  "/where-to-find/convenience-stores/sarenas-bargain-store": sarenas,
  "/ammu-nation-locations/gellhorn-outfitters": gellhorn,
  "/where-to-find/gun-stores/gellhorn-outfitters": gellhorn,
  "/where-to-find/pay-n-spray/salton": {
    src: `${F}/places/pay-n-spray-salton.webp`,
    alt: "The Pay 'n' Spray garage in Salton, with a yellow Pegassi Charred Toros in the service bay",
  },
  // Gameplay stills, 23 Nov 2026. Our own footage of these exact places.
  "/brands/fleeca": fleeca,
  "/businesses/fleeca": fleeca,
  "/businesses/the-rusty-anchor": rustyAnchor,
  "/where-to-find/clubs/the-rusty-anchor": rustyAnchor,
  "/where-to-find/bars/the-rusty-anchor": rustyAnchor,
  "/businesses/delights": delights,
  "/where-to-find/clubs/delights-cabaret": delights,
  "/where-to-find/cafes/key-lento-candy": {
    src: `${F}/cafes/key-lento-candy.webp`,
    alt: "The pink Key Lento Candy storefront, with Ice Cream, Chocolate, and Gifts signs",
  },
  "/where-to-find/cafes/asian-fusion": {
    src: `${F}/cafes/asian-fusion.webp`,
    alt: "A roadside sign for Asian Fusion, with Food Store, beer, cigarettes, and wine",
  },
  "/characters/moses-watkins": {
    src: `${F}/characters/moses-watkins.webp`,
    alt: "Moses Watkins in a garage, facing the camera, with stacked tires behind him",
  },
  "/where-to-find/convenience-stores/leonida-truck-stop": {
    src: `${F}/convenience-stores/leonida-truck-stop.webp`,
    alt: "The Leonida Truck Stop, with the store awning, a fuel canopy, and a yellow pickup in front",
  },
  "/where-to-find/electronics-stores/zekes-gadgets": {
    src: `${F}/electronics-stores/zekes-gadgets.webp`,
    alt: "The Zekes Gadgets storefront, with a We Do Repairs sign",
  },
  "/where-to-find/hair-salons/pearl-house-hair-salon": {
    src: `${F}/hair-salons/pearl-house-hair-salon.webp`,
    alt: "The Pearl House Hair Salon window, with an Open sign and a white SUV in the lot",
  },
  "/where-to-find/jewelry-stores-and-pawn-shops/joyeria-empenos": {
    src: `${F}/jewelry-stores-and-pawn-shops/joyeria-empenos.webp`,
    alt: "The Joyeria Empenos pawn shop front, with a pawn shop banner above the windows",
  },
  "/locations/la-perle": {
    src: `${F}/locations/la-perle.webp`,
    alt: "Highway signs for La Perle and Mariana County, with a red convertible in front",
  },
  "/locations/southside-vice-city": {
    src: `${F}/locations/southside-vice-city.webp`,
    alt: "A highway sign for Southside and Peacock Bay, with the Vice City skyline behind it",
  },
  "/locations/watson-bay": {
    src: `${F}/locations/watson-bay.webp`,
    alt: "An overhead sign for 82 East toward Watson Bay and Hamlet",
  },
  "/manufacturers/karin": {
    src: `${F}/manufacturers/karin.webp`,
    alt: "The rear of a white Karin pickup, with KARIN stamped on the tailgate",
  },
  "/where-to-find/mod-shops/whisler-motorsport": {
    src: `${F}/mod-shops/whisler-motorsport.webp`,
    alt: "A blue Pegassi SUV inside a lit garage",
  },
  "/where-to-find/payday-loans/cash-flow": {
    src: `${F}/payday-loans/cash-flow.webp`,
    alt: "The Cash Flow window, with Payday Loans lettering and a 100% Approval sign",
  },
};

export function imageForPath(path: string): PlaceImage | undefined {
  if (PLACE_IMAGES[path]) return PLACE_IMAGES[path];
  if (path === "/ammu-nation-locations" || path.startsWith("/ammu-nation-locations/")) {
    return {
      src: "/images/challenges/challenge-well-armed.webp",
      alt: "A gun-shop wall of rifles above a glass counter of pistols and ammunition",
    };
  }
  if (path === "/shooting-ranges" || path.startsWith("/shooting-ranges")) {
    return {
      src: "/images/where-to-find/shooting-ranges.webp",
      alt: "An indoor shooting range with paper targets, a bench, and ear protection",
    };
  }
  return undefined;
}

/**
 * Photo for one /where-to-find place page. Prefer a still of that exact shop,
 * then fall back to the parent category photo so the detail hero is never blank.
 */
export function imageForWherePlace(
  topicSlug: string,
  placeSlug: string,
  pinImage?: { src?: string; alt?: string }
): PlaceImage | undefined {
  const pinned = pinImage?.src ? { src: pinImage.src, alt: pinImage.alt ?? "" } : undefined;
  return (
    PLACE_IMAGES[`/where-to-find/${topicSlug}/${placeSlug}`] ??
    pinned ??
    PLACE_IMAGES[`/where-to-find/${topicSlug}`]
  );
}
