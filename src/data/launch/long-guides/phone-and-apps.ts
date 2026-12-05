import type { LongGuide } from "./types";

export const phoneAndAppsGuide: LongGuide = {
  slug: "phone-and-apps",
  path: "/guides/phone-and-apps",
  title: "GTA 6 Phone and Apps: Every App and How to Unlock It",
  heading: "The GTA 6 phone: every app, what it does and when you get it",
  description:
    "How the GTA 6 phone works: opening it, all 14 apps and when each unlocks, WhatUp and Contacts, BuckMe banking and its limits, RydeMe fast travel, calling your car with Scooter Bros, and scanning cars with WAiNK. Unofficial.",
  keywords: [
    "GTA 6 phone",
    "GTA 6 phone apps",
    "GTA 6 WhatUp",
    "GTA 6 RydeMe",
    "GTA 6 fast travel",
    "GTA 6 Scooter Bros",
    "GTA 6 call your car",
    "GTA 6 WAiNK scan car",
  ],
  updated: "2026-11-28",
  image: "/images/footage/phone/phone-home.webp",
  imageAlt: "The GTA 6 phone home screen held up in a car, with a Reminders widget and fourteen app icons",
  kind: "phone",
  intro: [
    "The phone does more work in GTA 6 than in any earlier GTA. It's your bank, your taxi, your car delivery service and the scanner that tells you whether a car is worth stealing. Most of the useful apps arrive through the story, so if something's missing, it usually just means you haven't reached that mission yet.",
    "Our home screen in the picture above shows 14 icons and a Reminders widget, which lines up with the 14 apps published lists count. Here's each one that matters, in the order you'll use them.",
  ],
  facts: [
    { label: "Open phone", value: "D-pad Up" },
    { label: "WAiNK shortcut", value: "Hold D-pad Up" },
    { label: "Close", value: "Circle / B" },
    { label: "BuckMe and RydeMe", value: "Buck Me, Chapter 1" },
    { label: "Scooter Bros", value: "Moses, Chapter 2" },
    { label: "Skip a RydeMe trip", value: "$100 extra" },
  ],
  sections: [
    {
      id: "basics",
      heading: "Opening and using the phone",
      paragraphs: [
        "Press Up on the D-pad to bring the phone up, on foot or in a car. Move to an app and press X or A to open it, and press Circle or B to put the phone away. Hold Up instead of tapping it and you go straight to the WAiNK scanner, which is the shortcut you'll use most when you're looking for a car to take.",
        "The world keeps going while the phone is out. Don't check messages in the middle of a firefight or at 90 on the highway.",
        "The Weather app shows the conditions where you are and a short forecast. Weather in Leonida changes as you play and is local, so it can pour in one area while the next stays dry, and storms leave puddles behind.",
      ],
    },
    {
      id: "apps",
      heading: "All the apps",
      paragraphs: [
        "These are the apps published lists agree on and what each is for. The unlock points come from a published app list, and each story unlock is backed by a second guide.",
      ],
      table: {
        caption: "GTA 6 phone apps",
        head: ["App", "What it does", "When you get it"],
        rows: [
          ["WhatUp", "Messages: mission leads, tips, check-ins", "From the start"],
          ["Contacts", "Calls. Most random calls go to voicemail", "From the start"],
          ["Camera and Gallery", "Selfies, and photos people send you", "From the start"],
          ["Fitness", "Strength, cardio and Focus levels", "From the start"],
          ["Snapmatic", "Social feed from people you know", "From the start"],
          ["News and Weather", "Local stories and the forecast", "From the start"],
          ["WAiNK", "Scans cars and style magazines", "Early Chapter 1"],
          ["BuckMe", "Bank account and Family Savings", "Buck Me, Chapter 1"],
          ["RydeMe", "Taxi and fast travel", "Buck Me, Chapter 1"],
          ["Scooter Bros", "Delivers your registered car", "Moses, Chapter 2"],
          ["Vice City Real Estate", "Buys garages", "Moses's '82 Crawler job, Chapter 2"],
          ["Settings", "Wallpaper and ringtone", "From the start"],
        ],
      },
      unconfirmed:
        "Not confirmed yet: whether WAiNK is on the phone from the first minute or arrives during Unwanted Attention, when Cal has Jason scan the Phoenix. Guides disagree, so we've put it as early Chapter 1.",
    },
    {
      id: "whatup",
      heading: "WhatUp and calling your partner",
      paragraphs: [
        "WhatUp is where the game talks to you. Characters text missions, tips and side activity leads, and Jason and Lucia text each other. Answer your partner reasonably quickly, because ignored messages count against the relationship. To get your partner to come to you, call them from Contacts or use the meet-up option in the partner menu (hold Right on the D-pad). They'll head to you, or to your waypoint if one is set.",
      ],
    },
    {
      id: "buckme",
      heading: "BuckMe: your bank account",
      paragraphs: [
        "The Chapter 1 mission Buck Me opens the account. Deposit cash at any ATM: open BuckMe, pick ATM Finder and it sets a route to the nearest one, then press Triangle or Y at the machine to deposit or withdraw, up to $20,000 at a time. Bank what you carry often, because cash on you is lost when you're Wasted or Busted. Payments come out of the checking account. Family Savings is separate, is tied to the story and can't be withdrawn.",
        "The checking account starts with a $15,000 limit. Coffee Break in Chapter 2 raises it to $100,000 and Credit Check in Chapter 3 to $500,000. Money that arrives while you're at the cap waits until the limit goes up.",
      ],
      image: {
        src: "/images/footage/phone/banking-app.webp",
        alt: "The purple BuckMe splash screen on the phone",
        caption: "BuckMe opening on the phone.",
        width: 1200,
        height: 750,
      },
    },
    {
      id: "rydeme",
      heading: "RydeMe: fast travel",
      paragraphs: [
        "RydeMe is GTA 6's fast travel, and it arrives with BuckMe in the same mission. Open it, pick your safehouse, your map marker or another destination, and get in the car that comes for you. You can sit through the ride, or hold L2 or LT and press Triangle or Y to skip it for $100 on top of the fare.",
      ],
      image: {
        src: "/images/footage/phone/ryde-me.webp",
        alt: "The RydeMe app open on a phone held in both hands",
        caption: "The RydeMe app.",
        width: 720,
        height: 450,
      },
    },
    {
      id: "scooter-bros",
      heading: "Scooter Bros: calling your car",
      paragraphs: [
        "In Chapter 1 the way to get Jason's truck brought over is to call Joey from Contacts. From Chapter 2, after the Moses mission, you get the Scooter Bros app. Open it, pick a registered car and choose Request, and it's delivered to you. The price goes up with distance and damage, and the app can repair the car and bring back one that's been destroyed.",
        "Scooter Bros Premium costs $12,500 once and gives three service credits a day, which also cover getting a car out of the impound. If you lose cars to the police often, it pays for itself.",
      ],
    },
    {
      id: "waink",
      heading: "WAiNK: scanning cars",
      paragraphs: [
        "Point the WAiNK camera at a car and press R1 or RB to scan it. The scan shows the make and model, whether it's locked, alarmed or keyless, the tracker (none, standard or advanced), roughly what it would sell for and what registering it would cost. It's the quickest way to decide whether a car is worth the trouble. Moses won't take anything with a tracker, and mod shops won't touch a tracked car until it's registered.",
        "WAiNK also scans style magazines. Those covers unlock new hairstyles and, for Lucia, makeup at salons, which our clothes and style guide covers.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do you open the phone in GTA 6?",
      answer: "Press Up on the D-pad. Hold Up to jump straight into the WAiNK scanner, and press Circle or B to put it away.",
    },
    {
      question: "Is there fast travel in GTA 6?",
      answer: "Yes. Order a RydeMe from the phone after the Chapter 1 mission Buck Me, and skip the ride for $100 extra.",
    },
    {
      question: "How do you call your car?",
      answer: "Open Scooter Bros, pick a registered car and choose Request. The app unlocks after the Chapter 2 mission Moses. Before that, call Joey.",
    },
    {
      question: "Is Scooter Bros Premium worth it?",
      answer: "If you call your car a lot, yes. It costs $12,500 once and covers three services a day, impound pickups included.",
    },
    {
      question: "What does a WAiNK car scan show?",
      answer: "The make, whether it's locked, alarmed or keyless, the tracker type, its sell value and the cost to register it.",
    },
    {
      question: "Does the phone pause the game?",
      answer: "No. The world keeps running while the phone is out.",
    },
  ],
  related: [
    { href: "/guides/mod-shops-and-customization", title: "Mod shops and repairs", kind: "mod" },
    { href: "/guides/jason-and-lucia", title: "Jason and Lucia", kind: "character" },
    { href: "/guides/clothing-hair-tattoos#styles", title: "Discovered styles", kind: "clothing" },
    { href: "/guides/best-cars-to-steal#break-in", title: "Key cloner", kind: "vehicle" },
    { href: "/phone", title: "All phone apps", kind: "phone" },
  ],
  replaces: ["use-phone", "whatup", "fast-travel", "call-your-car", "scan-car", "bank-account-atm", "weather"],
  sources: [
    { label: "GamesRadar+, using ATMs", href: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-atm/" },
    { label: "GTA 6 Notebook, using ATMs", href: "https://gta6notebook.com/guides/how-to-use-atms-in-gta-6/" },
    { label: "The Games Wiki, weather and environment", href: "https://thegameswiki.com/gta6/wiki/weather-and-environment" },
    { label: "gta6.house, weather", href: "https://gta6.house/library/items/weather" },
    { label: "Our PS5 playthrough: the phone home screen, BuckMe, RydeMe and Fitness apps" },
    { label: "Polygon, phone apps list", href: "https://www.polygon.com/gta-6-phone-apps-list-how-to-use/" },
    { label: "games.gg, every phone app", href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-phone-apps-every-app-and-what-they/" },
    { label: "Leonipedia, phone and apps", href: "https://leonipedia.com/guides/phone-and-apps/" },
    { label: "VICE, fast travel and RydeMe", href: "https://www.vice.com/en/article/how-to-fast-travel-in-gta-6-and-unlock-the-rydeme-app/" },
    { label: "Game8, how to fast travel", href: "https://game8.co/games/GTA-6/archives/638528" },
    { label: "gta.guide, Scooter Bros", href: "https://gta.guide/gta-6/guides/scooter-bros" },
    { label: "The Click, Scooter Bros app", href: "https://www.theclick.gg/gta-6-scooter-bros-app/" },
    { label: "Game Rant, summoning vehicles", href: "https://gamerant.com/gta-6-summon-personal-vehicles/" },
    { label: "gta.guide, Buck Me walkthrough", href: "https://gta.guide/gta-6/missions/buck-me" },
    { label: "Game Rant, raising the bank account limit", href: "https://gamerant.com/gta-6-bank-account-full-increase-limit-buckme-grand-theft-auto-6/" },
    { label: "Checkpoint Daily, BuckMe account limits", href: "https://thecheckpointdaily.com/en/news/gta-vi-buckme-account-limits/" },
    { label: "Tech4Gamers, scanning vehicles with WAiNK", href: "https://gta.tech4gamers.com/gta-6/guides/scan-vehicles-waink/" },
    { label: "allthings.how, WAiNK car scan", href: "https://allthings.how/gta-6-waink-car-scan/" },
    { label: "VGC, relationship levels and texting", href: "https://www.videogameschronicle.com/guide/gta-6-jason-lucia-relationship-levels-explained-how-to-improve-jason-and-lucias-relationship/" },
  ],
};
