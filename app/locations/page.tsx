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
import { quickGuideCards } from "@/src/data/launch/quick-guides";

export const metadata = pageMetadata(
  'GTA 6 locations',
  'Unofficial GTA 6 locations: Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga, with pictures and map links.'
);

const items = locations;

/** Our own gameplay stills for the region cards. Regions without one get a designed card. */
const OWN_STILLS: Record<string, { src: string; alt: string }> = {
  "vice-city": { src: "/images/footage/locations/southside-vice-city.webp", alt: "Driving into Vice City past a sign for Southside and Peacock Bay" },
  "leonida-keys": { src: "/images/footage/locations/key-lento.webp", alt: "The Key Lento Marina Club seen from a seaplane" },
  grassrivers: { src: "/images/footage/animals/american-alligator.webp", alt: "An alligator on a grassy bank in the Grassrivers" },
  "port-gellhorn": { src: "/images/footage/properties/starlet-motel-sign.webp", alt: "The Starlet Motel sign in Port Gellhorn" },
};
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
      <SimpleHero title='Locations' />
      {groups.map((group) => (
        <CardGrid key={group.name} heading={groups.length > 1 ? group.name : "Regions"} count={group.list.length} dense>
          {group.list.map((item) => (
            <SimpleCard
              key={item.slug}
              href={`/locations/${item.slug}`}
              title={item.name}
              image={OWN_STILLS[item.slug]?.src}
              imageAlt={OWN_STILLS[item.slug]?.alt}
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
