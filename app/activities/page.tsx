import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import { ExtraGrids, extraHref } from "@/components/simple/Extras";
import { extras } from "@/src/data/launch/expansion";
import TrailerStrip from "@/components/media/TrailerStrip";
import { activities } from "@/data/activities";
import { trailerFrames } from "@/lib/media/trailerCatalog";
import { pageMetadata } from "@/lib/launch";
import { withThinRobots } from "@/lib/thin-content";
import { staticMapHref } from "@/lib/map/catalog";
import { itemListJsonLd } from "@/lib/seo";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

export const metadata = withThinRobots(pageMetadata(
  'GTA 6 activities',
  'Unofficial GTA 6 activities: fishing, hunting, golf, stunts and more, with pictures and map links.'
));

const items = activities;
const stills = trailerFrames("/activities");
const heroStill = stills[0];
const groupNames = [...new Set(activities.map((item) => item.category))];
const groups = groupNames
  .map((name) => ({ name, list: items.filter((item) => item.category === name) }))
  .filter((group) => group.list.length > 0);

export default function ActivitiesPage() {
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          'GTA 6 activities',
          "/activities",
          [...items.map((item) => ({ name: item.name, url: `/activities/${item.slug}` })), ...extras.activities.map((entry) => ({ name: entry.name, url: extraHref("activities", entry) }))]
        )}
      />
      <SimpleHero
        title="Activities"
        kind="activity"
        image={heroStill?.src}
        imageAlt={heroStill?.alt}
        credit={heroStill ? "Image: Rockstar Games" : undefined}
      />
      <TrailerStrip frames={stills.slice(1)} />
      {groups.map((group) => (
        <CardGrid key={group.name} heading={groups.length > 1 ? group.name : "Featured"} count={group.list.length} dense>
          {group.list.map((item) => (
            <SimpleCard
              key={item.slug}
              href={`/activities/${item.slug}`}
              title={item.name}
              image={item.image}
              eyebrow={undefined}
              line={(item.location && !/not published/i.test(item.location) ? item.location : undefined)}
              mapHref={staticMapHref("activity", item.slug) ?? undefined}
              small
            />
          ))}
        </CardGrid>
      ))}
      <ExtraGrids category="activities" />
      <QuickGuideGrid guides={quickGuideCards(["workout", "fishing", "hunting", "scuba-gear", "shipwrecks", "kraken", "plane", "parachute", "swimming", "skip-time", "controls", "helicopter", "boat", "jet-ski", "jet-ski-dog", "stunt-jumps", "basketball", "mini-golf", "shooting-ranges", "auto-drive", "meditation", "climbing", "crouch", "character-stats", "alien-base", "public-transport"])} />
    </PageShell>
  );
}
