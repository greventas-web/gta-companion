import { beginnersGuide } from "./beginners-guide";
import { bestEarlyGunsGuide } from "./best-early-guns";
import { fastestCarsGuide } from "./fastest-cars";
import { leonidaVsFloridaGuide } from "./leonida-vs-florida";
import { makeMoneyFastGuide } from "./make-money-fast";
import type { LongGuide } from "./types";
import { wantedSystemGuide } from "./wanted-system";

export type { LongGuide, LongGuideImage, LongGuideSection } from "./types";

/** The long written guides, in the order they are listed on /guides. */
export const longGuides: LongGuide[] = [
  beginnersGuide,
  wantedSystemGuide,
  makeMoneyFastGuide,
  fastestCarsGuide,
  bestEarlyGunsGuide,
  leonidaVsFloridaGuide,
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
