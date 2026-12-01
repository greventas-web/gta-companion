/**
 * Sources for content batch 18 (magazine tattoos, Jason and Lucia magazine
 * styles, Bret's Target Decks, BURG underwater labs, Wyman's Kit Car and
 * Deviant, and the November 30, 2026 title update).
 * Kept in data. Pages show them only when SHOW_PUBLIC_SOURCES is on, as short
 * "Source: X" labels.
 */
export type Batch18Source = { label: string; href: string };

export const batch18Sources = {
  gameSpotTattoos: {
    label: "GameSpot",
    href: "https://www.gamespot.com/articles/gta-6-magazine-tattoos-guide/",
  },
  powerPyxTattoos: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-magazine-tattoos-locations/",
  },
  powerPyxStylesOverview: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-styles-locations/",
  },
  gameSpotStyles: {
    label: "GameSpot",
    href: "https://www.gamespot.com/articles/gta-6-magazine-styles-jason-lucia/",
  },
  powerPyxJasonStyles: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-jasons-magazine-styles-locations/",
  },
  powerPyxLuciaStyles: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-lucias-magazine-styles-locations/",
  },
  gameRantJasonStyles: {
    label: "Game Rant",
    href: "https://gamerant.com/gta-6-all-jason-magazine-styles-locations-where-find/",
  },
  powerPyxWatches: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-luxury-watches-locations/",
  },
  powerPyxDecks: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-brets-target-decks-locations-brets-hunts/",
  },
  gameRantDecks: {
    label: "Game Rant",
    href: "https://gamerant.com/gta-6-bret-target-decks-animals-locations/",
  },
  gameRantLabs: {
    label: "Game Rant",
    href: "https://gamerant.com/gta-6-underwater-meteorite-research-facility-locations-code/",
  },
  powerPyxDiscoveries: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-underwater-discoveries-locations/",
  },
  indiatimesLabs: {
    label: "Indiatimes",
    href: "https://www.indiatimes.com/game-guides/gta-6-underwater-meteorite-locations-all-five-burg-research-facilities-and-safe-code-80085/articleshow/136216282.html",
  },
  powerPyxWyman: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-find-cars-for-wyman-walkthrough-all-wyman-car-locations/",
  },
  gamesRadarWyman: {
    label: "GamesRadar+",
    href: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-reynolds-locations-wyman/",
  },
  gameRantKitCar: {
    label: "Game Rant",
    href: "https://gamerant.com/gta-6-reynolds-kit-car-locations-where-find/",
  },
  vgcWyman: {
    label: "VGC",
    href: "https://www.videogameschronicle.com/guide/gta-6-find-cars-wyman-mission-walkthrough/",
  },
  pushSquareDeviant: {
    label: "Push Square",
    href: "https://www.pushsquare.com/guides/gta-6-wymans-classic-car-locations",
  },
  rockstarTitleUpdate: {
    label: "Rockstar Support",
    href: "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s",
  },
  rockstarSupportX: {
    label: "Rockstar Support",
    href: "https://x.com/RockstarSupport/status/2127437872064037302",
  },
  gameRantNov30: {
    label: "Game Rant",
    href: "https://gamerant.com/new-gta-6-update-patch-notes-november-30-2026/",
  },
  viceNov30: {
    label: "VICE",
    href: "https://www.vice.com/en/article/gta-6-update-1-003-000-patch-notes/",
  },
} as const satisfies Record<string, Batch18Source>;

const s = batch18Sources;

export const magazineTattooSources = [s.gameSpotTattoos, s.powerPyxTattoos, s.powerPyxStylesOverview];
export const magazineStyleSources = [
  s.gameSpotStyles,
  s.powerPyxJasonStyles,
  s.powerPyxLuciaStyles,
  s.gameRantJasonStyles,
  s.powerPyxWatches,
  s.powerPyxStylesOverview,
];
export const targetDeckSources = [s.powerPyxDecks, s.gameRantDecks];
export const burgLabSources = [s.gameRantLabs, s.powerPyxDiscoveries, s.indiatimesLabs, s.rockstarTitleUpdate];
export const wymanKitCarSources = [s.powerPyxWyman, s.gamesRadarWyman, s.gameRantKitCar, s.vgcWyman, s.pushSquareDeviant];
export const titleUpdateSources = [s.rockstarTitleUpdate, s.rockstarSupportX, s.gameRantNov30, s.viceNov30];
export const burgSafeSources = [s.gameRantLabs, s.indiatimesLabs];
export const stuntJumpFixSource = s.rockstarTitleUpdate;
