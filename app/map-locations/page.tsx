import type { Metadata } from "next";

import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import { launchMetadata } from "@/lib/launch";
import { withThinRobots } from "@/lib/thin-content";
import { pickHubs } from "@/lib/simple/hubs";
import { mapLocations } from "@/src/data/launch/map-locations";

const title = "GTA 6 map locations (unofficial)";
const description =
  "Unofficial GTA 6 map locations: the interactive Leonida map, all 24 Ammu-Nation stores, shops, garages and regions.";

export const metadata: Metadata = withThinRobots(launchMetadata(title, description));

const hubs: { href: string; title: string; image?: string; imageAlt?: string; line?: string; kind?: string }[] = [
  ...pickHubs(["map", "ammuNation", "whereToFind", "locations", "stores", "properties"]),
];

export default function MapLocationsPage() {
  return (
    <PageShell>
      <SimpleHero title="Map locations" kind="location" image="/images/official/locations/vice-city-2560.webp" imageAlt="The Vice City sign. Image: Rockstar Games" credit="Image: Rockstar Games" />
      {mapLocations.length > 0 ? (
        <CardGrid count={mapLocations.length}>
          {mapLocations.map((entry) => (
            <SimpleCard key={entry.slug} href={`/map-locations/${entry.slug}`} title={entry.title} image={entry.image} price={entry.price} />
          ))}
        </CardGrid>
      ) : null}
      <CardGrid heading={mapLocations.length > 0 ? "More" : undefined}>
        {hubs.map((hub) => (
          <SimpleCard key={hub.href} href={hub.href} title={hub.title} image={hub.image} imageAlt={hub.imageAlt} line={hub.line} kind={hub.kind} />
        ))}
      </CardGrid>
    </PageShell>
  );
}
