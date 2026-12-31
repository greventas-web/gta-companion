import type { Metadata } from "next";

import LongGuidePage from "@/components/guides/LongGuidePage";
import { launchMetadata } from "@/lib/launch";
import { fastestCarsGuide as guide } from "@/src/data/launch/long-guides/fastest-cars";

export const metadata: Metadata = {
  ...launchMetadata(guide.title, guide.description, guide.image, guide.imageAlt),
  keywords: guide.keywords,
};

export default function FastestCarsPage() {
  return <LongGuidePage guide={guide} />;
}
