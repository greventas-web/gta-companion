import type { LongGuide } from "./types";
import { statUpgradeSources } from "../batch19-sources";

export const permanentStatUpgradesGuide: LongGuide = {
  slug: "permanent-stat-upgrades",
  path: "/guides/permanent-stat-upgrades",
  title: "GTA 6 Permanent Stat Upgrades: Max Health, Stamina and Focus",
  heading: "Permanent stat upgrades: every max health, stamina and Focus boost",
  description:
    "Every GTA 6 activity that permanently raises max health, stamina or Focus: the alien rescue, the Mill Station Experimental Drug, The Final Flush, Kyle's strawberry, the Mushroom Trip and the brainwashing bunker. Unofficial.",
  keywords: [
    "GTA 6 permanent stat upgrades",
    "GTA 6 increase max health",
    "GTA 6 increase stamina",
    "GTA 6 increase focus",
    "GTA 6 experimental drug",
    "GTA 6 mushroom trip",
    "GTA 6 Kyle strawberry",
    "GTA 6 brainwashing focus",
  ],
  updated: "2026-12-02",
  image: "/images/footage/phone/fitness-app.webp",
  imageAlt: "The Fitness app on the phone, where Strength, Cardio and Focus are tracked",
  kind: "guide",
  intro: [
    "Seven activities give a permanent boost in GTA 6. One raises all three stats, two raise health, three raise stamina and one raises Focus. None of them are needed to finish the story.",
    "Gyms, meditation, fishing and pool also build health, stamina and Focus over time. That slower training is on the side activities guide and in the Jason and Lucia stats section. This page is only the one-off boosts that raise the maximum.",
  ],
  facts: [
    { label: "All three stats", value: "Alien Abduction" },
    { label: "Health", value: "Mill Station Radar Base, plus one secret event" },
    { label: "Stamina", value: "The Final Flush, Kyle's strawberry, Mushroom Trip" },
    { label: "Focus", value: "Brainwashing program (Project Rumba)" },
  ],
  sections: [
    {
      id: "boosts",
      heading: "The seven permanent boosts",
      image: {
        src: "/images/footage/phone/fitness-app.webp",
        alt: "The Fitness app showing Strength, Cardio and Focus",
        caption: "Strength, Cardio and Focus on the phone. The boosts below raise the maximum, which is separate from the bars you train.",
        width: 1024,
        height: 640,
      },
      paragraphs: [
        "Each row is a one-off. Doing it raises the maximum of the stat in the second column, and the everyday workouts are a separate thing. A dash means the guides we used did not pin that activity to a chapter.",
      ],
      table: {
        caption: "Permanent boosts",
        head: ["Activity", "Stat", "Where it starts", "Chapter"],
        rows: [
          ["Alien Abduction", "Health, stamina and Focus", "Alien questline (Easter eggs guide)", "—"],
          ["Mill Station Experimental Drug", "Health", "Mill Station Radar Base, Grassrivers", "—"],
          ["Secret event", "Health", "Left out on purpose", "—"],
          ["The Final Flush", "Stamina", "Corsair Key bathroom block", "Chapter 1"],
          ["Kyle's strawberry", "Stamina", "McKittrick Farm, after Collect Chemicals for Kyle", "Chapter 2"],
          ["Mushroom Trip", "Stamina", "South-east shore of Lake Tallaloko", "—"],
          ["Brainwashing program (Project Rumba)", "Focus", "Friends of Freedmon, Downtown Vice City", "Chapter 3"],
        ],
      },
    },
    {
      id: "alien",
      heading: "Alien Abduction: all three stats",
      paragraphs: [
        "The alien questline ends with rescuing the alien from a facility, and that final rescue gives permanent boosts to health, stamina and Focus. The opening sighting is only the start. You do not get the stat boosts from seeing the craft the first time.",
        "The steps live on the Easter eggs guide, in the aliens section. Guides differ on the start time, so follow that page instead of a clock time printed here.",
      ],
    },
    {
      id: "experimental-drug",
      heading: "Mill Station Radar Base: max health",
      paragraphs: [
        "Mill Station Radar Base is in the Grassrivers, north of Watson Bay. From the road it looks like an abandoned radar station. It is a guarded illegal operation, and there is a clean lab inside.",
        "Get in over the roof. Guides use the roof hatch. In the lab's corner treatment room, take the Experimental Drug from the table beside the patient's chair. That dose permanently raises max health.",
        "The same base holds the Hostile Super400 shotgun and a safe. The drug is the health boost. The gun and the safe are extra loot in the building, not a second stat upgrade.",
      ],
    },
    {
      id: "final-flush",
      heading: "The Final Flush: stamina",
      paragraphs: [
        "The Final Flush starts in the men's room of the bathroom block on Corsair Key. Scan the #NOFLUSHERS QR poster with WAiNK, reply TRUTH, then see Dr. Merle's quests through. Finishing them permanently raises max stamina. The quest is available from Chapter 1.",
        "A shorter version of the same thread is under smaller secrets on the Easter eggs guide. Follow that page for the stops after the poster. This one is a stamina boost only. It does not raise health or Focus.",
      ],
    },
    {
      id: "kyle",
      heading: "Kyle's strawberry: stamina",
      paragraphs: [
        "Kyle's strawberry is a Chapter 2 upgrade. After Check Out McKittrick Farm, Kyle texts about a day later with Collect Chemicals for Kyle. The pickup is marked in Leonard County. Do that job, then go back to the farm.",
        "At the farm he offers a mutated strawberry. Eat it and you get a permanent stamina boost. There is no downside. Strawberries he offers later only give a short boost, and eating more of them does not stack on the permanent one.",
        "Refusing costs nothing, but you miss the upgrade. Eat the first mutated strawberry when he offers it if you want the permanent stamina boost.",
      ],
    },
    {
      id: "mushroom-trip",
      heading: "Mushroom Trip: stamina",
      paragraphs: [
        "The Mushroom Trip starts at an orange Scoop container at a small construction-site camp by the south-east shore of Lake Tallaloko, just north of Millport in Lummox County. There is no map icon, so you have to go to the shore and look for the container.",
        "On the workbench, take the package marked ??? with an eye drawing on it. Only the character who eats it gets the boost, so decide whether you want it on Jason or Lucia before you start. The other character does not gain the stamina.",
        "Finish the trip. Choosing Give Up ends it with nothing, and the permanent stamina boost does not apply. This is the third stamina upgrade, alongside The Final Flush and Kyle's strawberry.",
      ],
    },
    {
      id: "brainwashing",
      heading: "Brainwashing program: Focus",
      paragraphs: [
        "The brainwashing program is a Chapter 3 side quest for Jose Bermudez, also called Project Rumba. It starts at the Friends of Freedmon landmark in Downtown Vice City, leads to President Russo's bunker on Sharktooth Island, then to a hidden hatch bunker.",
        "The hatch code is 085355. The photo in the presidential bunker's safe shows where that hatch is, and the same code is on the safe codes page. Guides describe the hatch area differently, so use the photo from the safe.",
        "In that bunker, sit at the TV showing a pink swirl to start the program. This page stops at how you start it and what you keep. Finishing the program raises max Focus for good, and the Brainwasher 1922 pistol is by the TV afterwards.",
      ],
      unconfirmed: "Guides place the hatch bunker in different areas, so follow the photo from the presidential bunker's safe.",
    },
    {
      id: "secret",
      heading: "One more health boost, left out",
      paragraphs: [
        "One more permanent health boost comes from a secret event we're not spoiling. It is the second health-only upgrade, next to the Experimental Drug at Mill Station Radar Base. The name, the place and the time stay off this page so the event can still be a surprise.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do you increase max health in GTA 6?",
      answer:
        "Two activities raise max health on their own, and a third raises health along with the other stats. The Experimental Drug at Mill Station Radar Base, in the Grassrivers north of Watson Bay, permanently raises max health. Take it from the table beside the patient's chair in the lab's corner treatment room, after you get in over the roof. Rescuing the alien at the end of the alien questline also raises health, along with stamina and Focus. One more health boost comes from a secret event we're not spoiling.",
    },
    {
      question: "How do you increase stamina permanently in GTA 6?",
      answer:
        "Three activities raise max stamina, and the alien rescue raises it as well. The Final Flush starts in the men's room on Corsair Key: scan the #NOFLUSHERS poster with WAiNK, reply TRUTH, and see Dr. Merle's quests through. It is available from Chapter 1. In Chapter 2, after Check Out McKittrick Farm, eat the mutated strawberry Kyle offers when you return from Collect Chemicals for Kyle. The Mushroom Trip is the ??? package with an eye drawing, in an orange Scoop container by the south-east shore of Lake Tallaloko. Finish the trip. Give Up ends it with nothing.",
    },
    {
      question: "How do you increase Focus permanently in GTA 6?",
      answer:
        "The brainwashing program, Project Rumba, raises max Focus for good. It is a Chapter 3 side quest for Jose Bermudez. It starts at the Friends of Freedmon landmark in Downtown Vice City. The hidden hatch code is 085355, shown in a photo in President Russo's bunker safe. Sit at the TV with the pink swirl to start the program. The alien rescue also raises Focus, along with health and stamina. Meditation, fishing and pool build Focus over time, and those are covered on the side activities guide.",
    },
    {
      question: "Should you eat Kyle's strawberry in GTA 6?",
      answer:
        "Yes, if you want the upgrade. After Check Out McKittrick Farm in Chapter 2, Kyle texts about a day later with Collect Chemicals for Kyle, and the pickup is marked in Leonard County. Back at the farm, the mutated strawberry gives a permanent stamina boost and there is no downside. Later strawberries only give a short boost, and eating more does not stack. Refusing costs nothing, but you miss the upgrade.",
    },
    {
      question: "Where is the Experimental Drug in GTA 6?",
      answer:
        "At Mill Station Radar Base in the Grassrivers, north of Watson Bay. The station looks abandoned and is a guarded illegal operation with a clean lab inside. Get in over the roof, the way guides do through the roof hatch, and take the Experimental Drug from the table beside the patient's chair in the corner treatment room. It permanently raises max health. The base also holds the Hostile Super400 shotgun and a safe.",
    },
    {
      question: "What is the bunker hatch code in the brainwashing quest?",
      answer:
        "085355. Project Rumba starts at the Friends of Freedmon landmark in Downtown Vice City in Chapter 3, goes to President Russo's bunker on Sharktooth Island, then to a hidden hatch. The photo in the presidential bunker's safe shows where the hatch is. Guides place that bunker in different areas, so follow the photo. Sit at the TV showing a pink swirl to start the program. Finishing it raises max Focus, and the Brainwasher 1922 is by the TV afterwards.",
    },
  ],
  related: [
    { href: "/guides/easter-eggs#aliens", title: "Alien questline", kind: "guide" },
    { href: "/guides/easter-eggs#small", title: "The Final Flush", kind: "guide" },
    { href: "/guides/side-activities", title: "Side activities", kind: "activity" },
    { href: "/guides/jason-and-lucia#stats", title: "Health, stamina and Focus", kind: "character" },
    { href: "/guides/100-percent-completion", title: "100% completion", kind: "guide" },
    { href: "/guides/safe-codes", title: "Safe codes", kind: "guide" },
    { href: "/collectibles/luxury-watches", title: "Luxury watches", kind: "collectible" },
  ],
  replaces: [],
  sources: statUpgradeSources,
};
