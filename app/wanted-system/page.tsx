import type { Metadata } from "next";

import LongGuidePage from "@/components/guides/LongGuidePage";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { launchMetadata } from "@/lib/launch";
import { wantedSystemGuide as guide } from "@/src/data/launch/long-guides/wanted-system";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

export const metadata: Metadata = {
  ...launchMetadata(guide.title, guide.description, guide.image, guide.imageAlt),
  keywords: guide.keywords,
};

export default function WantedSystemPage() {
  return (
    <LongGuidePage guide={guide}>
      <QuickGuideGrid
        heading="More on police and heat"
        guides={quickGuideCards(["car-trackers", "rob-police-car", "armored-truck", "rob-atm", "military-base", "mask", "change-clothes", "how-to-heal", "impounded-car", "rob-store", "stealth-takedown", "haircut", "gang-hideouts", "wasted-busted", "criminal-profile", "crouch", "drive-by"])}
      />
    </LongGuidePage>
  );
}
