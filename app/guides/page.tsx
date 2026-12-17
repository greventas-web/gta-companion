import Link from "next/link";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import { pageMetadata } from "@/lib/launch";
import { pickHubs } from "@/lib/simple/hubs";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { longGuides } from "@/src/data/launch/long-guides";
import { quickGuides } from "@/src/data/launch/quick-guides";

export const metadata = pageMetadata(
  "GTA 6 guides",
  "Unofficial GTA 6 guides: missions, money, weapons, collectibles, cheats and the map."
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
] as const;

const BRIGHT_ALT = "Daylight in Leonida. Image: Rockstar Games";

export default function GuidesPage() {
  return (
    <PageShell>
      <SimpleHero
        title="Guides"
        image="/images/official/frames/parachuting.webp"
        imageAlt="A parachute over Leonida in daylight. Image: Rockstar Games"
        credit="Image: Rockstar Games"
      />
      <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-300">
        These are the long guides, written from our own play through Chapter 3. A code or a price is on a page only
        after we have checked it in the game. How that check works is on the{" "}
        <Link href="/editorial" className="text-pink-300 underline underline-offset-4">
          editorial page
        </Link>
        . Last updated December 17, 2026.
      </p>
      <CardGrid heading="Full guides" count={longGuides.length}>
        {longGuides.map((guide, index) => (
          <SimpleCard
            key={guide.path}
            href={guide.path}
            title={guide.heading}
            image={BRIGHT[index]}
            imageAlt={BRIGHT_ALT}
            line={guide.intro[0].split(". ")[0] + "."}
            kind={guide.kind}
          />
        ))}
      </CardGrid>
      <QuickGuideGrid guides={quickGuides} />
      <CardGrid>
        {hubs.map((hub, index) => (
          <SimpleCard
            key={hub.href}
            href={hub.href}
            title={hub.title}
            image={BRIGHT[longGuides.length + index]}
            imageAlt={BRIGHT_ALT}
            line={hub.line}
            kind={hub.kind}
          />
        ))}
      </CardGrid>
    </PageShell>
  );
}
