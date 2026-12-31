import type { Metadata } from "next";

import HomePageV2 from "@/components/home/v2/HomePageV2";
import { pageMetadata } from "@/lib/launch";
import { UNOFFICIAL_DISCLAIMER } from "@/lib/site";

// Re-render every 5 minutes so the launch-state copy flips on its own.
export const revalidate = 300;

const title = "GTA 6 map, missions, trophies, and vehicles";
const description =
  "Unofficial GTA 6 map of Leonida, plus a spoiler-safe missions list, trophies, vehicles, Ammu-Nation locations, and collectibles. " +
  UNOFFICIAL_DISCLAIMER;

export const metadata: Metadata = {
  ...pageMetadata(title, description, "/logo/og-home.jpg", "GTA Companion, an unofficial GTA 6 fan guide"),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "GTA 6 map",
    "GTA 6 interactive map",
    "GTA 6 missions list",
    "GTA 6 trophies",
    "GTA 6 vehicles",
    "GTA 6 Ammu-Nation",
    "GTA 6 collectibles",
    "GTA 6 cheats",
    "Grand Theft Auto VI",
  ],
};

export default function Page() {
  return <HomePageV2 />;
}
