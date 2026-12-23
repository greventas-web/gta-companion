import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import MapLoader, { MapLoading } from "@/components/map/community/MapLoader";
import { getCorePins } from "@/lib/map/catalog";
import SupportCta from "@/components/support/SupportCta";
import WhereToFindLinks from "@/components/where-to-find/WhereToFindLinks";
import TrailerStrip from "@/components/media/TrailerStrip";
import { trailerFrames } from "@/lib/media/trailerCatalog";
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
    <main className="overflow-x-clip bg-[#07060c] text-white">
      <section className="relative h-[100dvh] min-h-[560px] pt-[6.75rem] sm:pt-28" aria-label="Interactive Leonida map">
        <h1 className="sr-only">Leonida map</h1>
        <div className="relative h-full w-full overflow-hidden">
          <Suspense fallback={<MapLoading />}>
            <MapLoader curated={curated} />
          </Suspense>
        </div>
      </section>
      <div className="mx-auto w-full max-w-[1700px] px-3 pb-10 pt-10 sm:px-6">

        <TrailerStrip frames={trailerFrames("/map")} heading="Leonida" />

        <section className="mt-10">
          <h2 className="text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">How to use this map</h2>
          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            <article className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
              <h3 className="text-[11px] font-black uppercase tracking-[0.16em] text-pink-200">Pins</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-200">
                The map uses the community-made Leonida tiles from gtadb.org, with our own pins on top. Pins from our own gameplay are confirmed
                in game. The stunt, collectible, vehicle, activity and shop layers use positions published by community maps, converted to this
                map, and can be a few metres off. Each pin names its source, and anything we can&apos;t place yet stays off the map rather than
                going in as a guess. The map opens on Key Points only. Collectibles, cars, safes, shops and the other dense layers start off, so turn on the ones you want.
              </p>
            </article>
            <article className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
              <h3 className="text-[11px] font-black uppercase tracking-[0.16em] text-pink-200">Checklist</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-200">
                Search jumps to a pin. Open <strong>Layers</strong> to add collectibles, hidden cars, safes, shops and the other categories, or
                keep just one. Key Points only, Show all and Clear cover the whole list. Choosing a result zooms to that pin and opens its
                card. Nearby pins group into numbered badges when you are zoomed out. Mark found saves on this device, with no account and no
                limit. Hide found takes those off the map, and until then they stay on the map in grey. The{" "}
                <Link href="/checklist" className="text-pink-200 underline underline-offset-2">100% checklist</Link> is a separate list of the completion tasks.
              </p>
            </article>
            <article className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
              <h3 className="text-[11px] font-black uppercase tracking-[0.16em] text-pink-200">Sharing</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-200">
                Every place page here links back with its own map link, which opens the map zoomed to that pin. You can share that link too. If
                you spot something we&apos;re missing, use <strong>Suggest a location</strong>, drop a pin and add a title. Suggestions are
                checked by hand before they show up for everyone.
              </p>
            </article>
          </div>
          <p className="mt-4 max-w-3xl text-xs leading-5 text-zinc-400">
            Map data credits: tiles and landmarks by gtadb.org and all contributors (CC BY 4.0). Layer positions from GTA6Help (CC BY 4.0),
            GTAVIMap by jeanropke and Open GTA 6 Map (CC BY 4.0), converted to this map&apos;s metres. Pin titles and notes are our own. This
            map is unofficial and not affiliated with Rockstar Games or Take-Two Interactive. Grand Theft Auto VI is by Rockstar Games.
          </p>
          <h2 className="mt-10 text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">Leonida at a glance</h2>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-8 text-zinc-200">
          <p>
            Rockstar names six regions: Vice City, the Leonida Keys, the Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park.
            The in-game map also prints five county names (Lummox, Kelly, Leonard, Vice-Dale and Mariana) but no county lines. The fog over
            the map lifts as you visit each area. Flying is the quickest way to clear it, for example in the crop duster at the Key Lento
            airstrip.
          </p>
          <p>
            For what is where in each region and how it lines up with real Florida, read our{" "}
            <Link href="/guides/map-regions" className="text-pink-200 underline underline-offset-4">map regions guide</Link> and{" "}
            <Link href="/guides/leonida-vs-florida" className="text-pink-200 underline underline-offset-4">Leonida vs Florida</Link>.
          </p>
          </div>
        </section>

        <SupportCta placement="map" className="max-w-none" />

        <WhereToFindLinks className="mt-6" title="Where to find" />
      </div>
    </main>
  );
}
