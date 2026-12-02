/**
 * Sources for content batch 19 (luxury watches, permanent stat upgrades,
 * and the Blinged Up gold cars).
 * Kept in data. Pages show them only when SHOW_PUBLIC_SOURCES is on, as short
 * "Source: X" labels.
 */
export type Batch19Source = { label: string; href: string };

export const batch19Sources = {
  gameSpotWatches: {
    label: "GameSpot",
    href: "https://www.gamespot.com/articles/gta-6-luxury-watches-guide/",
  },
  trackerWatches: {
    label: "tracker.gg",
    href: "https://tracker.gg/gta6/map/luxury-watches",
  },
  powerPyxWatches: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-luxury-watches-locations/",
  },
  viceCityHustleWatches: {
    label: "Vice City Hustle",
    href: "https://www.vicecityhustle.com/guides/gta-6-luxury-watches",
  },
  gameRantStats: {
    label: "Game Rant",
    href: "https://gamerant.com/gta-6-all-permanent-stat-upgrades-health-stamina-focus-boosts-grand-theft-auto-6/",
  },
  gamesGgStats: {
    label: "GAMES.GG",
    href: "https://games.gg/grand-theft-auto-vi/guides/all-permanent-stat-boost-missions-in-gta-6/",
  },
  gtaBaseMushroom: {
    label: "GTABase, Mushroom Trip",
    href: "https://www.gtabase.com/gta-6/strangers/mushroom-trip",
  },
  gtaBaseKyle: {
    label: "GTABase, Collect Chemicals for Kyle",
    href: "https://www.gtabase.com/gta-6/strangers/collect-chemicals-for-kyle",
  },
  gtaBaseRumba: {
    label: "GTABase, Project Rumba",
    href: "https://www.gtabase.com/gta-6/strangers/project-rumba-brainwashing",
  },
  polygonBrainwash: {
    label: "Polygon",
    href: "https://www.polygon.com/gta-6-brainwashing-president-easter-egg-walkthrough/",
  },
  radioTimesStrawberry: {
    label: "Radio Times",
    href: "https://www.radiotimes.com/technology/gaming/gta-6-hazardous-materials-should-you-eat-mutated-strawberry/",
  },
  gameRantMillStation: {
    label: "Game Rant, Mill Station",
    href: "https://gamerant.com/gta-6-mill-station-radar-base-key-valuable-locations/",
  },
  gamesRadarFlush: {
    label: "GamesRadar+",
    href: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-final-flush-increase-maximum-stamina/",
  },
  insiderGold: {
    label: "Insider Gaming",
    href: "https://insider-gaming.com/gold-vehicles-gta-6-locations/",
  },
  gamesGgGold: {
    label: "GAMES.GG",
    href: "https://games.gg/grand-theft-auto-vi/guides/all-gold-vehicles-locations-in-gta-6/",
  },
  gamesGgCart: {
    label: "GAMES.GG, Glamour Candy",
    href: "https://games.gg/grand-theft-auto-vi/guides/where-to-find-gold-glamour-candy-golf-cart-in-gta-6/",
  },
  insiderCart: {
    label: "Insider Gaming, Glamour Candy",
    href: "https://insider-gaming.com/how-to-find-the-gold-glamour-candy-golf-cart-in-gta-6/",
  },
  sportskeedaGold: {
    label: "Sportskeeda",
    href: "https://www.sportskeeda.com/gta/how-get-golden-lamborghini-urus-huracan-gta-6",
  },
  heistcodexGold: {
    label: "HEISTCODEX",
    href: "https://heistcodex.com/en/guides/gta-6-standout-vehicles-locations",
  },
} as const satisfies Record<string, Batch19Source>;

const s = batch19Sources;

export const luxuryWatchSources = [s.gameSpotWatches, s.trackerWatches, s.powerPyxWatches, s.viceCityHustleWatches];
export const statUpgradeSources = [
  s.gameRantStats,
  s.gamesGgStats,
  s.gtaBaseMushroom,
  s.gtaBaseKyle,
  s.gtaBaseRumba,
  s.polygonBrainwash,
  s.radioTimesStrawberry,
  s.gameRantMillStation,
  s.gamesRadarFlush,
];
export const goldCarSources = [s.insiderGold, s.gamesGgGold, s.gamesGgCart, s.insiderCart, s.sportskeedaGold, s.heistcodexGold];
