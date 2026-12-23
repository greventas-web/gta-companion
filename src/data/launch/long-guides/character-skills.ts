import type { LongGuide } from "./types";

export const characterSkillsGuide: LongGuide = {
  slug: "character-skills",
  path: "/guides/character-skills",
  title: "GTA 6 Character Skills: Strength, Cardio, and Focus",
  heading: "Character skills: strength, cardio, and Focus",
  description:
    "How GTA 6 skills level from 1 to 4, what a workout window allows, which activities raise Focus, and how that differs from a permanent stat boost. Unofficial.",
  keywords: ["GTA 6 skills", "GTA 6 gym", "GTA 6 focus", "GTA 6 strength", "GTA 6 cardio"],
  updated: "2026-12-17",
  image: "/images/official/frames/gym-workout.webp",
  imageAlt: "Lucia training on a heavy bag. Image: Rockstar Games",
  kind: "guide",
  intro: [
    "Jason and Lucia each have three skills in the Fitness app: strength, cardio, and Focus. Each runs from level 1 to 4, and they do not share them. Our early Lucia screen showed all three at 1 of 4, with a workout window open and a Hungry warning. Official screenshot Lucia Caminos 01, the photo above, is Lucia on a heavy bag in a gym.",
    "Rob Nelson described gyms with three exercises, and three days in a row as the way health and strength level up. Our play notes are more specific about the daily math, and those numbers are the ones below. The one-off activities that raise the maximum, rather than filling the bar, are a different list on the [permanent stat upgrades guide](/guides/permanent-stat-upgrades).",
    "Skills are not the relationship, and they are not the criminal profile. Time together, texts, and shared activities move the relationship. The profile is a separate meter on the [Jason and Lucia guide](/guides/jason-and-lucia). This page is only the three Fitness stats and how you train them.",
  ],
  facts: [
    { label: "Stats", value: "Strength, cardio, Focus" },
    { label: "Levels", value: "1 to 4, separate per character" },
    { label: "Daily gym cap", value: "About 33%, so three days a level" },
    { label: "Focus cap", value: "No daily window" },
  ],
  sections: [
    {
      id: "app",
      heading: "What the Fitness app is tracking",
      paragraphs: [
        "Open the phone with D-pad Up and launch Fitness. Strength is the health stat. Cardio is stamina. Focus is its own bar. Because the characters do not share progress, a week in the gym as Jason leaves Lucia at level 1 until you train her. Switch with the partner menu after Coffee Break if you want both of them moving. The switch itself is hold Right on the D-pad, then R1 or RB.",
        "A Hungry warning on that screen is a prompt to eat, not a skill of its own. Food and drink give short boosts. They do not replace the workout. The [health guide](/guides/health-and-wasted) covers Zombix and heart-icon food for the red health bar, which is the bar that drops in a fight. Strength level is the longer project underneath that bar.",
      ],
    },
    {
      id: "windows",
      heading: "Workout windows, and the 11% rule",
      paragraphs: [
        "Strength and cardio only train during a workout window. Most finished exercises add about 11%, and the day caps at about 33%. A level therefore takes three separate days. Finish the whole set before the window closes or the gains are lost. A protein bar or shake from the gym vending machine halves the wait for the next window. It does not raise the 33% cap, so you still cannot finish a level in one afternoon.",
        "Cardio is running, cycling, swimming, kayaking, or the treadmill, bike and punching bag at a gym. Strength is the weights: bench press, kettlebells, pull-ups. Jason's balcony has gear at the start, so Chapter 1 does not require a membership. Gyms are on the in-game map under Activities, then Fitness, and you buy the membership at the front desk. If your partner is with you, they train alongside you, which is also one of the relationship activities.",
      ],
      table: {
        caption: "Which skill a session trains",
        head: ["What you do", "Skill", "Limit"],
        rows: [
          ["Bench, kettlebells, pull-ups", "Strength", "About 11% each, 33% a day"],
          ["Run, cycle, swim, kayak, treadmill, bag", "Cardio", "Same daily cap"],
          ["Protein bar or shake", "Neither, it shortens the wait", "Halves the time until the next window"],
          ["Quit before the set ends", "Nothing kept", "The window's gains are lost"],
          ["Fish, meditate, pool, mini-golf, range challenges", "Focus", "No daily cap"],
        ],
      },
    },
    {
      id: "focus",
      heading: "Focus, the skill without a window",
      paragraphs: [
        "Focus has no window and no daily cap. Meditation, fishing, pool, mini-golf and shooting-range challenges all raise it. Out of combat, both sticks highlight nearby points of interest, including fish and animal tracks. In combat, after Down To Earth, the same meter slows time while you aim and marks weak spots. It drains as you use it. Feeding Jason's snake, meditating and shooting hoops are the small refills named on the [combat guide](/guides/combat-and-weapons).",
        "The how-to for each refill is its own page: [fishing](/guides/fishing), [pool, golf and meditation](/guides/pool-golf-and-meditation), and the [shooting ranges hub](/shooting-ranges). You do not have to max Focus before the story. You do want a full meter before a boat shootout or a hunt, because the highlight and the slow-motion aim spend the same bar.",
      ],
    },
    {
      id: "permanent",
      heading: "Training versus a permanent boost",
      paragraphs: [
        "Everyday workouts move you from level 1 toward level 4. Seven separate activities raise the maximum itself: one raises all three stats, two raise health, three raise stamina, and one raises Focus. None of them are required to finish the story. Alien Abduction is the all-three boost. The Experimental Drug at Mill Station Radar Base is a health boost. The Final Flush, Kyle's strawberry and the Mushroom Trip are stamina. Project Rumba, the brainwashing program, is Focus. The steps, including the ones we refuse to spoil, stay on the permanent upgrades page so this one does not turn into a second copy.",
        "Eat Kyle's first mutated strawberry if you want the permanent stamina. Later strawberries are a short boost and do not stack. That is the one crossover people mix up with gym food. A protein shake halves a wait. The strawberry raises the ceiling. They are not interchangeable, and the strawberry is Chapter 2, after Check Out McKittrick Farm.",
      ],
    },
    {
      id: "order",
      heading: "A training order that matches the story",
      paragraphs: [
        "Chapter 1: use the balcony, run and swim, and fish or meditate when you want Focus. You cannot start Bret's hunts yet, and the street-race series is not the cardio plan. Swimming and running are. If Lucia is only available inside a few missions until Chapter 2, her Fitness levels wait. Do not expect her balcony time in the first chapter to match Jason's.",
        "Chapter 2: buy a gym membership if you want the weights and the bag on a schedule, carry a protein bar, and train each character on three different days for a level. Take your partner if you also care about the relationship. Chapter 3 adds the permanent Focus program downtown, which is optional and easy to confuse with a meditation spot. Meditation fills the bar. The bunker program raises the maximum. Both can be worth doing. Only one of them is permanent.",
      ],
      bullets: [
        "Check Fitness on the phone before you assume a workout counted.",
        "Stay for the whole set. Leaving early drops the gains.",
        "Stop at the daily cap. More reps the same day do not add another 11%.",
        "Use fishing, meditation, pool, mini-golf or a range challenge when the gym window is closed and you only need Focus.",
        "Read the permanent upgrades guide before you skip a one-off like the strawberry.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do you level up strength in GTA 6?",
      answer:
        "Train during a workout window. Weights such as the bench press, kettlebells and pull-ups raise strength. Most exercises add about 11%, the day caps around 33%, and a level takes three days. Finish the set or the gains are lost.",
    },
    {
      question: "Do Jason and Lucia share gym progress?",
      answer:
        "No. Each character has their own strength, cardio and Focus, from level 1 to 4. Our early Lucia screen had all three at 1 of 4.",
    },
    {
      question: "How do you raise Focus?",
      answer:
        "Meditate, fish, play pool or mini-golf, or do shooting-range challenges. There is no daily cap. Both sticks spends Focus to highlight fish and tracks, and, after Down To Earth, to slow a gunfight.",
    },
    {
      question: "Where is a gym in Chapter 1?",
      answer:
        "Jason's balcony already has gear. Paid gyms are under Activities, then Fitness, on the in-game map, and you buy a membership at the desk. A protein bar or shake from the vending machine halves the wait for the next window.",
    },
    {
      question: "Is a gym the same as a permanent stat upgrade?",
      answer:
        "No. The gym moves the level from 1 toward 4. Permanent boosts raise the maximum, and there are seven of them, listed on the permanent stat upgrades guide. None are required to finish the story.",
    },
  ],
  related: [
    { href: "/guides/permanent-stat-upgrades", title: "Permanent stat upgrades", line: "The seven one-off boosts", image: "/images/official/frames/gym-workout.webp", imageAlt: "The Fitness app on the phone", kind: "guide" },
    { href: "/guides/fishing", title: "Fishing", line: "A Focus refill with no gym", image: "/images/official/media/screenshots-people-jason-duval-jason-duval-03.webp", imageAlt: "Jason with a fishing rod. Image: Rockstar Games", kind: "activity" },
    { href: "/guides/pool-golf-and-meditation", title: "Pool, golf, meditation", line: "The other Focus builders", image: "/images/official/frames/mini-golf.webp", imageAlt: "A mini-golf course. Image: Rockstar Games", kind: "activity" },
    { href: "/guides/jason-and-lucia", title: "Jason and Lucia", line: "Separate stats, one relationship", image: "/images/official/characters/jason-duval.webp", imageAlt: "Jason Duval. Image: Rockstar Games", kind: "character" },
    { href: "/guides/combat-and-weapons", title: "Combat", line: "Spending Focus in a fight", image: "/images/official/weapons/klose-k17.webp", imageAlt: "A Klose pistol. Image: Rockstar Games", kind: "weapon" },
  ],
  replaces: [],
  sources: [
    { label: "Our Jason and Lucia guide: Fitness levels, the 11% and 33% notes, Hungry, and separate stats" },
    { label: "Our side activities guide: balcony gear, membership, protein items, and the lost-gains rule" },
    { label: "Our combat guide: Focus controls and the Down To Earth unlock" },
    { label: "IGN, Rob Nelson on activities partners can do together", href: "https://sea.ign.com/grand-theft-auto-vi-rumored-title/249916/gta-6-the-big-interview" },
    { label: "Rockstar screenshot Lucia Caminos 01, gym bag" },
  ],
};
