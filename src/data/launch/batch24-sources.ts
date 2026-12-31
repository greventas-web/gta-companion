/**
 * Sources for content batch 24 (underwater discoveries, basketball hoops,
 * Kenton treasure sets, classic car parts, bank jobs and meteorites).
 * Kept in data. Pages show them only when SHOW_PUBLIC_SOURCES is on.
 */
export type Batch24Source = { label: string; href: string };

export const underwaterSources: Batch24Source[] = [
  { label: "PowerPyx", href: "https://www.powerpyx.com/gta-6-all-underwater-discoveries-locations/" },
  { label: "The Games Wiki", href: "https://thegameswiki.com/gta6/wiki/underwater-discoveries" },
  { label: "GTA 6 Database", href: "https://tracker.gg/gta6/map/underwater-discoveries" },
];

export const hoopSources: Batch24Source[] = [
  { label: "gta.guide", href: "https://gta.guide/gta-6/guides/basketball-hoops" },
  { label: "GTAPlaybook", href: "https://gtaplaybook.com/gta6/answers/basketball-hoops/" },
  { label: "GTA6Data", href: "https://gta6data.org/faq/gta-6-basketball-hoops/" },
];

export const kentonSources: Batch24Source[] = [
  { label: "KeenGamer", href: "https://www.keengamer.com/articles/guides/gta-6-all-7-kentons-treasure-set-locations-and-rewards/" },
  { label: "GTA 6 Base", href: "https://gta6base.net/collectibles/kentons-treasure-sets/" },
  { label: "GTA Town", href: "https://gtatown.com/collectibles/kenton-treasures" },
];

export const carPartSources: Batch24Source[] = [
  { label: "Vice City Playbook", href: "https://vicecityplaybook.com/guides/wyman-classic-cars/" },
  { label: "Vice Board", href: "https://viceboard.com/guides/gta-6-wyman-classic-car-locations/" },
  { label: "Push Square", href: "https://www.pushsquare.com/guides/gta-6-wymans-classic-car-locations" },
];

export const bankJobSources: Batch24Source[] = [
  { label: "PowerPyx", href: "https://www.powerpyx.com/gta-6-all-bank-jobs-locations-bank-vaults/" },
  { label: "GTA Wiki", href: "https://gta.wiki/w/Bank_Jobs" },
];

export const meteoriteSources: Batch24Source[] = [
  { label: "GTA Wiki", href: "https://gta.wiki/w/Meteorites" },
  { label: "GTABase", href: "https://www.gtabase.com/gta-6/map/?feature=meteorite" },
  { label: "VI Mapper", href: "https://vimapper.com/map/meteorites" },
];
