/**
 * Layered pin categories for the Leonida map. Pure data, no imports, so the
 * model can build its category list from it. Pins for these layers live in
 * public/maps/layer-pins.json and are drawn on the canvas, not as DOM nodes.
 */

export const MAP_GROUPS = [
  { id: "places", label: "Places" },
  { id: "story", label: "Story" },
  { id: "stunts", label: "Stunts" },
  { id: "collectibles", label: "Collectibles" },
  { id: "crime", label: "Crime" },
  { id: "activities", label: "Activities" },
  { id: "vehicles", label: "Vehicles" },
  { id: "animals", label: "Animals" },
  { id: "shops", label: "Shops and services" },
  { id: "gear", label: "Gear" },
] as const;

export type MapGroupId = (typeof MAP_GROUPS)[number]["id"];

export const LAYER_DEFS = [
  { id: "stunt-jumps", label: "Stunt jumps", entityType: "activity", group: "stunts", item: "Stunt jump", blurb: "Ramps and gaps to jump", href: "/collectibles/stunt-jumps", defaultOn: false, color: "#38bdf8" },
  { id: "under-bridges", label: "Under the bridges", entityType: "activity", group: "stunts", item: "Under the bridge", blurb: "Bridges to fly or drive under", href: "/collectibles/under-the-bridges", defaultOn: false, color: "#2dd4bf" },
  { id: "knife-flights", label: "Knife flights", entityType: "activity", group: "stunts", item: "Knife flight", blurb: "Tight gaps between towers", href: "/collectibles/knife-flights", defaultOn: false, color: "#60a5fa" },
  { id: "base-jumps", label: "Base jumps", entityType: "activity", group: "stunts", item: "Base jump", blurb: "Jump-off points for a parachute", href: "/collectibles/base-jumps", defaultOn: false, color: "#818cf8" },
  { id: "cards", label: "Collectible cards", entityType: "collectible", group: "collectibles", item: "Collectible card", blurb: "Card pickups, by set", href: "/collectibles/card-sets", defaultOn: false, color: "#facc15" },
  { id: "flamingos", label: "Cocaine flamingos", entityType: "collectible", group: "collectibles", item: "Cocaine flamingo", blurb: "Flamingo statues", href: "/collectibles/cocaine-flamingos", defaultOn: false, color: "#f472b6" },
  { id: "street-art", label: "Street art", entityType: "collectible", group: "collectibles", item: "Street art", blurb: "Painted walls and installations", href: "/collectibles", defaultOn: false, color: "#e879f9" },
  { id: "murals", label: "1010 murals", entityType: "collectible", group: "collectibles", item: "Mural", blurb: "The five 1010 murals", href: "/collectibles/1010-murals", defaultOn: false, color: "#c084fc" },
  { id: "waink", label: "WAiNK scans", entityType: "collectible", group: "collectibles", item: "WAiNK scan", blurb: "Things to scan with the camera", href: "/collectibles/waink-locations", defaultOn: false, color: "#4ade80" },
  { id: "meteorites", label: "Meteorites", entityType: "collectible", group: "collectibles", item: "Meteorite fragment", blurb: "Fragments to pick up", href: "/collectibles", defaultOn: false, color: "#fb923c" },
  { id: "doubloons", label: "Doubloons", entityType: "collectible", group: "collectibles", item: "Doubloons", blurb: "Coin stashes", href: "/collectibles", defaultOn: false, color: "#fbbf24" },
  { id: "magazines", label: "Magazines and books", entityType: "collectible", group: "collectibles", item: "Magazine or book", blurb: "Magazines, books and comics", href: "/collectibles/magazines-books-comics", defaultOn: false, color: "#a78bfa" },
  { id: "watches", label: "Luxury watches", entityType: "collectible", group: "collectibles", item: "Luxury watch", blurb: "Watches to find", href: "/collectibles/luxury-watches", defaultOn: false, color: "#fcd34d" },
  { id: "treasures", label: "Kenton treasures", entityType: "collectible", group: "collectibles", item: "Kenton treasure", blurb: "Treasure sites for Captain Kenton", href: "/collectibles", defaultOn: false, color: "#f59e0b" },
  { id: "underwater", label: "Underwater finds", entityType: "collectible", group: "collectibles", item: "Underwater find", blurb: "Things to dive for", href: "/collectibles/burg-underwater-labs", defaultOn: false, color: "#22d3ee" },
  { id: "safes", label: "Safes", entityType: "collectible", group: "crime", item: "Safe", blurb: "Safes to crack", href: "/collectibles", defaultOn: false, color: "#94a3b8" },
  { id: "gang-ops", label: "Gang operations", entityType: "location", group: "crime", item: "Gang operation", blurb: "Illegal operations and compounds", href: "/collectibles/gang-operations", defaultOn: false, color: "#f87171" },
  { id: "standouts", label: "Standout vehicles", entityType: "vehicle", group: "vehicles", item: "Standout vehicle", blurb: "One-off vehicles", href: "/vehicles", defaultOn: false, color: "#fbbf24" },
  { id: "car-meets", label: "Car meets", entityType: "vehicle", group: "vehicles", item: "Car meet", blurb: "Meets and street races", href: "/vehicles", defaultOn: false, color: "#fb923c" },
  { id: "rare-animals", label: "Rare animals", entityType: "animal", group: "animals", item: "Rare animal", blurb: "Unique and albino sightings", href: "/collectibles/snapmatic-animals", defaultOn: false, color: "#34d399" },
  { id: "hoops", label: "Basketball hoops", entityType: "activity", group: "activities", item: "Basketball hoop", blurb: "Hoops to shoot at", href: "/activities", defaultOn: false, color: "#fb923c" },
  { id: "drone-races", label: "Drone races", entityType: "activity", group: "activities", item: "Drone race", blurb: "Top Fun drone courses", href: "/collectibles/top-fun-drone-races", defaultOn: false, color: "#22d3ee" },
  { id: "fishing", label: "Fishing spots", entityType: "activity", group: "activities", item: "Fishing spot", blurb: "Places to fish", href: "/activities", defaultOn: false, color: "#38bdf8" },
  { id: "ranges", label: "Shooting ranges", entityType: "activity", group: "activities", item: "Shooting range", blurb: "Places to practise", href: "/shooting-ranges", defaultOn: false, color: "#fb7185" },
  { id: "meditation", label: "Meditation spots", entityType: "activity", group: "activities", item: "Meditation spot", blurb: "Places to meditate", href: "/collectibles/meditation-spots", defaultOn: false, color: "#a5b4fc" },
  { id: "races", label: "Races and trials", entityType: "activity", group: "activities", item: "Race", blurb: "Race and trial starts", href: "/collectibles/race-challenges", defaultOn: false, color: "#f97316" },
  { id: "leisure", label: "Arcades, golf and gyms", entityType: "activity", group: "activities", item: "Leisure spot", blurb: "Arcades, pool, golf and gyms", href: "/activities", defaultOn: false, color: "#2dd4bf" },
  { id: "gun-stores", label: "Gun stores", entityType: "store", group: "shops", item: "Gun store", blurb: "Where to buy weapons", href: "/stores", defaultOn: false, color: "#fb7185" },
  { id: "pawn-shops", label: "Pawn shops", entityType: "store", group: "shops", item: "Pawn shop", blurb: "Places to sell items", href: "/stores", defaultOn: false, color: "#d4d4d8" },
  { id: "jewelry", label: "Jewelry stores", entityType: "store", group: "shops", item: "Jewelry store", blurb: "Jewellers", href: "/stores", defaultOn: false, color: "#67e8f9" },
  { id: "convenience", label: "Convenience and gas", entityType: "store", group: "shops", item: "Convenience store", blurb: "Corner shops and fuel", href: "/stores", defaultOn: false, color: "#86efac" },
  { id: "clothing", label: "Clothing stores", entityType: "store", group: "shops", item: "Clothing store", blurb: "Places to change your look", href: "/stores", defaultOn: false, color: "#f0abfc" },
  { id: "barbers", label: "Barbers and tattoos", entityType: "store", group: "shops", item: "Barber or tattoo shop", blurb: "Hair and ink", href: "/stores", defaultOn: false, color: "#fda4af" },
  { id: "car-services", label: "Car services", entityType: "store", group: "shops", item: "Car service", blurb: "Paint, mods, garages and washes", href: "/stores", defaultOn: false, color: "#fde047" },
  { id: "food-drink", label: "Food and drink", entityType: "store", group: "shops", item: "Food and drink spot", blurb: "Cafes, bars and street food", href: "/stores", defaultOn: false, color: "#fdba74" },
  { id: "scoop", label: "SCOOP containers", entityType: "collectible", group: "collectibles", item: "SCOOP container", blurb: "Locked shipping containers", href: "/collectibles", defaultOn: false, color: "#d97706" },
  { id: "packages", label: "Hidden packages", entityType: "collectible", group: "collectibles", item: "Hidden package", blurb: "One-off pickups", href: "/collectibles", defaultOn: false, color: "#f43f5e" },
  { id: "loot", label: "Yellow lockboxes", entityType: "collectible", group: "collectibles", item: "Yellow lockbox", blurb: "Small lockboxes with a random stash", href: "/collectibles", defaultOn: false, color: "#fcd34d" },
  { id: "kitty", label: "Kitty Litter labs", entityType: "location", group: "crime", item: "Kitty Litter lab", blurb: "Tyrone's drug labs", href: "/collectibles/kitty-litter-labs", defaultOn: false, color: "#d946ef" },
  { id: "bottles", label: "Messages in a bottle", entityType: "collectible", group: "collectibles", item: "Message in a bottle", blurb: "Bottles along the shore", href: "/collectibles", defaultOn: false, color: "#06b6d4" },
  { id: "weapon-finds", label: "Weapon finds", entityType: "weapon", group: "gear", item: "Weapon find", blurb: "Weapons lying in the world", href: "/weapons", defaultOn: false, color: "#ef4444" },
  { id: "car-parts", label: "Classic car parts", entityType: "vehicle", group: "vehicles", item: "Classic car part", blurb: "Pieces of Wyman's classic cars", href: "/vehicles", defaultOn: false, color: "#fb923c" },
  { id: "banks", label: "Banks", entityType: "location", group: "crime", item: "Bank", blurb: "Bank branches", href: "/guides/heists-and-robberies", defaultOn: false, color: "#64748b" },
  { id: "payday", label: "Payday loans", entityType: "store", group: "crime", item: "Payday loan shop", blurb: "Loan shops with marked bills", href: "/where-to-find/payday-loans", defaultOn: false, color: "#eab308" },
  { id: "eggs", label: "Easter eggs", entityType: "collectible", group: "collectibles", item: "Easter egg", blurb: "Oddities and secrets", href: "/guides/easter-eggs", defaultOn: false, color: "#a855f7" },
  { id: "book-swaps", label: "Book swaps", entityType: "collectible", group: "collectibles", item: "Book swap", blurb: "Little libraries", href: "/collectibles/book-swaps", defaultOn: false, color: "#8b5cf6" },
  { id: "playlists", label: "Playlist posters", entityType: "collectible", group: "collectibles", item: "Playlist poster", blurb: "Posters that unlock a playlist", href: "/collectibles/unique-playlists", defaultOn: false, color: "#ec4899" },
  { id: "tow-atms", label: "Towable ATMs", entityType: "activity", group: "activities", item: "Towable ATM", blurb: "ATMs you can drag off", href: "/guides/heists-and-robberies", defaultOn: false, color: "#14b8a6" },
] as const;

export type LayerId = (typeof LAYER_DEFS)[number]["id"];
