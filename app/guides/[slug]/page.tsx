import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import BestCarClassGrid from "@/components/guides/BestCarClassGrid";
import LongGuidePage from "@/components/guides/LongGuidePage";
import MoneyMethodCards from "@/components/guides/MoneyMethodCards";
import QuickGuidePage from "@/components/guides/QuickGuidePage";
import SafeCodeBoard from "@/components/guides/SafeCodeBoard";
import { guides } from "@/data/guides";
import { launchMetadata } from "@/lib/launch";
import { guideTargets } from "@/lib/simple/guideTargets";
import { findLongGuide, longGuidesUnderGuides } from "@/src/data/launch/long-guides";
import { findQuickGuide, quickGuides } from "@/src/data/launch/quick-guides";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [
    ...guides.map((guide) => ({ slug: guide.slug })),
    ...quickGuides.map((guide) => ({ slug: guide.slug })),
    ...longGuidesUnderGuides.map((guide) => ({ slug: guide.slug })),
  ];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = findLongGuide(slug) ?? findQuickGuide(slug);
  if (!guide) return { robots: { index: false } };
  return {
    ...launchMetadata(guide.title, guide.description),
    keywords: guide.keywords,
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const long = findLongGuide(slug);
  if (long?.slug === "safe-codes") {
    return (
      <LongGuidePage guide={long}>
        <SafeCodeBoard />
      </LongGuidePage>
    );
  }
  if (long?.slug === "best-cars") {
    return (
      <LongGuidePage guide={long}>
        <BestCarClassGrid />
      </LongGuidePage>
    );
  }
  if (long?.slug === "make-money-fast") {
    return (
      <LongGuidePage guide={long}>
        <MoneyMethodCards />
      </LongGuidePage>
    );
  }
  if (long) return <LongGuidePage guide={long} />;
  const guide = findQuickGuide(slug);
  if (guide) return <QuickGuidePage guide={guide} />;
  const target = guideTargets[slug];
  if (!target) notFound();
  permanentRedirect(target);
}
