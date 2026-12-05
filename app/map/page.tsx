import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import MapLoader, { MapLoading } from "@/components/map/community/MapLoader";
import { getStaticPins } from "@/lib/map/catalog";
import SupportCta from "@/components/support/SupportCta";
import WhereToFindLinks from "@/components/where-to-find/WhereToFindLinks";
import TrailerStrip from "@/components/media/TrailerStrip";
import { trailerFrames } from "@/lib/media/trailerCatalog";
import { SITE } from "@/lib/site";

const title = "GTA 6 Map: Confirmed Leonida Locations";
const description =
  "Unofficial interactive Leonida map with confirmed locations. Unconfirmed spots stay off the map. Not affiliated with Rockstar Games.";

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
  const curated = getStaticPins();

  return (
    <main className="overflow-x-clip bg-[#07060c] text-white">
      <div className="mx-auto w-full max-w-[1700px] px-3 pb-10 pt-28 sm:px-6 sm:pt-32">
        <header className="relative overflow-hidden rounded-[28px] border border-white/10">
          <Image
            src="/images/browse/map.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 1700px) 100vw, 1700px"
            className="object-cover object-[center_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07020f]/92 via-[#07020f]/72 to-[#07020f]/35" />
          <div className="relative z-10 flex min-h-[7.5rem] flex-col justify-end gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-200">Unofficial</p>
              <h1 className="text-3xl font-black tracking-[-0.03em] sm:text-4xl">Leonida map</h1>
              <p className="mt-1 max-w-xl text-sm leading-6 text-zinc-200">
                Confirmed locations. Unconfirmed spots stay off the map until they are checked.
              </p>
            </div>
            <p className="max-w-sm min-w-0 text-xs leading-5 text-zinc-300">
              Map tiles and landmarks by{" "}
              <a className="text-pink-200 underline underline-offset-2" href="https://gtadb.org">
                gtadb.org and all contributors
              </a>{" "}
              (CC BY 4.0).
            </p>
          </div>
        </header>

        <div className="relative mt-3 h-[calc(100dvh-13.5rem)] min-h-[520px] w-full overflow-hidden rounded-[28px] border border-pink-400/20">
          <Suspense fallback={<MapLoading />}>
            <MapLoader curated={curated} />
          </Suspense>
        </div>

        <TrailerStrip frames={trailerFrames("/map")} heading="Leonida" />

        <section className="mt-10">
          <h2 className="text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">How to use this map</h2>
          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            <article className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
              <h3 className="text-[11px] font-black uppercase tracking-[0.16em] text-pink-200">Pins</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-200">
                The map uses the community-made Leonida tiles from gtadb.org, with our own pins on top. We only add a pin once its location is
                confirmed, and each one keeps a note of the source we used. Anything we can&apos;t place yet stays off the map rather than going
                in as a guess.
              </p>
            </article>
            <article className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
              <h3 className="text-[11px] font-black uppercase tracking-[0.16em] text-pink-200">Checklist</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-200">
                Open <strong>Checklist</strong> to search by name, turn layers on or off, or keep just one category. Choosing a result zooms to
                that pin and opens it. Tap a pin for its name and a link to its page. Mark done saves on this device, with no account and no
                limit. The panel counts how many pins in the layers you have on are done. Hide found takes those off the map, and until then
                they stay on the map in grey.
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
