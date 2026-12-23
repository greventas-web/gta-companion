import type { LongGuide } from "./types";

/**
 * Patch notes and known-bug tracker. Facts rewritten from GTA Playbook's
 * patch-notes page, checked 20 December 2026:
 * https://gtaplaybook.com/gta6/answers/patch-notes/
 */
export const patchNotesGuide: LongGuide = {
  slug: "patch-notes",
  path: "/guides/patch-notes",
  title: "GTA 6 Patch Notes and Known Bugs",
  heading: "Patch notes and known bugs",
  description:
    "GTA 6 patch notes tracker: the 8 December 2026 update 1.003.001, the 30 November fix patch, mission blockers, and the next 1.004 build with no date. Unofficial.",
  keywords: [
    "GTA 6 patch notes",
    "GTA 6 known bugs",
    "GTA 6 update 1.003.001",
    "GTA 6 update 1.004",
    "GTA 6 Fully Catered",
    "GTA 6 Power Play bug",
    "GTA 6 Cartel Heist bug",
  ],
  updated: "2026-12-20",
  image: "/images/official/media/screenshots-places-vice-city-vice-city-08.webp",
  imageAlt: "Vice City at night, with the Ferris wheel and skyline. Image: Rockstar Games",
  kind: "guide",
  intro: [
    "The latest GTA 6 update is 1.003.001, released on 8 December 2026. Xbox Series X|S shows the same build as 1.0.3.1. It is a fix patch with no new content: about 600 MB on PS5 and about 1.8 GB on Xbox.",
    "This page is the short tracker. It lists what that update unblocked, the bugs it closed, the bigger 30 November patch that came before it, and the next build people are calling 1.004, which still has no date. Versions, sizes and fix lists below are rewritten from [GTA Playbook's patch-notes page](https://gtaplaybook.com/gta6/answers/patch-notes/), last checked on 20 December 2026. Longer sales and launch context stays on the [since-launch guide](/guides/since-launch).",
  ],
  facts: [
    { label: "Latest update", value: "1.003.001, 8 December 2026" },
    { label: "Xbox version", value: "1.0.3.1" },
    { label: "Download size", value: "~600 MB PS5 / ~1.8 GB Xbox" },
    { label: "New content", value: "None" },
    { label: "Previous big patch", value: "30 November 2026, 100+ fixes" },
    { label: "Next expected", value: "1.004, no date" },
  ],
  timeline: [
    {
      version: "1.003.001",
      date: "8 December 2026",
      size: "~600 MB PS5 / ~1.8 GB Xbox (1.0.3.1)",
      summary:
        "Fix patch. Unblocks Fully Catered, Power Play and The Cartel Heist. Also covers autosaves, invisible or merged characters, Joey's Mod Shop, falling through the map on the phone, and wanted levels. The stash bag duplication glitch no longer works.",
      image: {
        src: "/images/footage/places/coastal-auto-care.webp",
        alt: "Coastal Auto Care, Joey's mod shop in Key Lento",
        caption: "Joey's shop in Key Lento. The 8 December notes include getting stuck inside this mod shop.",
        width: 1600,
        height: 900,
      },
    },
    {
      version: "30 November patch",
      date: "30 November 2026",
      size: "100+ fixes",
      summary:
        "The big fix patch before 1.003.001. More than 100 fixes. No new missions, vehicles or modes in the notes we already published for that day.",
      image: {
        src: "/images/footage/places/wanted-hamlet-police.webp",
        alt: "Leaving the Hamlet police lot with a cruiser behind",
        caption: "Wanted-level trouble was already in the November notes. The 8 December patch lists wanted levels again.",
        width: 1600,
        height: 900,
      },
    },
    {
      version: "1.004",
      date: "No date",
      size: "Not released",
      summary: "The next expected build. As of 20 December 2026 there is no date and no notes for it.",
      image: {
        src: "/images/official/media/screenshots-people-jason-and-lucia-jason-and-lucia-09.webp",
        alt: "Jason and Lucia. Image: Rockstar Games",
        caption: "Image: Rockstar Games. 1.004 is the next number in line. Rockstar has not dated it.",
        width: 1600,
        height: 900,
      },
    },
  ],
  sections: [
    {
      id: "stuck",
      heading: "Stuck on a mission? Check this first",
      paragraphs: [
        "If a story job will not finish, start with the installed version. On PS5, highlight GTA VI, press Options and open Information. You want 1.003.001. Then work down this list. Fully Catered and Power Play do not have their own walkthrough pages here. The Cartel Heist does.",
      ],
      steps: [
        "Install 1.003.001 (1.0.3.1 on Xbox), then close the game fully and load the save again.",
        "Fully Catered: the mission could list twice and crash when you finished it. That pair is what 1.003.001 targets. The [mission list](/missions) and the [story walkthrough](/guides/story-walkthrough) are the pages we have; there is no separate Fully Catered walkthrough.",
        "Power Play: you could not photograph the heist equipment or flip the whiteboard, so the job never moved on. Same update. No dedicated Power Play walkthrough is on this site yet, so use the [mission list](/missions) after you update.",
        "The Cartel Heist: explosive bags could be missing from the van after you died on the mission. Update first, then open [The Cartel Heist](/missions/the-cartel-heist) and the [Chapter 3 notes](/guides/story-walkthrough#chapter-3). Make a manual save before you start it.",
        "Autosave not firing, Jason or Lucia invisible, or two models merged: those are 1.003.001 fixes, not a new story beat.",
        "Stuck in Joey's Mod Shop: see [mod shops](/guides/mod-shops-and-customization). Falling through the map while the phone is open: see [phone and apps](/guides/phone-and-apps). Wanted level applying wrong: see the [wanted system](/wanted-system).",
      ],
    },
    {
      id: "latest",
      heading: "8 December 2026: update 1.003.001",
      paragraphs: [
        "Rockstar shipped this build on 8 December 2026 for PlayStation 5 and Xbox Series X|S. PS5 reports 1.003.001. Xbox reports 1.0.3.1. The download is about 600 MB on PS5 and about 1.8 GB on Xbox. It adds no new content.",
        "The mission fixes are the ones that stop a save. Fully Catered could show up twice in the mission list and crash the game when you finished it. Power Play could stall because you could not photograph the heist equipment or flip the whiteboard. The Cartel Heist could leave the explosive bags missing from the van after you died on the mission.",
        "The same patch also covers autosaves that were not firing, Jason or Lucia turning invisible, character models merging, getting stuck in Joey's Mod Shop, falling through the map while using the phone, and wanted levels not applying correctly. After this update the stash bag duplication glitch no longer works.",
        "Our earlier [8 December news post](/news/gta-vi-update-1-003-001) covers the same build from the day it landed. This tracker is the page to reopen when a later patch ships.",
      ],
      image: {
        src: "/images/footage/phone/phone-home.webp",
        alt: "The in-game phone home screen",
        caption: "Falling through the map while using the phone is one of the 8 December fixes.",
        width: 900,
        height: 506,
      },
    },
    {
      id: "november-30",
      heading: "30 November 2026: the big fix patch",
      paragraphs: [
        "Before 1.003.001, the previous large update landed on 30 November 2026. That patch carried more than 100 fixes. It is the one that first treated Fully Catered as a restart workaround, before the December build went after the duplicate listing and the crash.",
        "The day-of write-up is the [November 30 news post](/news/gta-vi-title-update-930). Use this tracker for the current version number, and that post if you need the longer November list.",
      ],
    },
    {
      id: "next",
      heading: "What comes after 1.003.001",
      paragraphs: [
        "The next expected update is 1.004. As of 20 December 2026 it has no date. Until it ships, 1.003.001 remains the latest build on PS5, and 1.0.3.1 remains the Xbox label for that same patch.",
      ],
      unconfirmed: "Rockstar has not given a date or notes for 1.004. Treat any calendar rumour as unofficial until a support post lands.",
    },
    {
      id: "known-bugs",
      heading: "Known bugs this tracker is watching",
      paragraphs: [
        "These are the problems named for the current patch, not a full list of every leftover glitch in the game. If you are still seeing one of them, confirm the version first.",
      ],
      bullets: [
        "Fully Catered listing twice, then crashing on finish. Fixed in 1.003.001.",
        "Power Play stuck because the heist equipment photo or the whiteboard flip would not register. Fixed in 1.003.001.",
        "The Cartel Heist: explosive bags missing from the van after a death. Fixed in 1.003.001. Walkthrough: [The Cartel Heist](/missions/the-cartel-heist).",
        "Autosaves not firing. Fixed in 1.003.001. A manual save before a big job is still the safer habit; see [how saving works](/guides/story-walkthrough).",
        "Jason or Lucia turning invisible, or models merging. Fixed in 1.003.001.",
        "Getting stuck in Joey's Mod Shop. Fixed in 1.003.001. Shop guide: [mod shops](/guides/mod-shops-and-customization).",
        "Falling through the map while using the phone. Fixed in 1.003.001.",
        "Wanted levels not applying correctly. Fixed in 1.003.001. See [wanted system](/wanted-system).",
        "Stash bag duplication. The glitch no longer works after 1.003.001.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the latest GTA 6 update?",
      answer:
        "1.003.001 on 8 December 2026, shown as 1.0.3.1 on Xbox. About 600 MB on PS5 and about 1.8 GB on Xbox. It is a fix patch with no new content.",
    },
    {
      question: "Which missions did 1.003.001 unblock?",
      answer:
        "Fully Catered (duplicate listing and a crash on finish), Power Play (could not photograph the heist equipment or flip the whiteboard), and The Cartel Heist (explosive bags missing from the van after death).",
    },
    {
      question: "When is GTA 6 update 1.004 coming?",
      answer: "There is no date. 1.004 is the next expected build after 1.003.001.",
    },
    {
      question: "Does the stash bag duplication glitch still work?",
      answer: "No. After the 8 December 2026 update, that duplication glitch no longer works.",
    },
  ],
  related: [
    { href: "/guides/since-launch", title: "Since launch", kind: "guide" },
    { href: "/news/gta-vi-update-1-003-001", title: "December 8 update", kind: "news" },
    { href: "/news/gta-vi-title-update-930", title: "November 30 patch notes", kind: "news" },
    { href: "/missions/the-cartel-heist", title: "The Cartel Heist", kind: "mission" },
    { href: "/guides/story-walkthrough", title: "Story walkthrough", kind: "guide" },
    { href: "/guides/mod-shops-and-customization", title: "Mod shops", kind: "mod" },
    { href: "/wanted-system", title: "Wanted system", kind: "activity" },
    { href: "/guides/phone-and-apps", title: "Phone and apps", kind: "phone" },
  ],
  replaces: [],
  sources: [
    {
      label: "GTA Playbook, patch notes and known bugs (checked 20 December 2026)",
      href: "https://gtaplaybook.com/gta6/answers/patch-notes/",
    },
  ],
};
