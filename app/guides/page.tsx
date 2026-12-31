import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import { SimpleHero } from "@/components/simple/SimpleCard";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { pickHubs } from "@/lib/simple/hubs";
import GuideBrowser from "@/components/guides/GuideBrowser";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { guideCategory } from "@/lib/guides/categories";
import { assignCards } from "@/lib/media/assignCards.mjs";
import { longGuides } from "@/src/data/launch/long-guides";
import { quickGuides } from "@/src/data/launch/quick-guides";

export const metadata = pageMetadata(
  "GTA 6 guides",
  "Unofficial GTA 6 guides: missions, money, weapons, collectibles, cheats and the map.",
  "/images/footage/guides/guides.webp",
  "An open map and camera on a car hood overlooking the coast",
);

const hubs = pickHubs([
  "missions",
  "money",
  "weapons",
  "vehicles",
  "cheats",
  "collectibles",
  "whereToFind",
  "shootingRanges",
  "trophies",
  "challenges",
  "properties",
  "fences",
  "map",
]);

/** Daylight official stills. One per card on this page, so none of the dark footage repeats. */
const BRIGHT = [
  "/images/official/media/screenshots-places-ambrosia-ambrosia-01.webp",
  "/images/official/media/screenshots-places-ambrosia-ambrosia-03.webp",
  "/images/official/media/screenshots-places-ambrosia-ambrosia-05.webp",
  "/images/official/media/screenshots-places-ambrosia-ambrosia-06.webp",
  "/images/official/media/screenshots-places-grassrivers-grassrivers-01.webp",
  "/images/official/media/screenshots-places-grassrivers-grassrivers-02.webp",
  "/images/official/media/screenshots-places-grassrivers-grassrivers-03.webp",
  "/images/official/media/screenshots-places-grassrivers-grassrivers-04.webp",
  "/images/official/media/screenshots-places-grassrivers-grassrivers-05.webp",
  "/images/official/media/screenshots-places-grassrivers-grassrivers-06.webp",
  "/images/official/media/screenshots-places-grassrivers-grassrivers-07.webp",
  "/images/official/media/screenshots-places-leonida-keys-leonida-keys-01.webp",
  "/images/official/media/screenshots-places-leonida-keys-leonida-keys-02.webp",
  "/images/official/media/screenshots-places-leonida-keys-leonida-keys-03.webp",
  "/images/official/media/screenshots-places-leonida-keys-leonida-keys-04.webp",
  "/images/official/media/screenshots-places-leonida-keys-leonida-keys-05.webp",
  "/images/official/media/screenshots-places-leonida-keys-leonida-keys-06.webp",
  "/images/official/media/screenshots-places-mount-kalaga-national-park-mount-kalaga-national-park-01.webp",
  "/images/official/media/screenshots-places-mount-kalaga-national-park-mount-kalaga-national-park-03.webp",
  "/images/official/media/screenshots-places-mount-kalaga-national-park-mount-kalaga-national-park-04.webp",
  "/images/official/media/screenshots-places-mount-kalaga-national-park-mount-kalaga-national-park-05.webp",
  "/images/official/media/screenshots-places-mount-kalaga-national-park-mount-kalaga-national-park-06.webp",
  "/images/official/media/screenshots-places-port-gellhorn-port-gellhorn-01.webp",
  "/images/official/media/screenshots-places-port-gellhorn-port-gellhorn-02.webp",
  "/images/official/media/screenshots-places-port-gellhorn-port-gellhorn-04.webp",
  "/images/official/media/screenshots-places-port-gellhorn-port-gellhorn-05.webp",
  "/images/official/media/screenshots-places-port-gellhorn-port-gellhorn-06.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-04.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-05.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-06.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-07.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-08.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-09.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-10.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-11.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-13.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-15.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-17.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-19.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-20.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-22.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-23.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-24.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-01.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-02.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-12.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-14.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-16.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-21.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-25.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-26.webp",
  "/images/official/media/screenshots-people-jason-duval-jason-duval-04.webp",
  "/images/official/media/screenshots-people-jason-duval-jason-duval-05.webp",
  "/images/official/media/screenshots-people-jason-duval-jason-duval-06.webp",
  "/images/official/media/screenshots-people-jason-duval-jason-duval-07.webp",
  "/images/official/media/screenshots-people-jason-duval-jason-duval-08.webp",
  "/images/official/media/screenshots-people-lucia-caminos-lucia-caminos-05.webp",
  "/images/official/media/screenshots-people-lucia-caminos-lucia-caminos-07.webp",
  "/images/official/media/screenshots-people-lucia-caminos-lucia-caminos-08.webp",
  "/images/official/media/screenshots-people-lucia-caminos-lucia-caminos-09.webp",
  "/images/official/media/screenshots-people-cal-hampton-cal-hampton-02.webp",
  "/images/official/media/screenshots-places-ambrosia-ambrosia-02.webp",
  "/images/official/media/screenshots-places-port-gellhorn-port-gellhorn-03.webp",
  "/images/official/media/screenshots-places-vice-city-vice-city-18.webp",
  "/images/official/media/screenshots-places-mount-kalaga-national-park-mount-kalaga-national-park-02.webp",
  "/images/official/media/screenshots-people-jason-duval-jason-duval-09.webp",
] as const;

const BRIGHT_ALT = "Daylight in Leonida. Image: Rockstar Games";

export default function GuidesPage() {
  const raw = [
    ...longGuides.map((guide, index) => ({
      id: guide.path,
      href: guide.path,
      title: guide.heading,
      line: `${guide.intro[0].split(". ")[0]}.`,
      category: guideCategory(guide.slug),
      preferred: BRIGHT[index] ?? guide.image,
      imageAlt: BRIGHT_ALT,
      kind: guide.kind,
    })),
    ...hubs.map((hub, index) => ({
      id: hub.href,
      href: hub.href,
      title: hub.title,
      line: hub.line,
      category: "Hubs",
      preferred: BRIGHT[longGuides.length + index] ?? hub.image,
      imageAlt: BRIGHT_ALT,
      kind: hub.kind,
    })),
  ];
  const items = assignCards(raw);
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 guides",
          "/guides",
          longGuides.map((guide) => ({ name: guide.heading, url: guide.path })),
        )}
      />
      <SimpleHero
        title="Guide index"
        image="/images/footage/guides/guides.webp"
        imageAlt="An open map and camera on a car hood overlooking the coast"
      />
      <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-300">
        These are the long guides, written from our own play through Chapter 3. A code or a price is on a page only
        after we have checked it in the game. How that check works is on the{" "}
        <Link href="/editorial" className="text-pink-300 underline underline-offset-4">
          editorial page
        </Link>
        . Last updated December 31, 2026.
      </p>
      <GuideBrowser
        items={items.map((item: { href: string; title: string; line?: string; category?: string; src?: string; alt?: string; imageAlt?: string; kind?: string }) => ({
          href: item.href,
          title: item.title,
          line: item.line || "",
          category: item.category || "More",
          image: item.src || "",
          imageAlt: item.alt || item.imageAlt || "",
          kind: item.kind,
        }))}
      />
      <QuickGuideGrid guides={quickGuides} />
    </PageShell>
  );
}
