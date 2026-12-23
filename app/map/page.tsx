import type { Metadata } from "next";
import { Suspense } from "react";
import MapLoader, { MapLoading } from "@/components/map/community/MapLoader";
import { getCorePins } from "@/lib/map/catalog";
import { SITE } from "@/lib/site";

const title = "GTA 6 Map: Confirmed Leonida Locations";
const description =
  "Unofficial interactive Leonida map: confirmed locations, plus stunt, collectible, vehicle, activity and shop layers from community maps. Not affiliated with Rockstar Games.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/map" },
  keywords: [
    "GTA 6 map",
    "GTA 6 interactive map",
    "Leonida map",
    "Vice City map",
    "GTA VI map",
  ],
  openGraph: {
    title,
    description,
    url: "/map",
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "GTA Companion, an unofficial GTA 6 fan guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/logo/og-home.jpg"],
  },
};

export default function MapPage() {
  const curated = getCorePins();

  return (
    <main className="map-atlas-page text-white">
      <section className="relative h-full w-full" aria-label="Interactive Leonida map">
        <h1 className="sr-only">Leonida map</h1>
        <Suspense fallback={<MapLoading />}>
          <MapLoader curated={curated} />
        </Suspense>
      </section>
    </main>
  );
}
