import { beginnersGuide } from "./beginners-guide";
import { fishingGuide } from "./fishing";
import { huntingWithBretGuide } from "./hunting-with-bret";
import { streetRacesGuide } from "./street-races";
import { characterSkillsGuide } from "./character-skills";
import { divingGuide } from "./diving-and-shipwrecks";
import { studyingAnimalsGuide } from "./studying-animals";
import { poolGolfMeditationGuide } from "./pool-golf-and-meditation";
import { healthAndWastedGuide } from "./health-and-wasted";
import { collectibleCardsGuide } from "./collectible-cards";
import { shootingRangeMedalsGuide } from "./shooting-range-medals";
import { stuntSpotsGuide } from "./stunt-spots";
import { scanningLeonidaGuide } from "./scanning-leonida";
import { clearingHideoutsGuide } from "./clearing-hideouts";
import { chapterUnlocksGuide } from "./chapter-unlocks";
import { topFunDronesGuide } from "./top-fun-drones";
import { stickupsGuide } from "./stickups-and-smash-grabs";
import { sellingToFencesGuide } from "./selling-to-fences";
import { strangersAndFreaksGuide } from "./strangers-and-freaks";
import { trophyRoadmapGuide } from "./trophy-roadmap";
import { sinceLaunchGuide } from "./since-launch";
import { patchNotesGuide } from "./patch-notes";
import { clothingHairTattoosGuide } from "./clothing-hair-tattoos";
import { jasonAndLuciaGuide } from "./jason-and-lucia";
import { permanentStatUpgradesGuide } from "./permanent-stat-upgrades";
import { modShopsGuide } from "./mod-shops-and-customization";
import { phoneAndAppsGuide } from "./phone-and-apps";
import { sideActivitiesGuide } from "./side-activities";
import { storyWalkthroughGuide } from "./story-walkthrough";
import { bestCarsGuide } from "./best-cars";
import { bestCarsToStealGuide } from "./best-cars-to-steal";
import { bestEarlyGunsGuide } from "./best-early-guns";
import { editionsPriceAndPcGuide } from "./editions-price-and-pc";
import { fastestCarsGuide } from "./fastest-cars";
import { heistsAndRobberiesGuide } from "./heists-and-robberies";
import { leonidaVsFloridaGuide } from "./leonida-vs-florida";
import { makeMoneyFastGuide } from "./make-money-fast";
import { mapRegionsGuide } from "./map-regions";
import { propertiesAndGaragesGuide } from "./properties-and-garages";
import { safeCodesGuide } from "./safe-codes";
import { controlsAndSettingsGuide } from "./controls-and-settings";
import { combatAndWeaponsGuide } from "./combat-and-weapons";
import { hiddenCarsGuide } from "./hidden-cars";
import { northViceCityCarsGuide } from "./north-vice-city-cars";
import { keyLentoCarsGuide } from "./key-lento-cars";
import { portGellhornCarsGuide } from "./port-gellhorn-cars";
import { planesBoatsAndBikesGuide } from "./planes-boats-and-bikes";
import { easterEggsGuide } from "./easter-eggs";
import { hundredPercentGuide } from "./100-percent-completion";
import type { LongGuide } from "./types";
import { wantedSystemGuide } from "./wanted-system";
import { dec17Guides } from "./dec17-batch";
import { christmasHouseSnowGuide } from "./gta-6-christmas-house-snow";
import { andrewNodesThraxGuide } from "./fastest-car-andrew-nodes-thrax";
import { bestLoadoutEarlyGameGuide } from "./best-gta-6-loadout-early-game";
import { scoopContainersGuide } from "./scoop-containers";
import { uniqueWeaponsGuide } from "./unique-weapons";

export type { LongGuide, LongGuideImage, LongGuideSection } from "./types";

/** The long written guides, in the order they are listed on /guides. */
export const longGuides: LongGuide[] = [
  christmasHouseSnowGuide,
  andrewNodesThraxGuide,
  bestLoadoutEarlyGameGuide,
  ...dec17Guides,
  sinceLaunchGuide,
  patchNotesGuide,
  beginnersGuide,
  fishingGuide,
  huntingWithBretGuide,
  streetRacesGuide,
  characterSkillsGuide,
  divingGuide,
  studyingAnimalsGuide,
  poolGolfMeditationGuide,
  healthAndWastedGuide,
  collectibleCardsGuide,
  shootingRangeMedalsGuide,
  stuntSpotsGuide,
  scanningLeonidaGuide,
  clearingHideoutsGuide,
  chapterUnlocksGuide,
  topFunDronesGuide,
  stickupsGuide,
  sellingToFencesGuide,
  strangersAndFreaksGuide,
  trophyRoadmapGuide,
  wantedSystemGuide,
  makeMoneyFastGuide,
  bestCarsGuide,
  fastestCarsGuide,
  bestEarlyGunsGuide,
  leonidaVsFloridaGuide,
  safeCodesGuide,
  heistsAndRobberiesGuide,
  bestCarsToStealGuide,
  propertiesAndGaragesGuide,
  mapRegionsGuide,
  editionsPriceAndPcGuide,
  storyWalkthroughGuide,
  jasonAndLuciaGuide,
  permanentStatUpgradesGuide,
  modShopsGuide,
  sideActivitiesGuide,
  phoneAndAppsGuide,
  clothingHairTattoosGuide,
  controlsAndSettingsGuide,
  combatAndWeaponsGuide,
  uniqueWeaponsGuide,
  hiddenCarsGuide,
  scoopContainersGuide,
  northViceCityCarsGuide,
  keyLentoCarsGuide,
  portGellhornCarsGuide,
  planesBoatsAndBikesGuide,
  easterEggsGuide,
  hundredPercentGuide,
];

/** Long guides that live under /guides/[slug]. */
export const longGuidesUnderGuides = longGuides.filter((guide) => guide.path === `/guides/${guide.slug}`);

export function findLongGuide(slug: string): LongGuide | undefined {
  return longGuidesUnderGuides.find((guide) => guide.slug === slug);
}

/** Old quick-guide slug -> the long guide path that replaces it. */
export const longGuideRedirects: { from: string; to: string }[] = longGuides.flatMap((guide) =>
  guide.replaces.map((slug) => ({ from: `/guides/${slug}`, to: guide.path }))
);

/** Every slug that has been folded into a long guide. */
export const replacedQuickGuideSlugs = new Set(longGuides.flatMap((guide) => guide.replaces));
