import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import { ExtraGrids, extraHref } from "@/components/simple/Extras";
import { extras } from "@/src/data/launch/expansion";
import TrailerStrip from "@/components/media/TrailerStrip";
import { characters } from "@/data/characters";
import { trailerFrames } from "@/lib/media/trailerCatalog";
import { pageMetadata } from "@/lib/launch";
import { withThinRobots } from "@/lib/thin-content";
import { staticMapHref } from "@/lib/map/catalog";
import { itemListJsonLd } from "@/lib/seo";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

export const metadata = withThinRobots(pageMetadata(
  'GTA 6 characters',
  'Unofficial GTA 6 characters: Jason Duval, Lucia Caminos and the rest of the cast, with pictures.'
));

const items = characters;
const stills = trailerFrames("/characters");
const heroStill = stills[0];
const groupNames = ["all"];
const groups = groupNames
  .map((name) => ({ name, list: items.filter((item) => "all" === name) }))
  .filter((group) => group.list.length > 0);

export default function CharactersPage() {
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          'GTA 6 characters',
          "/characters",
          [...items.map((item) => ({ name: item.name, url: `/characters/${item.slug}` })), ...extras.characters.map((entry) => ({ name: entry.name, url: extraHref("characters", entry) }))]
        )}
      />
      <SimpleHero
        title="Characters"
        kind="character"
        image="/images/official/media/artwork-jason-and-lucia-01-jason-and-lucia-01-landscape.webp"
        imageAlt="Jason and Lucia on a Vice City street at sunset. Image: Rockstar Games"
        credit="Image: Rockstar Games"
      />
      <TrailerStrip frames={stills.slice(1)} heading="From the trailers" />
      {groups.map((group) => (
        <CardGrid key={group.name} heading={groups.length > 1 ? group.name : "Main cast"} count={group.list.length} dense>
          {group.list.map((item) => (
            <SimpleCard
              key={item.slug}
              href={`/characters/${item.slug}`}
              title={item.name}
              image={item.image}
              eyebrow={item.role}
              line={undefined}
              mapHref={staticMapHref("character", item.slug) ?? undefined}
              small
            />
          ))}
        </CardGrid>
      ))}
      <ExtraGrids category="characters" />
      <QuickGuideGrid guides={quickGuideCards(["switch-characters", "relationship", "call-partner", "partner-drive", "criminal-profile", "halifax-statue", "character-stats", "final-flush", "freddie-gibbs"])} />
    </PageShell>
  );
}
