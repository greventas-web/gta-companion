/**
 * Sources for content batch 20 (1010 Murals, Kitty Litter labs, Peewees
 * billboards, and early-December news).
 * Fact check: /workspace/launch-prep/factcheck-2026-12-06.md
 * Kept in data. Pages show them only when SHOW_PUBLIC_SOURCES is on, as short
 * "Source: X" labels.
 */
export type Batch20Source = { label: string; href: string };

export const batch20Sources = {
  powerPyxMurals: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-1010-mural-locations/",
  },
  gameSpotMurals: {
    label: "GameSpot",
    href: "https://www.gamespot.com/articles/gta-6-1010-murals-grotti-cheetah/",
  },
  gamesRadarMurals: {
    label: "GamesRadar+",
    href: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-1010-murals/",
  },
  powerPyxKittyLitter: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-kitty-litter-lab-locations/",
  },
  pushSquareKittyLitter: {
    label: "Push Square",
    href: "https://www.pushsquare.com/guides/gta-6-kitty-litter-lab-locations",
  },
  powerPyxPeewees: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-peewees-billboard-locations/",
  },
  pushSquarePeewees: {
    label: "Push Square",
    href: "https://www.pushsquare.com/guides/gta-6-peewees-billboard-locations-and-grand-prize-puzzle-solution",
  },
} satisfies Record<string, Batch20Source>;

export const muralSources: Batch20Source[] = [
  batch20Sources.powerPyxMurals,
  batch20Sources.gameSpotMurals,
  batch20Sources.gamesRadarMurals,
];

export const kittyLitterSources: Batch20Source[] = [
  batch20Sources.powerPyxKittyLitter,
  batch20Sources.pushSquareKittyLitter,
];

export const peeweesSources: Batch20Source[] = [
  batch20Sources.powerPyxPeewees,
  batch20Sources.pushSquarePeewees,
];
