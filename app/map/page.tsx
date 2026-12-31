import type { Metadata } from "next";
import { Suspense } from "react";
import MapLoader, { MapLoading } from "@/components/map/community/MapLoader";
import { pageMetadata } from "@/lib/launch";
import { getCorePins } from "@/lib/map/catalog";

const title = "GTA 6 Map: Confirmed Leonida Locations";
const description =
  "Unofficial interactive Leonida map: confirmed locations, plus stunt, collectible, vehicle, activity and shop layers from community maps. Not affiliated with Rockstar Games.";

export const metadata: Metadata = {
  ...pageMetadata(
    title,
    description,
    "/images/official/locations/vice-city-2560.webp",
    "The Vice City sign. Image: Rockstar Games",
  ),
  alternates: { canonical: "/map" },
  keywords: [
    "GTA 6 map",
    "GTA 6 interactive map",
    "Leonida map",
    "Vice City map",
    "GTA VI map",
  ],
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
