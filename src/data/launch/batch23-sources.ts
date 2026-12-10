/**
 * Sources for content batch 23 (underwater discoveries, basketball hoops,
 * small bank jobs, and December 9-10 news).
 * Fact check: /workspace/launch-prep/factcheck-2026-12-10.md
 * Kept in data. Pages show them only when SHOW_PUBLIC_SOURCES is on, as short
 * "Source: X" labels.
 */
export type Batch23Source = { label: string; href: string };

export const batch23Sources = {
  powerPyxUnderwater: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-underwater-discoveries-locations/",
  },
  gtaBaseUnderwater: {
    label: "GTA Base",
    href: "https://www.gtabase.com/gta-6/map/?feature=underwater",
  },
  gta6HelpUnderwater: {
    label: "GTA6Help",
    href: "https://gta6help.com/map/underwater/",
  },
  powerPyxHoops: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-basketball-hoop-locations/",
  },
  gtaGuideHoops: {
    label: "gta.guide",
    href: "https://gta.guide/gta-6/guides/basketball-hoops",
  },
  kingyHoops: {
    label: "kingy.wiki",
    href: "https://kingy.wiki/games/gta6/basketball-hoops",
  },
  powerPyxBanks: {
    label: "PowerPyx",
    href: "https://www.powerpyx.com/gta-6-all-bank-jobs-locations-bank-vaults/",
  },
  gtaBaseBanks: {
    label: "GTA Base",
    href: "https://www.gtabase.com/gta-6/map/?feature=bank",
  },
} satisfies Record<string, Batch23Source>;

export const underwaterSources: Batch23Source[] = [
  batch23Sources.powerPyxUnderwater,
  batch23Sources.gtaBaseUnderwater,
  batch23Sources.gta6HelpUnderwater,
];

export const hoopSources: Batch23Source[] = [
  batch23Sources.powerPyxHoops,
  batch23Sources.gtaGuideHoops,
  batch23Sources.kingyHoops,
];

export const bankSources: Batch23Source[] = [batch23Sources.powerPyxBanks, batch23Sources.gtaBaseBanks];

export const iraqBanSources: Batch23Source[] = [
  { label: "Al Jazeera with Reuters, Iraq bans GTA VI (Dec 10, 2026)", href: "https://www.aljazeera.com/news/2026/12/10/iraq-bans-grand-theft-auto-vi" },
  { label: "The National, Iraq bans GTA 6 (Dec 9, 2026)", href: "https://www.thenationalnews.com/news/mena/2026/12/09/iraq-bans-gta-6-and-threatens-30-million-dinar-fines-for-sellers/" },
  { label: "Anadolu Agency, Iraq bans GTA VI (Dec 9, 2026)", href: "https://www.aa.com.tr/en/middle-east/iraq-bans-grand-theft-auto-vi-over-violent-content/4153531" },
  { label: "Rudaw, Iraq bans GTA VI (Dec 9, 2026)", href: "https://www.rudaw.net/english/categories/iraq/1080529" },
];

export const onlineReportSources: Batch23Source[] = [
  { label: "Kotaku, GTA 6 online mode report (Dec 9, 2026)", href: "https://kotaku.com/sources-grand-theft-auto-6s-multiplayer-mode-might-not-arrive-until-summer-2027-or-later-2001006683" },
  { label: "IGN, GTA 6 Online reportedly summer 2027 at the earliest (Dec 9)", href: "https://za.ign.com/grand-theft-auto-vi/247178/gta-6-online-reportedly-wont-be-released-until-summer-2027-at-the-earliest" },
  { label: "The Verge, GTA VI's multiplayer mode could be a ways out (Dec 9)", href: "https://www.theverge.com/games/1053277/gta-vis-multiplayer-mode-could-be-a-ways-out" },
];
