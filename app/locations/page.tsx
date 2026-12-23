import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import { ExtraGrids, extraHref } from "@/components/simple/Extras";
import { extras } from "@/src/data/launch/expansion";
import { locations } from "@/data/locations";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { pageMetadata } from "@/lib/launch";
import { staticMapHref } from "@/lib/map/catalog";
import { itemListJsonLd } from "@/lib/seo";
import TrailerStrip from "@/components/media/TrailerStrip";
import { OWN_LOCATION_STILLS } from "@/lib/images/ownLocationStills";
import { trailerFrames } from "@/lib/media/trailerCatalog";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

export const metadata = pageMetadata(
  'GTA 6 locations',
  'Unofficial GTA 6 locations: Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga, with real-world inspirations, landmarks, vaults, shops, and secrets.'
);

const items = locations;
const stills = trailerFrames("/locations");
const heroStill = stills[0];

/** Our own gameplay stills for the region cards. Regions without one get a designed card. */
const groupNames = ["all"];
const groups = groupNames
  .map((name) => ({ name, list: items.filter((item) => "all" === name) }))
  .filter((group) => group.list.length > 0);

export default function LocationsPage() {
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          'GTA 6 locations',
          "/locations",
          [...items.map((item) => ({ name: item.name, url: `/locations/${item.slug}` })), ...extras.locations.map((entry) => ({ name: entry.name, url: extraHref("locations", entry) }))]
        )}
      />
      <SimpleHero
        title="Locations"
        kind="location"
        image="/images/official/media/screenshots-places-vice-city-vice-city-01.webp"
        imageAlt="The Vice City sign at sunset, with a plane overhead. Image: Rockstar Games"
        credit="Image: Rockstar Games"
      />
      <TrailerStrip frames={stills.slice(1)} heading="Leonida" />
      {groups.map((group) => (
        <CardGrid key={group.name} heading={groups.length > 1 ? group.name : "Regions"} count={group.list.length} dense>
          {group.list.map((item) => (
            <SimpleCard
              key={item.slug}
              href={`/locations/${item.slug}`}
              title={item.name}
              image={OWN_LOCATION_STILLS[item.slug]?.src}
              imageAlt={OWN_LOCATION_STILLS[item.slug]?.alt}
              eyebrow={item.type}
              line={item.region}
              mapHref={staticMapHref("location", item.slug) ?? undefined}
              small
              ownImagesOnly
            />
          ))}
        </CardGrid>
      ))}
      <ExtraGrids category="locations" ownImagesOnly />
      <QuickGuideGrid guides={quickGuideCards(["where-is-it-based", "unlock-map", "minimap", "weather", "bigfoot", "ufo", "alien-base", "tommy-vercetti-shirt", "hellspawn-shotgun", "easter-eggs", "kraken", "backrooms", "hyde-island", "marbelle-hotel", "ghost-ship", "jet-ski-dog", "freddie-gibbs", "dexter-apartment", "crab-lab", "missing-tourists", "military-base", "public-transport", "meditation"])} />
    </PageShell>
  );
}
