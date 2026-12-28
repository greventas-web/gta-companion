/**
 * GTA 6 title-update tracker.
 *
 * Facts rewritten from Rockstar Support notes and the outlet reports named
 * on the page. Last checked 28 December 2026. Download sizes are press
 * figures; Rockstar does not print them.
 */

export type PatchNote = {
  id: string;
  date: string;
  dateLabel: string;
  ps5: string;
  xbox: string;
  size: string;
  rockstarTitle?: string;
  summary: string;
  fixes: readonly string[];
  newsHref: string;
  image: string;
  imageAlt: string;
};

export const PATCH_NOTES_CHECKED = "2026-12-28";

export const latestPatch = {
  ps5: "1.003.001",
  xbox: "1.0.3.1",
  dateLabel: "December 8, 2026",
  size: "About 600 MB on PS5, about 1.8 GB on Xbox",
} as const;

export const patchNotes: readonly PatchNote[] = [
  {
    id: "1-003-001",
    date: "2026-12-08",
    dateLabel: "December 8, 2026",
    ps5: "1.003.001",
    xbox: "1.0.3.1",
    size: "About 600–612 MB on PS5, 1.77 GB on Xbox Series X|S",
    rockstarTitle: "Title Update 930.087.001 (December 8 section)",
    summary:
      "Third post-launch update. Fixes only. Three story jobs that could stall a save, plus autosave, heat haze, and a handful of world bugs.",
    fixes: [
      "Fully Catered could list twice and crash when you finished it.",
      "Power Play could stall because the objective photos or the whiteboard flip would not register.",
      "The Cartel Heist could leave the explosive bags missing from the van after a death on the mission.",
      "Autosaves that were not firing as expected.",
      "A heat-haze graphics glitch.",
      "Jason or Lucia turning invisible, or two models merging.",
      "Getting stuck inside Joey's Mod Shop.",
      "Falling through the map while the in-game phone was open.",
      "Wanted levels applying incorrectly.",
      "Wrong links on Store page tiles, LOD pop-in, and text errors in supported languages.",
    ],
    newsHref: "/news/gta-vi-update-1-003-001",
    image: "/images/official/media/screenshots-places-ambrosia-ambrosia-01.webp",
    imageAlt: "A sunny Ambrosia street with motorcycles and a county sheriff office sign. Image: Rockstar Games",
  },
  {
    id: "1-003-000",
    date: "2026-11-30",
    dateLabel: "November 30, 2026",
    ps5: "1.003.000",
    xbox: "1.0.3.0",
    size: "1.178 GB on PS5, 2.34 GB on Xbox Series X|S",
    rockstarTitle: "Title Update 930.087.001",
    summary:
      "The large fix patch. More than 100 notes covering story blockers, weather, crashes, wanted levels, and Xbox frame rate after resume.",
    fixes: [
      "Story and optional missions that would not appear or would not finish, across chapters.",
      "Fully Catered listing twice: Rockstar said a full reboot after install cleared that case. The December 8 patch later targeted the duplicate and the crash.",
      "Character switching blocked after Missing Tourists, and the It's a Date map blip vanishing.",
      "Weather stuck or changing too fast, and the Chapter 2 clock that would not advance.",
      "Crashes, black screens, and missing or out-of-sync audio.",
      "Xbox Series X|S frame rate after resuming the game.",
      "Wanted levels applied with no witness, or rising and falling when they should not.",
      "BuckMe interest payments blocked, stunt-jump rewards not counting, and GPS calling turns too early.",
    ],
    newsHref: "/news/gta-vi-title-update-930",
    image: "/images/official/media/screenshots-places-leonida-keys-leonida-keys-02.webp",
    imageAlt: "A sunny Leonida Keys street with a scooter, a bus, and an iguana. Image: Rockstar Games",
  },
  {
    id: "1-002-002",
    date: "2026-11-23",
    dateLabel: "November 23, 2026",
    ps5: "01.002.002",
    xbox: "1.0.2.2",
    size: "603.8 MB on PS5, 1.6 GB on Xbox Series X|S",
    summary:
      "First post-launch update, four days after release. Seven fixes. No new missions or modes.",
    fixes: [
      "Several crashes.",
      "Weather that would not change for long stretches.",
      "Autosave not writing correctly.",
      "Phone calls that would not trigger, including calls that move the story on or unlock a mission.",
      "A wanted level that would not clear.",
      "The gym deadlift bar that could not be used.",
      "Partners who would not hand over bags to sell to a fence.",
    ],
    newsHref: "/news/gta-vi-update-01-002-002",
    image: "/images/official/media/screenshots-places-vice-city-vice-city-04.webp",
    imageAlt: "Two characters in daylight in Leonida. Image: Rockstar Games",
  },
];

export const patchNoteSources = [
  {
    label: "Rockstar Support, Title Update 930.087.001 notes (last updated December 8, 2026)",
    href: "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s",
  },
  {
    label: "Polygon, update 01.002.002 (November 23, 2026)",
    href: "https://www.polygon.com/gta-6-update-today-ver-01002002-where-is-ps5-xbox-download-size-patch-notes/",
  },
  {
    label: "Pure Xbox, first update on Xbox Series X|S (November 23, 2026)",
    href: "https://www.purexbox.com/news/2026/11/gta-6-update-now-live-on-xbox-series-xs-includes-seven-official-fixes",
  },
  {
    label: "VICE, update 1.003.000 (November 30, 2026)",
    href: "https://www.vice.com/en/article/gta-6-update-1-003-000-patch-notes/",
  },
  {
    label: "MP1st, update 1.003 / 1.0.3.0 (November 30, 2026)",
    href: "https://mp1st.com/title-updates-and-patches/gta-6-update-1-003-released-on-november-30",
  },
  {
    label: "Digital Foundry, update 1.003.001 (December 8, 2026)",
    href: "https://www.digitalfoundry.net/news/2026/12/third-gta-6-patch-fixes-heat-haze-bug-pop-in-autosaves-and-more",
  },
  {
    label: "Digital Trends, third GTA 6 update (December 8, 2026)",
    href: "https://www.digitaltrends.com/gaming/rockstar-rolls-out-third-gta-6-update-to-smooth-out-story-progress-and-various-bugs/",
  },
] as const;
