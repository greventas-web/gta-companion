/**
 * Quick answer guides. Every quick guide has now been folded into a long
 * guide (batches 1 to 4, Nov 28 2026), so the list is empty. The old
 * /guides/[slug] URLs redirect to the long guides in next.config.ts, and
 * hub pages still pass the old slugs to quickGuideCards(), which resolves
 * each one to the long guide that replaced it.
 */

import { longGuides } from "./long-guides";
import type { LongGuide } from "./long-guides/types";

export type QuickGuideLink = {
  href: string;
  title: string;
  line?: string;
  image?: string;
  imageAlt?: string;
  kind?: string;
};

export type QuickGuide = {
  slug: string;
  /** Card link when it is not /guides/[slug] (long guides that replaced a quick guide). */
  href?: string;
  /** SEO title, without the site name. */
  title: string;
  /** Short page heading. */
  heading: string;
  /** Meta description. Starts or ends with "Unofficial". */
  description: string;
  keywords: string[];
  /** Existing confirmed site image or official Rockstar image. Blank card when missing. */
  image?: string;
  imageAlt?: string;
  /** YouTube video id for a short filmed for this guide. */
  youtubeId?: string;
  /** Icon kind for cards. */
  kind: string;
  /** 2 to 4 short plain sentences that answer the question. */
  answer: string[];
  /** Timing or missable-content warning, shown as a callout under the title. */
  notice?: string;
  price?: string;
  facts?: { label: string; value: string }[];
  /** Questions for FAQ schema. Answers repeat the page text. */
  faqs: { question: string; answer: string }[];
  related: QuickGuideLink[];
  /** Short source labels. Shown only when SHOW_PUBLIC_SOURCES is on. */
  sources?: readonly { label: string; href?: string }[];
};

export const quickGuides: QuickGuide[] = [];

/** Story missions that have a quick guide (Chapters 1 to 3 only). */
export const missionGuides: Record<string, string> = {
  "lab-fees": "lab-fees-codes",
  pipework: "pipework",
  "hey-arnold": "hey-arnold",
  "feng-shui": "feng-shui",
  "island-dreams": "island-dreams",
  "coming-home": "fix-railing",
  "buck-me": "bank-account-atm",
  "down-to-earth": "focus",
  moses: "slim-jim",
  "steal-the-zorrusso-for-randy": "key-cloner",
  "unwanted-attention": "unwanted-attention",
  "just-a-scratch": "just-a-scratch",
  "credit-check": "bank-jobs",
};

export function findQuickGuide(slug: string) {
  return quickGuides.find((guide) => guide.slug === slug);
}

/** A long guide shown as a quick-guide card (for slugs folded into it). */
function longGuideCard(guide: LongGuide): QuickGuide {
  return {
    slug: guide.slug,
    href: guide.path,
    title: guide.title,
    heading: guide.heading,
    description: guide.description,
    keywords: guide.keywords,
    image: guide.image,
    imageAlt: guide.imageAlt,
    kind: guide.kind,
    answer: [],
    faqs: [],
    related: [],
  };
}

/**
 * Card links for hub pages. A slug that was folded into a long guide shows
 * the long guide's card instead, once per list.
 */
export function quickGuideCards(slugs: readonly string[]) {
  const seen = new Set<string>();
  const cards: QuickGuide[] = [];
  for (const slug of slugs) {
    const quick = findQuickGuide(slug);
    const long = quick ? undefined : longGuides.find((guide) => guide.replaces.includes(slug) || guide.slug === slug);
    const card = quick ?? (long ? longGuideCard(long) : undefined);
    if (!card) continue;
    const href = card.href ?? `/guides/${card.slug}`;
    if (seen.has(href)) continue;
    seen.add(href);
    cards.push(card);
  }
  return cards;
}
