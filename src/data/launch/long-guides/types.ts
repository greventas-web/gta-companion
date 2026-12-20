import type { QuickGuideLink } from "../quick-guides";

/** One picture inside a long guide. Our own gameplay stills only. */
export type LongGuideImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

/** One card in an optional version timeline, newest first. */
export type LongGuideTimelineItem = {
  version: string;
  date: string;
  size?: string;
  summary: string;
  image?: LongGuideImage;
};

export type LongGuideSection = {
  /** Anchor id for the "On this page" list. */
  id: string;
  heading: string;
  paragraphs: string[];
  /** Numbered steps, shown after the paragraphs. */
  steps?: string[];
  /** Plain bullet list, shown after the paragraphs. */
  bullets?: string[];
  table?: { caption?: string; head: string[]; rows: string[][] };
  image?: LongGuideImage;
  /** Shown in a small box: things we could not confirm. */
  unconfirmed?: string;
};

/**
 * A long, written guide (800 to 1,500 words). Built from our own play
 * footage plus facts checked against two or more published guides.
 * Sources stay in the data and only show when SHOW_PUBLIC_SOURCES is on.
 */
export type LongGuide = {
  slug: string;
  /** Public path, e.g. "/guides/beginners-guide" or "/wanted-system". */
  path: string;
  /** SEO title, without the site name. */
  title: string;
  heading: string;
  /** Meta description. Ends with "Unofficial". */
  description: string;
  keywords: string[];
  /** ISO date shown as "Last updated". */
  updated: string;
  image: string;
  imageAlt: string;
  kind: string;
  /** Opening paragraphs, before the sections. */
  intro: string[];
  facts?: { label: string; value: string }[];
  /** Optional version cards, shown after the facts. */
  timeline?: LongGuideTimelineItem[];
  sections: LongGuideSection[];
  faqs: { question: string; answer: string }[];
  related: QuickGuideLink[];
  /** Old quick-guide slugs folded into this guide (each has a permanent redirect). */
  replaces: string[];
  sources: readonly { label: string; href?: string }[];
};
