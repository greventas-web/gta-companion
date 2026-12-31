import type { LongGuide } from "./types";

export const bestCarsGuide: LongGuide = {
  slug: "best-cars",
  path: "/guides/best-cars",
  title: "Best GTA 6 Cars by Class: Super, Sports, Muscle, Off-Road and Rare",
  heading: "Fastest and best GTA 6 cars by class",
  description:
    "The fastest and best GTA 6 cars by class: Super, Sports, Muscle, Off-Road and Rare or Hidden, with catalog photos, in-game stat bars, car pages and map spawn links. Complements the fastest-cars ranking. Unofficial.",
  keywords: [
    "GTA 6 best cars",
    "GTA 6 best cars by class",
    "GTA 6 fastest cars",
    "GTA 6 best super car",
    "GTA 6 best sports car",
    "GTA 6 best muscle car",
    "GTA 6 best off-road car",
    "GTA 6 rare cars",
    "GTA 6 hidden cars",
  ],
  updated: "2026-12-31",
  image: "/images/showroom/vehicles/truffade-thrax.webp",
  imageAlt: "Truffade Thrax on a sunlit Vice City coastal road",
  kind: "vehicle",
  intro: [
    "This page ranks the best GTA 6 cars by class, using the in-game Speed, Acceleration and Handling bars already checked on each catalog page. It is the class hub. The [fastest cars ranking](/fastest-cars) stays the Speed-only list, [best cars to steal](/guides/best-cars-to-steal) covers early keepers, and [hidden cars](/guides/hidden-cars) covers garage codes and one-offs.",
    "Every card below opens the car page and a map spawn or the standout layer. Bars are the in-game card, out of 10, not a timed mile.",
  ],
  facts: [
    { label: "Fastest Super on this site", value: "Andrew Node's Thrax, Speed 9.2" },
    { label: "Fastest regular Super", value: "Truffade Thrax, Speed 8.7" },
    { label: "Fastest Sports", value: "Pfister Comet S2, Speed 7.7" },
    { label: "Fastest Muscle", value: "Bravado Gauntlet Hellfire, Speed 7.8" },
    { label: "How to keep one", value: "Steal, scan with WAiNK, then register" },
  ],
  sections: [
    {
      id: "how-to-read",
      heading: "How to read these class picks",
      paragraphs: [
        "GTA 6 does not print a miles-per-hour top speed on the vehicle card. What it does print is Speed, Acceleration, Handling, Off-road handling and Strength, each out of 10. The grids under this section sort each class by that Speed bar and show the catalog photo.",
        "A high Speed bar is a highway car. Off-road picks care more about the dirt handling bar and a spawn you can actually reach. Rare and hidden cars are worth the trip even when a cheaper street car is quicker, because they are one-offs.",
        "Need a chase car tonight? Steal a [Pfister Comet S2](/vehicles/pfister-comet-s2) if one is on the street. Need the top of the catalog? Work toward [Andrew Node's Thrax](/vehicles/andrew-nodes-thrax) or the regular [Truffade Thrax](/vehicles/truffade-thrax). Need dirt? Start with the ['67 Vapid Dominator Buggy](/vehicles/vapid-dominator-buggy) or the [Gunrunner Kamacho](/vehicles/canis-gunrunner-kamacho).",
      ],
    },
    {
      id: "keep-and-sell",
      heading: "Keep it, or flip it for cash",
      paragraphs: [
        "There are no dealers. Scan the car, check the tracker, then register it if you want it in a garage. Untracked cars can go to Moses in Chapter 2. Standard-tracker cars can be sold or registered at a Pay 'n' Spray from Chapter 3. Randy pays the most for wish-list cars once you have the key cloner. The [make money fast](/guides/make-money-fast) guide has the payouts.",
        "Open the [Leonida map](/map) for standout pins, or jump from a car card. Spawn notes on each vehicle page beat a random highway steal.",
      ],
    },
    {
      id: "related-lists",
      heading: "The other car lists, and what each one is for",
      paragraphs: [
        "Use [fastest cars](/fastest-cars) when you only care about the Speed ranking. Use [best cars to steal](/guides/best-cars-to-steal) for Chapter 1 to 3 keepers such as the Spiderweb Coquette and Charred Toros. Use [hidden cars](/guides/hidden-cars) for garage codes, gold cars and Randy's list. This page is the class comparison with photos and bars.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the best car in GTA 6?",
      answer:
        "By catalog Speed bars, Andrew Node's Thrax is the fastest Standout at 9.2, and the regular Truffade Thrax leads the base Supers at 8.7. The best car for you still depends on class, tracker and whether you can keep it.",
    },
    {
      question: "What is the best sports car in GTA 6?",
      answer: "The Pfister Comet S2, Speed 7.7. It is also a street car, so you do not need a wish list or a cheat to sit in one.",
    },
    {
      question: "What is the best muscle car in GTA 6?",
      answer: "The Bravado Gauntlet Hellfire, Speed 7.8. One documented spot is the Nova Auto Junkyard in Hamlet.",
    },
    {
      question: "Where do I see rare GTA 6 car spawns?",
      answer: "Open the rare and hidden cards on this page, then use the map spawn button. Hidden garage codes are also on the safe codes and hidden cars guides.",
    },
  ],
  related: [
    { href: "/fastest-cars", title: "Fastest cars ranking", kind: "vehicle" },
    { href: "/guides/best-cars-to-steal", title: "Best cars to steal", kind: "vehicle" },
    { href: "/guides/hidden-cars", title: "Hidden and rare cars", kind: "vehicle" },
    { href: "/guides/safe-codes", title: "Safe and garage codes", kind: "money" },
    { href: "/guides/make-money-fast", title: "Make money fast", kind: "money" },
    { href: "/vehicles", title: "All vehicles", kind: "vehicle" },
    { href: "/vehicles/truffade-thrax", title: "Truffade Thrax", kind: "vehicle" },
    { href: "/vehicles/pfister-comet-s2", title: "Pfister Comet S2", kind: "vehicle" },
    { href: "/map?category=standouts", title: "Standout cars on the map", kind: "vehicle" },
  ],
  replaces: [],
  sources: [
    { label: "Catalog Speed bars already checked on each vehicle page" },
    { label: "Our PS5 playthrough notes used on the fastest-cars and hidden-cars guides" },
    { label: "AllThingsHow, fastest cars by Speed rating", href: "https://allthings.how/gta-6-fastest-cars/" },
    { label: "Timesaver, GTA 6 cars dataset (CC BY 4.0)", href: "https://timesaver.gg/tools/gta-6/cars" },
  ],
};
