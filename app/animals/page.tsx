import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, QuickFacts, SimpleHero } from "@/components/simple/SimpleCard";
import { ExtraGrids, extraHref } from "@/components/simple/Extras";
import { extras } from "@/src/data/launch/expansion";
import TrailerStrip from "@/components/media/TrailerStrip";
import { animals } from "@/data/animals";
import { trailerFrames } from "@/lib/media/trailerCatalog";
import { pageMetadata } from "@/lib/launch";
import { withThinRobots } from "@/lib/thin-content";
import { staticMapHref } from "@/lib/map/catalog";
import { itemListJsonLd } from "@/lib/seo";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

export const metadata = withThinRobots(pageMetadata(
  'GTA 6 animals',
  'Unofficial GTA 6 animals in Leonida: the ones Rockstar has shown, how studying 100 of 255 counts for 100%, and where hunting fits. Pictures and map links.'
));

const items = animals;
const groupNames = ["all"];
const groups = groupNames
  .map((name) => ({ name, list: items.filter((item) => "all" === name) }))
  .filter((group) => group.list.length > 0);

export default function AnimalsPage() {
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          'GTA 6 animals',
          "/animals",
          [...items.map((item) => ({ name: item.name, url: `/animals/${item.slug}` })), ...extras.animals.map((entry) => ({ name: entry.name, url: extraHref("animals", entry) }))]
        )}
      />
      <SimpleHero title="Animals" kind="animal" />
      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        These cards are animals Rockstar has shown or named. Studying wildlife for 100% is a different list from hunting, and you do not have to kill an animal to log it.
      </p>
      <QuickFacts
        facts={[
          { label: "Study for 100%", value: "100 of 255" },
          { label: "How", value: "Focus, then Study" },
          { label: "Hunting", value: "Bret, from Chapter 2" },
          { label: "Snapmatic hunts", value: "9, not required" },
        ]}
      />
      <CardGrid heading="Guides">
        <SimpleCard href="/guides/100-percent-completion" title="100% checklist" line="100 animals studied, not hunted." kind="guide" />
        <SimpleCard href="/guides/side-activities#hunting" title="Hunting with Bret" line="Opens in Chapter 2, after Coffee Break." kind="activity" />
        <SimpleCard href="/guides/side-activities#pets" title="Petting dogs and cats" line="Study is on the same menu as Pet." kind="animal" />
        <SimpleCard href="/collectibles/snapmatic-animals" title="Snapmatic animals" line="Nine one-off hunts. None are required for 100%." kind="collectible" />
      </CardGrid>
      <TrailerStrip frames={trailerFrames("/animals")} />
      {groups.map((group) => (
        <CardGrid key={group.name} heading={groups.length > 1 ? group.name : "Featured"} count={group.list.length} dense>
          {group.list.map((item) => (
            <SimpleCard
              key={item.slug}
              href={`/animals/${item.slug}`}
              title={item.name}
              image={item.image}
              eyebrow={item.category}
              line={(item.habitat && !/not published/i.test(item.habitat) ? item.habitat : undefined)}
              mapHref={staticMapHref("animal", item.slug) ?? undefined}
              small
            />
          ))}
        </CardGrid>
      ))}
      <ExtraGrids category="animals" />
      <QuickGuideGrid guides={quickGuideCards(["hunting", "fishing", "pet-snake", "pet-animals", "jet-ski-dog", "island-dreams", "swimming", "waink-scans", "bigfoot"])} />
    </PageShell>
  );
}
