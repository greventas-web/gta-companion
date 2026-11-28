import type { LongGuide } from "./types";

export const modShopsGuide: LongGuide = {
  slug: "mod-shops-and-customization",
  path: "/guides/mod-shops-and-customization",
  title: "GTA 6 Mod Shops: Customize, Repair and Refuel Your Car",
  heading: "Mod shops, Pay 'n' Spray, repairs and fuel",
  description:
    "Everything about looking after a car in GTA 6: all 14 mod shops and what each one specializes in, why a tracked car can't be modded, what a Pay 'n' Spray does, the cheapest ways to repair, and how fuel and gas stations work. Unofficial.",
  keywords: [
    "GTA 6 mod shops",
    "GTA 6 customize car",
    "GTA 6 Pay n Spray",
    "GTA 6 repair car",
    "GTA 6 refuel",
    "GTA 6 gas stations",
    "GTA 6 Coastal Auto Care",
    "GTA 6 Whisler Motorsport",
  ],
  updated: "2026-11-28",
  image: "/images/footage/mod-shops/whisler-motorsport.webp",
  imageAlt: "Two blue Pegassi Toros on the shop floor at Whisler Motorsport",
  kind: "mod",
  intro: [
    "Cars in GTA 6 take more looking after than in GTA V. They burn fuel, the engine wears down as you crash, police remember a car they've seen, and a stolen car with a tracker is off limits to every mod shop. None of it is hard once you know which building does what.",
    "Short version: mod shops tune, Pay 'n' Sprays repair and respray, and gas pumps refuel and patch up light damage. Here's each one in the order you meet them, with what we saw in our run and the counts published guides agree on.",
  ],
  facts: [
    { label: "Mod shops", value: "14 (12 in the Standard Edition)" },
    { label: "Pay 'n' Sprays", value: "19" },
    { label: "First mod shop", value: "Coastal Auto Care, Key Lento" },
    { label: "Tracked car", value: "Register it before modding" },
    { label: "Fuel gauge", value: "Press D-pad Down" },
    { label: "Refuel", value: "X / A at a pump" },
  ],
  sections: [
    {
      id: "first-shop",
      heading: "Your first mod shop: Coastal Auto Care",
      paragraphs: [
        "The Chapter 1 mission Just A Scratch sends Jason's Vapid Ganado to Coastal Auto Care in Key Lento, where Joey works. You park outside the green shutter, talk to him, drive in and do a repair and respray as part of the mission. After that it stays on the map as a working mod shop.",
        "You don't unlock the other shops. Each one appears on the map with an orange car icon once you reach its area. The map's Vehicles tab lists every shop and Pay 'n' Spray you've found, sorted by distance, so you can set a route straight from there.",
      ],
      image: {
        src: "/images/footage/places/coastal-auto-care.webp",
        alt: "Jason's truck pulling up to Coastal Auto Care in Key Lento under strings of bunting",
        caption: "Coastal Auto Care in Key Lento, the first mod shop.",
        width: 1280,
        height: 720,
      },
    },
    {
      id: "all-shops",
      heading: "All 14 mod shops and their specialties",
      paragraphs: [
        "Any shop will work on any car it's allowed to touch, but each has a specialty. Bring a car that fits it and exclusive parts show up in the menu. In the map index, a blue wrench next to a shop means it specializes in what you're driving. Check for it before driving across the state.",
      ],
      table: {
        caption: "Mod shops, as listed by published guides and checked against our map",
        head: ["Shop", "Specialty", "Area"],
        rows: [
          ["Coastal Auto Care", "Retro", "Key Lento"],
          ["Capri Classic", "Muscle cars", "Capri"],
          ["Euroform Automotive", "Luxury cars", "Little Cuba"],
          ["Two Wheel Fury Motorsport", "Sports bikes", "Southside"],
          ["Vice Auto Customs", "Tuners", "Balsero"],
          ["Lowballers Customs", "Lowriders", "Salton"],
          ["Vice Vinyl", "Wraps and liveries", "Bayside"],
          ["Stockyard Speedshop", "Hot rods", "Stockyard"],
          ["Rideout Customs", "Donks, rims and interiors (Ultimate Edition)", "Crosstown"],
          ["Whisler Motorsport", "Race cars", "Near Port Gellhorn"],
          ["Dirt Merchants", "Dirt bikes", "Near Port Gellhorn"],
          ["Wasteland Off-Road", "Off-roaders", "Port Gellhorn"],
          ["Ledford Motorcycle Workshop", "Choppers and classic bikes", "Grayson"],
          ["One-Eyed Willie's Auto Shop", "Off-road and hand-painted liveries (Ultimate Edition)", "By Lake Leonida"],
        ],
      },
    },
    {
      id: "modding",
      heading: "What you can change, and the tracker rule",
      paragraphs: [
        "Drive in and the shop offers to fix any damage first. Then the menu has six tabs: Pro Builds (ready-made packages in the shop's style), Cosmetics (paint, liveries and plates), Bodywork, Performance (engine, transmission and boost), Wheels and Interior. Whisler's Pro Builds, for example, come as standard, advanced and elite track packages, and its tire list covers track, drag and rally rubber.",
        "The shop won't open the menu for a stolen car with a tracker. Scan the car with WAiNK before you take it anywhere: the scan shows whether the tracker is none, standard or advanced. Moses at Watkins Auto Parts registers untracked cars from Chapter 2. From Chapter 3, any Pay 'n' Spray registers cars with a standard tracker. Advanced trackers are tied to Randy's jobs and the key cloner.",
      ],
      unconfirmed:
        "Not confirmed yet: one guide warns that Jason's Chapter 1 truck, and any upgrades on it, don't stay with you for the whole game. We only have one source for that, so we'd hold off on big upgrades to the Ganado until it's clear.",
    },
    {
      id: "pay-n-spray",
      heading: "Pay 'n' Spray: repair, respray, register, sell",
      paragraphs: [
        "There are 19 Pay 'n' Sprays, marked with a spray can. Pull into the lot and the Services tab opens with Repair, Respray, Register and Sell. A respray clears the car's heat, so the police stop recognizing it, but the doors won't open while the cops can see you. Break line of sight first. That makes it the place to head once you've slipped a chase.",
        "Our first visit was the Hamlet garage with the red Phoenix from Unwanted Attention, which gets repaired and resprayed there before you deliver it.",
      ],
      image: {
        src: "/images/footage/places/pay-n-spray-hamlet-garage.webp",
        alt: "The red Imponte Phoenix with a gold firebird on the hood inside the Hamlet Pay 'n' Spray",
        caption: "The Phoenix in the Hamlet Pay 'n' Spray during Unwanted Attention.",
        width: 1280,
        height: 720,
      },
    },
    {
      id: "repairs",
      heading: "Repairs: the cheap way and the full fix",
      paragraphs: [
        "Press Down on the D-pad while driving to see the engine icon above the minimap. Green is fine, orange is moderate damage, a red circle is critical and a red cross means the engine is dead. A badly damaged car slows down, steers badly and eventually catches fire.",
      ],
      bullets: [
        "Gas pump: pull up, press X or A and pick Repair. Cheap, but it won't fix critical damage.",
        "Joey: in Chapter 1, call him from Contacts after Just A Scratch and he fixes Jason's truck and brings it to you. He doesn't fill the tank.",
        "Scooter Bros: from Chapter 2, the app repairs and delivers a registered car and brings back a destroyed one for a fee. An unregistered stolen car that's destroyed is gone, trunk and all.",
        "Pay 'n' Spray or mod shop: fixes any level of damage.",
      ],
    },
    {
      id: "fuel",
      heading: "Fuel and gas stations",
      paragraphs: [
        "Yes, cars use gas. The same D-pad Down press shows a pump icon: green is fine, yellow is low and red is empty. Gas stations are in the map's Vehicles tab. Stop beside a pump, press X or A, and a Services menu offers Refuel and Repair. Ours showed Refuel at $47, and Jason holds the nozzle while the tank fills.",
        "Fuel lasts a long time; PC Gamer called refueling barely necessary. The pump's repair option is the more useful half of that menu.",
      ],
      image: {
        src: "/images/footage/guides/gas-station-services.webp",
        alt: "Jason's truck stopped beside a gas pump with the Services prompt on screen",
        caption: "Pulling up to a pump brings up the Services prompt.",
        width: 1280,
        height: 720,
      },
    },
  ],
  faqs: [
    {
      question: "How many mod shops are in GTA 6?",
      answer: "14. Twelve are in every edition, and Rideout Customs and One-Eyed Willie's Auto Shop need the Ultimate Edition.",
    },
    {
      question: "Why can't I mod my car?",
      answer: "It probably has a tracker. Register it first: Moses takes untracked cars from Chapter 2, and Pay 'n' Sprays register standard-tracker cars from Chapter 3.",
    },
    {
      question: "How do you repair your car?",
      answer: "Use the Repair option at a gas pump for light damage, or a Pay 'n' Spray or mod shop for anything serious. In Chapter 1 you can call Joey.",
    },
    {
      question: "Do cars run out of gas in GTA 6?",
      answer: "Yes. Press D-pad Down to check the pump icon, and refuel with X or A at any gas station.",
    },
    {
      question: "Does a respray lose the cops?",
      answer: "It clears the car's heat so police stop recognizing it, but you have to break line of sight before the Pay 'n' Spray will let you in.",
    },
  ],
  related: [
    { href: "/where-to-find/pay-n-spray", title: "Pay 'n' Spray shops", kind: "mod" },
    { href: "/guides/best-cars-to-steal#keeping", title: "Register a car", kind: "vehicle" },
    { href: "/guides/best-cars-to-steal", title: "Best cars to steal", kind: "vehicle" },
    { href: "/guides/best-cars-to-steal#break-in", title: "Key cloner", kind: "vehicle" },
    { href: "/guides/phone-and-apps#scooter-bros", title: "Scooter Bros", kind: "phone" },
    { href: "/wanted-system", title: "Wanted system", kind: "activity" },
  ],
  replaces: ["customize-car", "repair-car", "refuel"],
  sources: [
    { label: "Our PS5 playthrough: Coastal Auto Care, the Hamlet Pay 'n' Spray, Whisler Motorsport and gas stations" },
    { label: "gta.guide, all mod shops and Pay 'n' Sprays", href: "https://gta.guide/gta-6/guides/tuning-and-pay-n-spray" },
    { label: "TotalGTA, mod shop and Pay 'n' Spray locations", href: "https://totalgta.com/gta-6-mod-shop-and-pay-n-spray-locations/" },
    { label: "games.gg, mod shop locations and specialties", href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-mod-shops-locations-specialties/" },
    { label: "Gtalytics, all 14 mod shops", href: "https://gtalytics.gg/posts/gta-6-mod-shop-guide-all-14-shops-unique-parts-builds" },
    { label: "Beebom, how to register a car", href: "https://beebom.com/gta-6-register-car/" },
    { label: "How To Video Game, Pay 'n' Spray and tracked cars", href: "https://howtovideogame.com/gta-6-pay-n-spray-tracked-cars/" },
    { label: "Tech4Gamers, WAiNK scanner", href: "https://gta.tech4gamers.com/gta-6/other/waink/" },
    { label: "Tech4Gamers, how to repair cars", href: "https://gta.tech4gamers.com/gta-6/guides/repair-cars/" },
    { label: "GTA6Walk, repair and refuel", href: "https://gta6walk.com/vehicles/repair-and-refuel/" },
    { label: "PC Gamer, refueling and repairs", href: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-refuel-repair-cars/" },
    { label: "Beebom, Just a Scratch mission", href: "https://beebom.com/gta-6-just-a-scratch-mission/" },
    { label: "gta.guide, Scooter Bros", href: "https://gta.guide/gta-6/guides/scooter-bros" },
  ],
};
