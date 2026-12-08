/**
 * Sources for content batch 21 (knife flights, base jumps, under the bridges,
 * gang operations, Snapmatic animals, two vehicle finds and December news).
 * Fact check: /workspace/launch-prep/factcheck-2026-12-08.md
 * Kept in data. Pages show them only when SHOW_PUBLIC_SOURCES is on, as short
 * "Source: X" labels.
 */
export type Batch21Source = { label: string; href: string };

export const batch21Sources = {
  powerPyxKnife: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-knife-flight-locations/",
  },
  gamesWikiKnife: {
    label: "The Games Wiki",
    href: "https://thegameswiki.com/gta6/wiki/knife-flights",
  },
  gamesGgKnife: {
    label: "GAMES.GG",
    href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-all-knife-flight-locations/",
  },
  gtaBaseMallard: {
    label: "GTA Base",
    href: "https://www.gtabase.com/gta-6/vehicles/black-dragon-mallard",
  },
  powerPyxBase: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-base-jump-locations/",
  },
  gameSpotBase: {
    label: "GameSpot",
    href: "https://www.gamespot.com/articles/all-gta-6-base-jump-locations/",
  },
  powerPyxBridges: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-under-the-bridges-locations/",
  },
  gamesWikiBridges: {
    label: "The Games Wiki",
    href: "https://thegameswiki.com/gta6/wiki/under-the-bridge",
  },
  mapPulseBridges: {
    label: "MapPulse",
    href: "https://mappulse.gg/gta-6/under-the-bridges",
  },
  powerPyxOps: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-illegal-gang-operations-locations/",
  },
  gameRantOps: {
    label: "Game Rant",
    href: "https://gamerant.com/gta-6-all-illegal-gang-operations-locations-key-valuables/",
  },
  gamesGgWatson: {
    label: "GAMES.GG",
    href: "https://games.gg/grand-theft-auto-vi/guides/how-to-complete-the-watson-bay-safehouse-illegal-operation/",
  },
  insiderGamingWatson: {
    label: "Insider Gaming",
    href: "https://insider-gaming.com/gta-6-watson-bay-safehouse-all-key-valuables/",
  },
  ownKamacho: {
    label: "Our own GTA 6 gameplay (Short)",
    href: "https://youtube.com/shorts/USYJ_hAntyI",
  },
  powerPyxSnapmatic: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-unique-snapmatic-animal-locations-legendary-animals/",
  },
  pushSquareSnapmatic: {
    label: "Push Square",
    href: "https://www.pushsquare.com/guides/gta-6-snapmatic-animals-locations",
  },
  pushSquareDecks: {
    label: "Push Square",
    href: "https://www.pushsquare.com/guides/gta-6-brets-hunting-target-deck-locations",
  },
} satisfies Record<string, Batch21Source>;

export const knifeSources: Batch21Source[] = [
  batch21Sources.powerPyxKnife,
  batch21Sources.gamesWikiKnife,
  batch21Sources.gamesGgKnife,
];

export const mallardSources: Batch21Source[] = [batch21Sources.gamesWikiKnife, batch21Sources.gtaBaseMallard];

export const baseJumpSources: Batch21Source[] = [batch21Sources.powerPyxBase, batch21Sources.gameSpotBase];

export const bridgeSources: Batch21Source[] = [
  batch21Sources.powerPyxBridges,
  batch21Sources.gamesWikiBridges,
  batch21Sources.mapPulseBridges,
];

export const opsSources: Batch21Source[] = [
  batch21Sources.powerPyxOps,
  batch21Sources.gameRantOps,
  batch21Sources.gamesGgWatson,
  batch21Sources.insiderGamingWatson,
  batch21Sources.ownKamacho,
];

export const snapmaticSources: Batch21Source[] = [
  batch21Sources.powerPyxSnapmatic,
  batch21Sources.pushSquareSnapmatic,
  batch21Sources.pushSquareDecks,
];
