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

export default function GuidesPage() {
  return (
    <PageShell>
      <SimpleHero title="Guides" kind="guide" />
      <CardGrid heading="Full guides" count={longGuides.length}>
        {longGuides.map((guide) => (
          <SimpleCard key={guide.path} href={guide.path} title={guide.heading} image={guide.image} imageAlt={guide.imageAlt} line={guide.intro[0].split(". ")[0] + "."} kind={guide.kind} ownImagesOnly />
        ))}
      </CardGrid>
      <QuickGuideGrid guides={quickGuides} />
      <CardGrid>
        {hubs.map((hub) => (
          <SimpleCard key={hub.href} href={hub.href} title={hub.title} image={hub.image} imageAlt={hub.imageAlt} line={hub.line} kind={hub.kind} ownImagesOnly />
        ))}
      </CardGrid>
    </PageShell>
  );
}
