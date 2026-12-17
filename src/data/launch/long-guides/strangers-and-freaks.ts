import type { LongGuide } from "./types";

export const strangersAndFreaksGuide: LongGuide = {
  slug: "strangers-and-freaks",
  path: "/guides/strangers-and-freaks",
  title: "GTA 6 Strangers and Freaks: Which Side Strands Count",
  heading: "Strangers and Freaks: which side strands count",
  description:
    "The GTA 6 side strands for Kirk, Kyle, Bret, Yago, and the jobs that look similar but do not count for Strangers and Freaks. Unofficial.",
  keywords: ["GTA 6 Strangers and Freaks", "GTA 6 side missions", "GTA 6 Kirk", "GTA 6 Yago"],
  updated: "2026-12-17",
  image: "/images/official/media/screenshots-people-drequan-priest-drequan-priest-01.webp",
  imageAlt: "Dre'Quan Priest. Image: Rockstar Games",
  kind: "guide",
  intro: [
    "Not every phone call is Strangers and Freaks. Some strands count toward that set. Some are real side work that pays a trophy and still does not count. Doing all of them is fine. Doing the wrong ones and expecting the set to tick is how the list looks stuck.",
    "The strands below are the ones on our mission pages, checked against PowerPyx's side-mission list and the GamesRadar trophy notes those pages cite. Job names in the tables are the names we store. We do not walk through their endings.",
    "The [story walkthrough](/guides/story-walkthrough) is the main missions. This page is the side strands that hang off the same three chapters.",
  ],
  facts: [
    { label: "Counts", value: "Kirk, Kyle, Bret, Yago" },
    { label: "Does not count", value: "Shirley, Billy, Andy, Yasmani, Randy, Tyrone" },
    { label: "Missable note", value: "Yago has a time-limited race" },
    { label: "Character locks", value: "Some jobs are Jason-only or Lucia-only" },
  ],
  sections: [
    {
      id: "counts",
      heading: "The strands that count",
      paragraphs: [
        "Kirk's strand runs from Chapter 1 into Chapter 2 and counts. Some parts only start at night. The jobs we list are Search for the Skunk Ape, Search for Tree Effigies, and Help Kirk Find Mr. Mangrove, which is Lucia only. Kyle's strand starts in Chapter 2 and counts: Check Out McKittrick Farm, Collect Chemicals for Kyle, and Buddy?. The farm is also where the mutated strawberry, a permanent stamina boost, gets offered. That boost is on the [stat upgrades guide](/guides/permanent-stat-upgrades). Eating it is not required for the strand to exist.",
        "Bret's hunting jobs start in Chapter 2. The first, Veteran Hunted, is Jason only. His decks are the hunting checklist, and a unique animal for him earns Fair Game. The [hunting guide](/guides/hunting-with-bret) is the shot quality. Yago's street racing starts in Chapter 3 and counts. One race is time-limited and can be missed. Bumper to Bumper and Brother to Brother are Jason only. Race Against Yago is the time-limited one. Join a Street Race is the opener, the same marker the [races guide](/guides/street-races) names in Salton after Dealer's Choice.",
      ],
      table: {
        caption: "Strands that count for Strangers and Freaks",
        head: ["Giver", "Chapter", "Lock we know"],
        rows: [
          ["Kirk", "1 into 2", "Mr. Mangrove is Lucia only. Some parts are night only"],
          ["Kyle", "2", "Starts at McKittrick Farm"],
          ["Bret Vogel", "2", "Veteran Hunted is Jason only"],
          ["Yago", "3", "Two Jason-only jobs. One race is time-limited"],
        ],
      },
    },
    {
      id: "not",
      heading: "Real jobs that do not count",
      paragraphs: [
        "Shirley's two jobs are gone after Chapter 1: Get Shirley's Rum and Steal the Scooter. They do not count. Billy's Mud Club jobs start in Chapter 2, end with The Lone Rider trophy, and do not count. The job names we store are Thrillbillies, Twist Wrist, Smash, Grab, Mall Rats (solo), The Impaler, and Hometown Heroes. Thrillbillies is also the story gate for the race club. The trophy and the race checklist are separate from Strangers and Freaks.",
        "Andy's strand is Lucia only, starts in Chapter 3, and his last job earns Road to Rehabilitation without counting. Yasmani's robbery jobs start in Chapter 3: jewelry, ATMs, payday loans, and Tail the Security Van. They do not count, and they are still the Chapter 3 money. Randy's wish list starts in Chapter 3 and earns Supply and Demand. It does not count. Tyrone's jobs start in Chapter 3, his last one earns Spin On This, and they do not count either.",
      ],
      table: {
        caption: "Side work with a different reward",
        head: ["Giver", "Counts?", "What you do get"],
        rows: [
          ["Shirley", "No", "Two Chapter 1 jobs, then they are gone"],
          ["Billy", "No", "The Lone Rider trophy"],
          ["Andy", "No", "Road to Rehabilitation. Lucia only"],
          ["Yasmani", "No", "Jewelry, ATM, and payday-loan work"],
          ["Randy", "No", "Supply and Demand"],
          ["Tyrone", "No", "Spin On This"],
        ],
      },
    },
    {
      id: "locks",
      heading: "Character locks and night",
      paragraphs: [
        "If a marker is missing, switch characters before you decide the strand broke. Coffee Break is when open-world switching starts. Hold Right on the D-pad, then R1 or RB. Jason-only jobs will not appear for Lucia, and Andy will not appear for Jason. The [Jason and Lucia guide](/guides/jason-and-lucia) is the switch in more detail.",
        "Kirk's night parts need the clock, not a different save. If the marker is absent in daylight, come back after dark before you abandon the strand. We are not printing a minute on the clock. 'At night' is the note we have.",
      ],
    },
    {
      id: "miss",
      heading: "What you can miss",
      paragraphs: [
        "Shirley's jobs leave with Chapter 1. If you want them, do them before that chapter ends. They are not the Strangers set, so missing them does not blank that set. It does blank her two errands. Yago's time-limited race is the one we flag inside a strand that does count. Do not leave Race Against Yago sitting if the prompt says the window is short. We do not have a day count for that window, so treat 'time-limited' as soon.",
        "Bret's decks are also an all-or-nothing row on the 100% list, 15 of 15, whether or not you care about the Strangers label. Skipping Bret skips Fair Game and the Rebel at the end of his list. That is a bigger loss than skipping Shirley.",
      ],
      unconfirmed:
        "Not confirmed here: a percentage value for the Strangers and Freaks set, the length of Yago's time limit, and any strand that is not in the tables. If a giver is missing from this page, we have not written them up.",
    },
    {
      id: "order",
      heading: "A practical order",
      paragraphs: [
        "Chapter 1: do Shirley's two jobs if you want them at all, and start Kirk, including the night parts. Chapter 2: Kyle, Bret as Jason, and Billy if you want The Lone Rider and the Mud Club. Chapter 3: Yago promptly, then Andy as Lucia, Yasmani for money, Randy for the car trophy, Tyrone for Spin On This. The money from Yasmani and Tyrone is the [fence](/guides/selling-to-fences) economy. The Strangers label is the Kirk, Kyle, Bret, and Yago column.",
        "Optional story tasks on the 100% list are a different '100 optional tasks' row. We are not claiming these strands are that entire row. Check Progress when a strand ends and see what actually moved.",
      ],
      bullets: [
        "Count Kirk, Kyle, Bret, and Yago toward Strangers and Freaks.",
        "Do Shirley before Chapter 1 ends if you want her jobs.",
        "Switch to Jason for Bret's first hunt and for Yago's Jason-only races.",
        "Switch to Lucia for Mr. Mangrove and for Andy.",
        "Do Yago's time-limited race when it appears.",
      ],
    },
  ],
  faqs: [
    {
      question: "What counts as Strangers and Freaks in GTA 6?",
      answer: "On our mission pages, Kirk, Kyle, Bret, and Yago count. Shirley, Billy, Andy, Yasmani, Randy, and Tyrone are real side strands that do not.",
    },
    {
      question: "Are Shirley's jobs missable?",
      answer: "Yes. They are two Chapter 1 jobs, Get Shirley's Rum and Steal the Scooter, and they are gone after that chapter. They do not count for the set.",
    },
    {
      question: "Which jobs are character-specific?",
      answer: "Mr. Mangrove is Lucia only. Veteran Hunted is Jason only. Bumper to Bumper and Brother to Brother are Jason only. Andy's whole strand is Lucia only.",
    },
    {
      question: "Can you miss a Strangers strand?",
      answer: "Yago's Race Against Yago is time-limited. We do not have a day count, so do it when it appears. Shirley's jobs expire with Chapter 1 and are not part of the set.",
    },
    {
      question: "Does Bret count?",
      answer: "Yes. His hunting jobs start in Chapter 2, the first is Jason only, and a unique animal for him earns Fair Game. The 15 decks are also required for 100%.",
    },
  ],
  related: [
    { href: "/guides/story-walkthrough", title: "Story walkthrough", line: "The main missions", image: "/images/official/media/screenshots-people-jason-and-lucia-jason-and-lucia-12.webp", imageAlt: "Jason and Lucia. Image: Rockstar Games", kind: "mission" },
    { href: "/guides/hunting-with-bret", title: "Hunting with Bret", line: "The strand that also fills 15 decks", image: "/images/official/media/screenshots-places-mount-kalaga-national-park-mount-kalaga-national-park-03.webp", imageAlt: "Hunters in Mount Kalaga. Image: Rockstar Games", kind: "activity" },
    { href: "/guides/street-races", title: "Street races", line: "Yago's world, plus the other venues", image: "/images/official/frames/track-racing.webp", imageAlt: "Stock cars on a road course. Image: Rockstar Games", kind: "activity" },
    { href: "/missions", title: "Missions", line: "Every strand page", image: "/images/official/media/screenshots-people-jason-duval-jason-duval-01.webp", imageAlt: "Jason Duval. Image: Rockstar Games", kind: "mission" },
    { href: "/guides/chapter-unlocks", title: "Chapter unlocks", line: "When each giver can appear", image: "/images/official/media/screenshots-people-lucia-caminos-lucia-caminos-02.webp", imageAlt: "Lucia Caminos. Image: Rockstar Games", kind: "guide" },
  ],
  replaces: [],
  sources: [
    { label: "Our mission pages for each giver, citing PowerPyx's Strangers and Freaks list and GamesRadar's trophy notes" },
  ],
};
