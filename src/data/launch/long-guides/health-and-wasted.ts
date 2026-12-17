import type { LongGuide } from "./types";

export const healthAndWastedGuide: LongGuide = {
  slug: "health-and-wasted",
  path: "/guides/health-and-wasted",
  title: "GTA 6 Health, Food, Wasted, and Busted",
  heading: "Health, food, and what you lose when you go down",
  description:
    "How healing works in GTA 6, what Zombix and heart-icon food do, and what Wasted and Busted take: cash, picked-up guns, and the car. Unofficial.",
  keywords: ["GTA 6 wasted", "GTA 6 busted", "GTA 6 health", "GTA 6 Zombix", "GTA 6 hospital"],
  updated: "2026-12-17",
  image: "/images/official/frames/store-robbery.webp",
  imageAlt: "Jason and Lucia in a convenience store aisle. Image: Rockstar Games",
  kind: "guide",
  intro: [
    "There is no hospital trip in GTA 6. After you are Wasted you come back nearby. After you are Busted you are sent to your last safehouse, with no jail time, and the car you were in may go to the impound. Either way you lose the cash you were carrying. Money in the bank is safe. That rule is on our combat notes and in Rockstar's pre-launch description of the bank account.",
    "Healing, while you are still up, is food, drink, and Zombix. The red bar is not the same thing as the strength level in the Fitness app. Strength is a long stat. The red bar is what a bullet empties. This page is the red bar, the pocket cash, and the guns. The [skills guide](/guides/character-skills) is the long stat.",
    "We do not have a checked menu of every snack and its price. Where a clerk or a heart icon is the fact, we say that. We do not invent a best-burger ranking. Convenience stores and street vendors are real places on the [where to find](/where-to-find) pages. The healing rule is what you came for.",
  ],
  facts: [
    { label: "Fast heal", value: "Zombix, from convenience clerks" },
    { label: "Wasted", value: "Come back nearby, cash gone" },
    { label: "Busted", value: "Last safehouse, no jail" },
    { label: "Safe money", value: "Whatever is already in BuckMe" },
  ],
  sections: [
    {
      id: "heal",
      heading: "Zombix, food, and the bar that barely crawls",
      paragraphs: [
        "Hold L1 or LB to open the loadout, and tap it to holster. R1 or RB moves to the items tab, where Zombix sits with hats and glasses. Zombix is the fast heal and it works mid-fight: open the loadout and press Square or X on it. Convenience store clerks sell it. Buy it before the job, not during the reload panic, because the shop counter is not available while someone is shooting.",
        "Food and drinks with a heart icon also restore health. Outside a fight the bar only creeps back part of the way, so a snack is a top-up and Zombix is the one you trust in cover. Rockstar's preview notes list food buffs as their own idea, and our Fitness screen can show Hungry. Eat because you are hungry or because the heart icon is there. Do not expect a meal to finish a level of strength. That is the workout window, and a meal is not a set of pull-ups.",
      ],
    },
    {
      id: "wasted",
      heading: "Wasted versus Busted",
      paragraphs: [
        "Wasted means you died. You return nearby. You do not pick a hospital, and you do not pay a hospital bill in anything we have checked. You do drop the cash that was on you. Busted means the police caught you. You go to your last safehouse, still with no jail minigame, and the car you were using may be impounded. Stars, heat and how a chase starts are on the [wanted system guide](/wanted-system). This page is only the landing.",
        "The safehouse you return to is the one you last used, not necessarily Jason's first house. If you have moved the story into the Chapter 3 apartment, know which door is 'last' before you pick a fight across the map. Properties and garages, including the ones the story gives you, are on the [properties guide](/guides/properties-and-garages). Impound recovery is a Scooter Bros problem after the Moses mission: the app can bring a car back, Premium covers impound pickups inside its three daily credits, and the [phone guide](/guides/phone-and-apps) has the $12,500 price.",
      ],
      table: {
        caption: "What a fall actually costs",
        head: ["You were…", "You wake up", "Cash on you", "The car", "Guns"],
        rows: [
          ["Wasted", "Nearby", "Lost", "Where you left it, if it survived", "Picked-up guns gone. Owned guns stay"],
          ["Busted", "Last safehouse", "Lost", "May be impounded", "Same gun rule"],
          ["Neither, you healed", "Where you stood", "Kept", "Kept", "Kept"],
        ],
      },
    },
    {
      id: "guns",
      heading: "Which guns come back",
      paragraphs: [
        "Guns you only picked up are gone after Wasted. Guns you own are not. Take them back out of your car's trunk or the weapon locker at any Ammu-Nation. Rockstar described that locker and trunk storage as how you keep long guns, which cannot be concealed. If a unique weapon was yours, the locker returns it. The early unique guns, and the money they save, are on the [combat guide](/guides/combat-and-weapons). Do not rebuy a named gun you already found.",
        "That split is why a shopping trip and a corpse-loot are different. Pay for a gun, or pick up a unique one, and it is in the locker. Grab a rifle off the ground mid-fight and it is a loan from the sidewalk. Before a mission where you expect to go down, move the cash to the bank and rely on owned guns. The ground loot is a bonus, not the plan.",
      ],
    },
    {
      id: "bank",
      heading: "Bank it before the bar breaks",
      paragraphs: [
        "The Chapter 1 mission Buck Me opens the account. Deposit at any ATM: open BuckMe, use ATM Finder, then press Triangle or Y at the machine. Deposits and withdrawals are up to $20,000 at a time. The checking account starts with a $15,000 limit. Coffee Break raises it to $100,000, and Credit Check in Chapter 3 raises it to $500,000. Money that arrives while you are at the cap waits. Family Savings is a different pot, tied to the story, and it cannot be withdrawn.",
        "The habit is the whole strategy. Sell a car, clear a dive, finish a deck for Bret, then walk to an ATM before the next chase. Until Buck Me exists, the [beginner's guide](/guides/beginners-guide) uses the loose floorboard in Jason's bedroom as the stash. After the account exists, read that page again before Chapter 1 ends: pocket cash, the checking balance and a floorboard stash you filled yourself do not carry into Chapter 2. Family Savings does, and it is one-way. This page is the mid-fight and mid-chapter rule. That page is the chapter boundary.",
      ],
    },
    {
      id: "carry",
      heading: "What to carry into a fight",
      paragraphs: [
        "A small stack of Zombix, one heart-icon snack for the walk between fights, and as little cash as the next purchase needs. Body armor is equipment you can own later. The cheat that adds it wants 100 workouts and still waits until the cheat menu exists, after the story, so it is not a Chapter 1 plan. Workouts are the legal way to thicken the character. Armor and Zombix are the way to thicken the next five minutes.",
        "If you are already on the ground, you are in the wasted rules. Respawn, accept the cash loss, pull owned guns from the locker, and pay Scooter Bros if the car is gone. Then change clothes or leave the area if heat is still on you. The wanted guide's heat icons are the 'what the police know' half. Dying did not launder a witness by itself in the system that guide describes. Read that page before you assume a wasted screen is a clean slate.",
      ],
      steps: [
        "Buy Zombix from a convenience clerk before the shooting starts.",
        "Use Square or X on it from the items tab when the red bar drops mid-fight.",
        "Eat heart-icon food between fights. Do not expect it to refill you the way Zombix does.",
        "Deposit cash at an ATM whenever the pocket is worth more than the next fare.",
        "After Wasted or Busted, take owned guns from a locker or the trunk. Rebuy only the guns you had merely picked up.",
        "Call Scooter Bros if the car went to impound and the app is unlocked.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is there a hospital in GTA 6?",
      answer:
        "Not as a respawn we have checked. Wasted puts you back nearby. Busted sends you to your last safehouse, with no jail time. You lose the cash you were carrying either way.",
    },
    {
      question: "How do you heal in a fight?",
      answer:
        "Use Zombix from the items tab. Open the loadout with L1 or LB, move to items with R1 or RB, and press Square or X. Convenience store clerks sell it. Heart-icon food also heals, and outside combat the bar only creeps back partway.",
    },
    {
      question: "Do you lose your guns when you die?",
      answer:
        "Picked-up guns, yes. Owned guns, no. Take those back from your car's trunk or an Ammu-Nation weapon locker. Unique guns you already found come back the same way.",
    },
    {
      question: "How do you keep your money?",
      answer:
        "Put it in BuckMe at an ATM. The bank is safe. Your pocket is not. The account opens in the mission Buck Me, starts with a $15,000 cap, and rises at Coffee Break and Credit Check.",
    },
    {
      question: "What happens to your car if you are busted?",
      answer:
        "It may go to the impound. After the mission Moses, Scooter Bros can bring a registered car back, and the Premium plan's daily credits include impound pickups.",
    },
  ],
  related: [
    { href: "/guides/combat-and-weapons", title: "Combat", line: "Loadout, Focus, and unique guns", image: "/images/official/weapons/girardi-es9.webp", imageAlt: "A Girardi pistol. Image: Rockstar Games", kind: "weapon" },
    { href: "/wanted-system", title: "Wanted system", line: "How a bust starts", image: "/images/official/media/screenshots-places-vice-city-vice-city-08.webp", imageAlt: "Vice City in daylight. Image: Rockstar Games", kind: "activity" },
    { href: "/guides/phone-and-apps", title: "BuckMe and Scooter Bros", line: "The bank and the impound", image: "/images/footage/phone/banking-app.webp", imageAlt: "The BuckMe splash screen", kind: "phone" },
    { href: "/guides/beginners-guide", title: "Beginner tips", line: "The floorboard before the bank", image: "/images/official/locations/leonida-keys.webp", imageAlt: "The Leonida Keys. Image: Rockstar Games", kind: "guide" },
    { href: "/guides/character-skills", title: "Skills", line: "The long health stat", image: "/images/official/frames/gym-workout.webp", imageAlt: "A gym workout. Image: Rockstar Games", kind: "guide" },
  ],
  replaces: [],
  sources: [
    { label: "Our combat guide: Zombix, heart-icon food, Wasted, Busted, picked-up guns versus owned guns" },
    { label: "Our phone guide: BuckMe caps, ATM deposits, Scooter Bros impound" },
    { label: "Rockstar preview notes collected on this site: banked cash survives Wasted or Busted, food buffs, weapon lockers" },
  ],
};
