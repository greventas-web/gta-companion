import type { LongGuide } from "./types";

export const combatAndWeaponsGuide: LongGuide = {
  slug: "combat-and-weapons",
  path: "/guides/combat-and-weapons",
  title: "GTA 6 Combat and Weapons: Focus, Cover and Unique Guns",
  heading: "Combat and weapons: how fights work, and the guns you can find",
  description:
    "How combat works in GTA 6: healing with Zombix, Focus, cover, stealth takedowns, the loadout, drive-bys, all 12 equipment items, the nine melee weapons, what Wasted and Busted cost you, and a short list of unique guns. Unofficial.",
  keywords: [
    "GTA 6 combat",
    "GTA 6 how to heal",
    "GTA 6 Focus",
    "GTA 6 stealth takedown",
    "GTA 6 melee weapons",
    "GTA 6 unique weapons",
    "GTA 6 sniper rifle location",
    "GTA 6 rocket launcher",
  ],
  updated: "2026-12-31",
  image: "/images/official/frames/store-robbery.webp",
  imageAlt: "A store robbery. Image: Rockstar Games",
  kind: "weapon",
  intro: [
    "Gunfights in GTA 6 are slower and heavier than in GTA 5. Health doesn't refill all the way on its own, enemies flank, and running into the open gets you killed quickly. Most of the tools that help are in your loadout: Zombix, cover, Focus and the right gun.",
    "The first half of this page covers how fighting works. The second half is a short list of unique weapons hidden in the world. The full unique-weapon list, with exact map pins, is on the [unique weapons guide](/guides/unique-weapons). Nothing here goes past Chapter 3.",
  ],
  facts: [
    { label: "Heal", value: "Zombix from the loadout" },
    { label: "Focus", value: "L3 + R3, combat use from Down To Earth" },
    { label: "Cover", value: "R1 / RB" },
    { label: "Loadout", value: "Hold L1 / LB" },
    { label: "Equipment", value: "12 items, most from the story" },
    { label: "Lost a unique gun?", value: "Take it back out of a weapon locker" },
  ],
  sections: [
    {
      id: "healing",
      heading: "Healing and the loadout",
      paragraphs: [
        "Hold L1 or LB to open the loadout, and tap it to holster your gun. R1 or RB moves to the items tab, where Zombix, hats and glasses live. Zombix is the fast heal and works mid-fight; open the loadout and press Square or X on it. Convenience store clerks sell it. Food and drinks with a heart icon also restore health, and outside a fight the bar only creeps back part of the way, so carry a few.",
      ],
    },
    {
      id: "focus",
      heading: "Focus, cover and stealth",
      paragraphs: [
        "Focus is both sticks at once, L3 and R3. Out of combat it highlights things around you, including fish and animal tracks. Combat Focus arrives during the boat shootout in the Chapter 1 mission Down To Earth: while aiming, it slows time and marks weak spots on enemies. It drains a meter, and feeding Jason's snake, meditating and shooting hoops all raise it.",
        "Press R1 or RB next to a wall, car or tree to take cover, hold L2 or LT to lean out and R2 or RT to fire. In a fist fight Cross or A blocks and dodges.",
        "For a quiet kill, crouch with Circle or B and get behind the target. Hold R2 or RT to grab, then press Square or X until they go limp. If they turn around first, the takedown is off.",
      ],
      image: {
        src: "/images/footage/places/big-shots.webp",
        alt: "Jason walking into the Big Shots gun store in Hamlet",
        caption: "Big Shots in Hamlet stocks all nine standard melee weapons.",
        width: 1280,
        height: 720,
      },
    },
    {
      id: "drive-by",
      heading: "Drive-bys",
      paragraphs: [
        "While driving, R1 or RB shoots. Hold L1 or LB first if you want to aim properly, and hold Circle or B to duck when someone shoots back. Drive-By Assist in the settings aims for you, and it's on by default. Letting your partner drive while you shoot from the passenger seat works better in a chase.",
      ],
    },
    {
      id: "equipment",
      heading: "All 12 pieces of equipment",
      paragraphs: [
        "Equipment is listed under Progress, and nearly all of it comes from story missions, so you can't miss it. Headphones and masks are the two you buy, in stores, once Gear Up lets you roam.",
      ],
      table: {
        head: ["Item", "Where it comes from", "What it does"],
        rows: [
          ["Binoculars, Flashlight", "Gone Fishing, Chapter 1", "Spot and study animals; light dark places"],
          ["Duffel Bag", "Lab Fees, Chapter 1", "Carry loot"],
          ["Metal Detector", "Island Dreams, Chapter 1", "Find buried treasure underwater"],
          ["Slim Jim", "Moses, Chapter 2", "Open locked cars without the alarm"],
          ["Pry Bar, Cut-Off Tool", "Meet the Heders, Chapter 3", "Sealed crates; yellow SCOOP containers"],
          ["Snap Gun", "Yasmani's jewelry jobs, Chapter 3", "Open locked doors without the alarm"],
          ["Key Cloner", "Steal The Zorrusso For Randy, Chapter 3", "Open and start keyless cars"],
          ["Dye Pack Jammer", "Credit Check, Chapter 3", "Bank jobs"],
          ["Headphones, Masks", "Bought in stores", "Music on foot; hide your face"],
        ],
      },
    },
    {
      id: "melee",
      heading: "The nine melee weapons",
      paragraphs: [
        "Ammu-Nation sells nine standard melee weapons, and they count toward the weapons list like guns. Big Shots in Hamlet carries all of them. Chuck's Tackle & Shot in Key Lento has only the Hunting, Bushcraft and Diving knives.",
        "Prices: Brass Knuckles $95, Hunting Knife $125, Baton $160, Bushcraft Knife $230, EDC Knife $275, Combat Knife $285, Switchblade $290, Diving Knife $300 and Survival Knife $315. Unique blades are hidden in the world instead, including the Shark Knife on the seabed north of the Saint Attaway Islands and the Cursed Knife from the lighthouse ghost ship.",
      ],
    },
    {
      id: "wasted",
      heading: "Wasted and Busted",
      paragraphs: [
        "There's no hospital trip. After Wasted you come back nearby. After Busted you're sent back to your last safehouse, with no jail time, and the car you were in may go to the impound. Either way you lose the cash you were carrying, so bank it often. Money in the bank is safe.",
        "Guns you only picked up are gone after Wasted. Guns you own are not: take them back out of your car's trunk or the weapon locker at any Ammu-Nation.",
      ],
    },
    {
      id: "unique",
      heading: "Unique weapons worth finding early",
      paragraphs: [
        "Unique weapons are one-off versions of normal guns with a name, a look and attachments you can't change. Pick one up and it's yours for the rest of the game; if you lose it, a weapon locker gives it back. The ones below are open by Chapter 1 or 2 and save real money. The [unique weapons guide](/guides/unique-weapons) lists more finds, each with an exact map pin.",
      ],
      table: {
        caption: "Store prices are what the normal version costs at Ammu-Nation",
        head: ["Weapon", "Where", "When", "Saves"],
        rows: [
          ["Shrewsbury SM-69 sniper", "Balcony of the radio tower by Nifty Threads, Key Lento", "Chapter 1", "$1,850"],
          ["Assassin Nipper .38 (silenced)", "Hatch in the Derelict Spy Vessel, south-east Permit Keys", "Chapter 1, Jason", "Not listed"],
          ["Smuggler Gorse 425 shotgun", "On the sand by a tilted boat, northernmost Permit Keys island", "Chapter 1", "$850"],
          ["Hauners H-AT rocket launcher", "Bunker under the antenna RV, impound lot south-west of the Griffin range", "After Building a Life", "$16,000"],
          ["Hellspawn Comshot 12", "Beat Satan, north Port Gellhorn, midnight to 4:00 AM", "Chapter 2", "$3,825"],
          ["Black Eagle Import Kalinga", "Office safe, Black Eagle warehouse, Balsero", "Open world", "Not listed"],
        ],
      },
      steps: [
        "Sniper: hop the fence by the Badger building, take the grey door with the electrical warning signs, then the stairs and two ladders to the control room. The rifle leans on the balcony railing. A parachute waits on the roof above.",
        "Permit Keys: take a boat or the Maverick from the Southwind dock. Use Focus on the spy vessel to spot the floor hatch.",
        "Rocket launcher: finish the Chapter 1 step Building a Life first, which unlocks weapon storage in Jason's car. The bunker also holds the Conspiracist, a unique Type 9 SMG.",
        "Black Eagle: enter through the loading bay, use 789987 on the office keypad, then 031462 on the safe. The Kalinga is a unique .50 pistol with seven rounds.",
      ],
      unconfirmed:
        "The Hellspawn event doesn't run every night. If the \"Welcome to the Hellhole\" garage is shut, guides say to leave and come back another night; we haven't seen how often it appears.",
    },
    {
      id: "satan",
      heading: "The Hellspawn shotgun, briefly",
      paragraphs: [
        "From Chapter 2, go alone to the corner house in north Port Gellhorn with \"Welcome to the Hellhole\" sprayed on the wall, between midnight and 4:00 AM. Hang out with Beelzebub and Dave in the garage, ride in Steve the Serpent's van to a campfire, and hold L2 or LT to stare into the flames. In Hell, kill the exploding demons to turn Satan's health bar red, then unload on him. You also get a permanent health boost.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do you heal in GTA 6?",
      answer: "Use Zombix from your loadout: hold L1 or LB, then press Square or X. Food and drinks with a heart icon help too.",
    },
    {
      question: "How do you do a stealth takedown?",
      answer: "Crouch with Circle or B, sneak behind the target, hold R2 or RT to grab, then press Square or X.",
    },
    {
      question: "What do you lose when you die?",
      answer: "The cash you're carrying and any guns you only picked up. Banked money and owned guns are safe.",
    },
    {
      question: "Where is the sniper rifle in GTA 6?",
      answer: "A Shrewsbury SM-69 leans on the balcony of the radio tower near Nifty Threads in Key Lento, from Chapter 1.",
    },
    {
      question: "Can you get a rocket launcher early?",
      answer: "Yes. A Hauners H-AT is in the bunker under the antenna RV south-west of the Griffin range, after Building a Life.",
    },
    {
      question: "Can you modify unique weapons?",
      answer: "No. Their attachments are fixed, but you keep them and can take them back out of any weapon locker.",
    },
  ],
  related: [
    { href: "/guides/unique-weapons", title: "Unique weapons", kind: "weapon" },
    { href: "/guides/best-early-guns", title: "Best guns to buy early", kind: "weapon" },
    { href: "/guides/safe-codes", title: "Safe and door codes", kind: "guide" },
    { href: "/wanted-system", title: "Wanted system", kind: "wanted" },
    { href: "/guides/easter-eggs", title: "Easter eggs and secrets", kind: "guide" },
    { href: "/weapons", title: "All weapons", kind: "weapon" },
  ],
  replaces: [
    "how-to-heal",
    "focus",
    "take-cover",
    "stealth-takedown",
    "loadout",
    "equipment",
    "drive-by",
    "melee-weapons",
    "shotgun",
    "sniper-rifle",
    "silenced-pistol",
    "rocket-launcher",
    "wasted-busted",
  ],
  sources: [
    { label: "The Games Wiki, controls", href: "https://thegameswiki.com/gta6/wiki/controls" },
    { label: "GTA6Land, melee controls and takedowns", href: "https://gta6land.com/en/guides/gta-6-melee-combat-controls" },
    { label: "The Games Wiki, Down to Earth", href: "https://thegameswiki.com/gta6/wiki/down-to-earth" },
    { label: "Beebom, Down to Earth", href: "https://beebom.com/gta-6-down-to-earth-mission/" },
    { label: "The Games Wiki, death and respawning", href: "https://thegameswiki.com/gta6/wiki/death-and-respawning" },
    { label: "Game Rant, all equipment", href: "https://gamerant.com/gta-6-all-equipment-locations/" },
    { label: "PowerPyx, all equipment", href: "https://www.powerpyx.com/gta-6-all-equipment/" },
    { label: "GamesRadar+, equipment explained", href: "https://www.gamesradar.com/games/grand-theft-auto/all-gta-6-equipment-explained/" },
    { label: "NoobFeed, melee weapons", href: "https://www.noobfeed.com/articles/gta-6-all-melee-weapons" },
    { label: "Dexerto, melee weapons", href: "https://www.dexerto.com/wikis/gta-6/weapons/melee-weapons/" },
    { label: "Screen Rant, sniper rifle early", href: "https://screenrant.com/gta-6-sniper-rifle-location-get-early/" },
    { label: "TheGamer, Shrewsbury SM-69", href: "https://www.thegamer.com/grand-theft-auto-6-gta6-shrewsbury-sm-69-sniper-rifle-location-guide/" },
    { label: "games.gg, Assassin pistol and Smuggler shotgun", href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-assassin-pistol-smuggler-shotgun-locations/" },
    { label: "Dexerto, Smuggler Gorse 425", href: "https://www.dexerto.com/wikis/gta-6/weapons/shotguns/smuggler-gorse-425/" },
    { label: "NoobFeed, rocket launcher", href: "https://www.noobfeed.com/articles/gta-6-rocket-launcher-location" },
    { label: "Zero1, Hauners H-AT early", href: "https://zero1.gg/guides/gta-6-rocket-launcher-early-hauners-h-at" },
    { label: "Dexerto, Satan Easter egg", href: "https://www.dexerto.com/wikis/gta-6/easter-eggs/satan-easter-egg/" },
    { label: "GameSpot, how to fight Satan", href: "https://www.gamespot.com/articles/gta-6-how-to-go-to-hell-and-fight-satan/" },
    { label: "Game Rant, safe and door codes", href: "https://gamerant.com/gta-6-safe-codes-keypad-combinations-door-passwords-list/" },
    { label: "Dexerto, Black Eagle Import Kalinga", href: "https://www.dexerto.com/wikis/gta-6/weapons/pistols/black-eagle-import-kalinga/" },
  ],
};
