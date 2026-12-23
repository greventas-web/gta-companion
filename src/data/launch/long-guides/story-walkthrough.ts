import type { LongGuide } from "./types";

export const storyWalkthroughGuide: LongGuide = {
  slug: "story-walkthrough",
  path: "/guides/story-walkthrough",
  title: "GTA 6 Story Walkthrough: Chapters 1 to 3, No Late Spoilers",
  heading: "GTA 6 story walkthrough: Chapters 1 to 3",
  description:
    "A spoiler-light route through GTA 6 Chapters 1 to 3: the missions in order, what each one unlocks, the choices that matter, the puzzles in Feng Shui and Pipework, what you can miss, and how saving and replays work. Nothing past Chapter 3. Unofficial.",
  keywords: [
    "GTA 6 walkthrough",
    "GTA 6 story missions",
    "GTA 6 chapter 1",
    "GTA 6 chapter 2",
    "GTA 6 chapter 3",
    "GTA 6 how many chapters",
    "GTA 6 replay missions",
    "GTA 6 Hey Arnold",
    "GTA 6 Feng Shui",
    "GTA 6 Pipework",
  ],
  updated: "2026-11-28",
  image: "/images/footage/properties/jasons-place.webp",
  imageAlt: "Jason walking up to his stilt house in Key Lento on a clear day",
  kind: "mission",
  intro: [
    "This is the route we took through the first three chapters on PS5, with the stuff we wish we'd known going in. It covers what each stretch asks of you, what it opens up, the two puzzles people get stuck on and the few decisions that carry forward. Plot details stay vague on purpose, and nothing here goes past the end of Chapter 3.",
    "The story is a short prologue plus five chapters. Published mission lists land on about 91 to 93 story missions, because some guides count the prologue and a couple of two-part jobs differently. Chapter 1 is set in the Keys, Chapter 2 around Port Gellhorn and Chapter 3 in Vice City.",
  ],
  facts: [
    { label: "Structure", value: "Prologue plus 5 chapters" },
    { label: "Story missions", value: "About 91 to 93" },
    { label: "Chapter 1", value: "Leonida Keys, mostly as Jason" },
    { label: "Chapter 2", value: "Port Gellhorn, Lucia then both" },
    { label: "Chapter 3", value: "Vice City" },
    { label: "Replays", value: "None. Keep manual saves" },
  ],
  sections: [
    {
      id: "saving",
      heading: "Before you start: saves and replays",
      paragraphs: [
        "There is no mission replay menu. Once a story mission is done, the only way to play it again is to load a manual save from before it. During a mission, pause and you get Retry Checkpoint and Restart Mission, which is enough for a bad attempt but not for going back later.",
        "There is no New Game Plus either. A new game starts at the prologue with nothing carried over. Saving is under Pause, then Game, then Save Game: 15 manual slots plus one autosave that updates after missions. It's greyed out during the prologue and during missions. Our habit: a fresh manual slot before every mission with a choice in it, and one at the end of each chapter.",
      ],
    },
    {
      id: "chapter-1",
      heading: "Chapter 1: Just Like Paradise",
      paragraphs: [
        "After the prologue you're Jason, living in the stilt house in Key Lento and doing jobs for Brian and Cal. The early missions are a tour of the town. Gone Fishing is a gentle one with Cal. Gear Up sends you to Chuck's Tackle & Shot to buy a long gun; the Hawk & Little Mediator rifle at $450 is the better buy over the $350 Moreland 850 if you have the cash.",
        "Just A Scratch has you drive Jason's Vapid Ganado to Coastal Auto Care, talk to Joey and get the truck fixed and resprayed. The shop stays on the map afterwards as your first mod shop. Unwanted Attention is the first car theft: a red Imponte Phoenix inside the Hamlet impound, usually already hooked to a tow truck. Climb in over the roof using the scissor lift, scan the car with the WAiNK app when the game asks, unhook it and get out through the gate. After that, lose the search, get the car repaired and resprayed and deliver it.",
      ],
      image: {
        src: "/images/footage/guides/police-impound-hamlet.webp",
        alt: "Jason in a white tank top and grey cap looking across the road at the Hamlet police impound",
        caption: "Scoping out the Hamlet impound before Unwanted Attention.",
        width: 1280,
        height: 720,
      },
    },
    {
      id: "pipework",
      heading: "Pipework and Hey Arnold!",
      paragraphs: [
        "Pipework is a rent run to Mandy's house, a short drive from Jason's place. The plunger is on the bathroom floor next to the toilet, across the hall. Take it to the kitchen sink, choose Plunge and click the right stick until the scene moves on. When Jason gets under the sink, hold R2 or RT to work the wrench.",
        "Hey Arnold! is the first real decision. Brian's partner Arnold has gone quiet, there's a car chase with his crew, and you corner him on foot at a pier. You can shoot him or pick Spare. If you just wait, he swims off, which counts the same as sparing him. The story carries on either way. Sparing gives Jason a Restrained rating, killing gives a Hardened one, and several guides report that a spared Arnold sends Jason $10,000 much later in the game.",
      ],
    },
    {
      id: "feng-shui",
      heading: "Feng Shui: the Tenebrae Lux board",
      paragraphs: [
        "Feng Shui ends with Cal at Jason's place and a console game called Tenebrae Lux. Use the board in the hut and make sure it's a fresh board with all six pieces on it. Towers clear any piece they pass over, so the order matters.",
      ],
      steps: [
        "Move the bottom-left tower up.",
        "Move the middle tower down.",
        "Move the top-right tower down.",
      ],
      bullets: [
        "If a move goes wrong, reset the board rather than trying to fix it.",
      ],
    },
    {
      id: "chapter-1-late",
      heading: "The rest of Chapter 1 and what it unlocks",
      paragraphs: [
        "Lab Fees has two codes: the lab door in the gift shop is 0420, and Brian gives you 7700 for his lockup after you grab the acid. Your $600 goes in Jason's mailbox, since there's no bank account yet. Island Dreams introduces Kenton Rees and his dive shop. Sweep the pink area outside the wreck with the metal detector until it turns green: one treasure is by the flat wreck plates, one at the foot of the rock wall and one by a crate on the sand. A shark turns up after you get Dobbs out from under the grate, so switch to the harpoon gun. Buck Me opens your bank account, the BuckMe app and the RydeMe app, which is the game's fast travel. Down To Earth is where combat Focus switches on: L3 and R3 together with a gun out slows time.",
        "Two side jobs from Shirley, Get Shirley's Rum and Steal the Scooter, go away for good once you start Tourist Trap, so do them before that if you want them. Neither is needed for trophies. The chapter ends with Discharge Time, the first mission where you control Lucia.",
      ],
      unconfirmed:
        "Not confirmed yet: one late Chapter 1 mission is still unnamed on our missions list. Reports also differ on exactly when Arnold's $10,000 arrives.",
    },
    {
      id: "chapter-2",
      heading: "Chapter 2: Port Gellhorn",
      paragraphs: [
        "Chapter 2 starts with Lucia on her own, and you get to explore as her from What's In The Bag? onward. Jason rejoins soon, and the pair end up at the Starlet Motel. Moses at Watkins Auto Parts is the big unlock here: after the Moses mission you can sell untracked cars to him, register cars, and you get the Scooter Bros app for calling a registered car to you. Daily Driver follows on from it.",
        "Coffee Break is the one to notice. It starts at the motel right after Breakfast Run, you buy Lucia a $2 coffee, and at the end you hold Right on the D-pad to open the partner menu. From then on you can switch between Jason and Lucia with that menu and R1 or RB, and the bank limit goes up. Thrillbillies opens the Mud Club dirt races.",
      ],
      image: {
        src: "/images/official/media/screenshots-places-port-gellhorn-port-gellhorn-01.webp",
        alt: "The Starlet Motel sign at dusk. Image: Rockstar Games",
        caption: "The Starlet Motel, home base for most of Chapter 2. Image: Rockstar Games",
        width: 1600,
        height: 900,
      },
    },
    {
      id: "chapter-3",
      heading: "Chapter 3: Vice City",
      paragraphs: [
        "Welcome To Vice City moves you in with Dre'Quan, and Dealer's Choice opens the Vice City street races in Salton. Dubious Provenance brings in an art dealer named Benedict Halifax and a statue you took in Chapter 1. Give him the statue straight away and you get his Crowex Octane \"Bobby Ambrose\" watch as collateral. Refusing only pauses the job, you have to call him back before Chapter 3 ends or the rest of it is gone, and guides say you lose the watch that way. At the end you can kill or spare him. Either way his storage holds cash, jewelry and a Vapid '32 Hustler that sells for $5,825.",
        "Raul's jobs make up the back half of the chapter. Credit Check raises your bank limit and starts bank jobs, and Steal The Zorrusso For Randy hands you the key cloner and opens Randy's car wish list. The chapter closes with The Cartel Heist. Before you start it, finish anything with a Chapter 3 deadline and make a manual save.",
      ],
      image: {
        src: "/images/footage/locations/southside-vice-city.webp",
        alt: "Driving into Vice City past a sign for Southside and Peacock Bay with downtown towers behind",
        caption: "Driving into Vice City at the start of Chapter 3.",
        width: 1600,
        height: 900,
      },
    },
    {
      id: "time",
      heading: "How long it takes",
      paragraphs: [
        "Reported times sit around 40 to 50 hours for the story alone and 60 to 80 hours if you explore along the way. Chapter 3 is the longest on our list, with 26 missions.",
      ],
    },
  ],
  faqs: [
    {
      question: "How many chapters are in GTA 6?",
      answer: "Five, plus a short prologue. Published lists count about 91 to 93 story missions.",
    },
    {
      question: "Can you replay missions in GTA 6?",
      answer: "No. There is no replay menu. Load a manual save from before the mission, or use Retry Checkpoint and Restart Mission while you're still in it.",
    },
    {
      question: "Should you kill or spare Arnold?",
      answer: "Sparing him is the better pick. The story is the same either way, sparing gives a Restrained rating, and guides report a $10,000 payment from Arnold much later.",
    },
    {
      question: "How do you solve Feng Shui?",
      answer: "On a fresh Tenebrae Lux board, move the bottom-left tower up, the middle tower down, then the top-right tower down.",
    },
    {
      question: "Where is the plunger in Pipework?",
      answer: "On the bathroom floor next to the toilet in Mandy's house. Take it to the kitchen sink.",
    },
    {
      question: "Does GTA 6 have New Game Plus?",
      answer: "No. A new game starts again at the prologue without your money, cars or upgrades.",
    },
  ],
  related: [
    { href: "/missions", title: "All missions", kind: "mission" },
    { href: "/guides/easter-eggs", title: "Easter eggs and secrets", kind: "guide" },
    { href: "/guides/jason-and-lucia", title: "Jason and Lucia", kind: "character" },
    { href: "/guides/beginners-guide", title: "Beginner's guide", image: "/images/footage/locations/key-lento.webp", imageAlt: "Key Lento waterfront", kind: "guide" },
  ],
  replaces: ["how-many-chapters", "replay-missions", "new-game", "hey-arnold", "feng-shui", "pipework", "just-a-scratch", "unwanted-attention", "how-to-save", "lab-fees-codes", "island-dreams", "halifax-statue"],
  sources: [
    { label: "Our PS5 playthrough: Chapters 1 to 3, including the Story list screens" },
    { label: "Mobalytics, how to save", href: "https://mobalytics.gg/gamebase/guides/grand-theft-auto-6-how-to-save" },
    { label: "KeenGamer, manual saves and autosave", href: "https://www.keengamer.com/articles/guides/how-to-save-in-gta-6-manual-saves-autosave-and-safehouses/" },
    { label: "The Games Wiki, Island Dreams", href: "https://thegameswiki.com/gta6/wiki/island-dreams" },
    { label: "GTA Corner, Island Dreams", href: "https://www.gtacorner.com/missions/island-dreams" },
    { label: "Polygon, Dubious Provenance choices", href: "https://www.polygon.com/gta-6-dubious-provenance-should-you-give-halifax-statue-trust-spare/" },
    { label: "PC Gamer, give the statue to Halifax or not", href: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-give-statue-to-benedict-halifax-or-not/" },
    { label: "GTA Ready, how many missions are in GTA 6", href: "https://gtaready.com/explainers/how-many-missions-in-gta-6" },
    { label: "GamesRadar+, how long GTA 6's story is", href: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-how-long-to-beat-length/" },
    { label: "VICE, can you replay missions", href: "https://www.vice.com/en/article/gta-6-replay-missions-missables/" },
    { label: "GameplayBrief, retry checkpoint and restart mission", href: "https://gameplaybrief.com/gta-6-retry-checkpoint/" },
    { label: "Polygon, kill or spare Arnold", href: "https://www.polygon.com/gta-6-kill-spare-arnold-hey-arnold-quest-grand-theft-auto/" },
    { label: "PC Gamer, kill or spare Arnold", href: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-arnold-kill-or-spare/" },
    { label: "Game8, kill or spare Arnold", href: "https://game8.co/games/GTA-6/archives/638548" },
    { label: "games.gg, Tenebrae Lux puzzle solution", href: "https://games.gg/grand-theft-auto-vi/guides/gta-6-tenebrae-lux-minigame/" },
    { label: "Push Square, Tenebrae Lux walkthrough", href: "https://www.pushsquare.com/guides/gta-6-tenebrae-lux-walkthrough-and-puzzle-solutions" },
    { label: "GTA6Ops, Pipework walkthrough", href: "https://gta6ops.com/walkthrough/pipework/" },
    { label: "Player Manual, Pipework walkthrough", href: "https://playermanual.com/guides/pipework/" },
    { label: "Beebom, Gear Up mission", href: "https://beebom.com/gta-6-gear-up-mission/" },
    { label: "Output Lag, Gear Up mission", href: "https://outputlag.com/guides/gta-6-gear-up-mission/" },
    { label: "Beebom, Just a Scratch mission", href: "https://beebom.com/gta-6-just-a-scratch-mission/" },
    { label: "GTA 6 Notebook, Just A Scratch", href: "https://gta6notebook.com/walkthrough/just-a-scratch/" },
    { label: "gta6.house, Unwanted Attention walkthrough", href: "https://gta6.house/guides/gta-6-unwanted-attention-mission-walkthrough" },
    { label: "allthings.how, Unwanted Attention walkthrough", href: "https://allthings.how/gta-6-unwanted-attention-police-impound-phoenix/" },
    { label: "Beebom, Down to Earth mission", href: "https://beebom.com/gta-6-down-to-earth-mission/" },
    { label: "PowerPyx, Steal the Scooter (missable)", href: "https://www.powerpyx.com/gta-6-steal-the-scooter-walkthrough/" },
    { label: "GTA6Walk, Shirley's Rum and Steal the Scooter", href: "https://gta6walk.com/walkthrough/get-shirleys-rum/" },
    { label: "Tech4Gamers, Coffee Break mission", href: "https://gta.tech4gamers.com/gta-6/missions/coffee-break/" },
    { label: "VICE, when character switching unlocks", href: "https://www.vice.com/en/article/how-to-switch-characters-in-gta-6/" },
    { label: "Game Rant, raising the bank account limit", href: "https://gamerant.com/gta-6-bank-account-full-increase-limit-buckme-grand-theft-auto-6/" },
    { label: "Checkpoint Daily, BuckMe account limits", href: "https://thecheckpointdaily.com/en/news/gta-vi-buckme-account-limits/" },
    { label: "PowerPyx, Steal the Zorrusso for Randy", href: "https://www.powerpyx.com/gta-6-clonin-keys-makin-gs-steal-the-zorrusso-for-randy-walkthrough/" },
    { label: "Player Manual, Steal the Zorrusso for Randy", href: "https://playermanual.com/guides/steal-the-zorrusso-for-randy/" },
    { label: "Tech4Gamers, street race locations", href: "https://gta.tech4gamers.com/gta-6/guides/race-locations/" },
    { label: "Polygon, Dubious Provenance choices", href: "https://www.polygon.com/gta-6-dubious-provenance-should-you-give-halifax-statue-trust-spare/" },
    { label: "PC Gamer, give the statue to Halifax or not", href: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-give-statue-to-benedict-halifax-or-not/" },
  ],
};
