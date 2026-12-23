import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ViewOnMap from "@/components/map/ViewOnMap";
import PageShell from "@/components/PageShell";
import SimpleDetail from "@/components/simple/SimpleDetail";
import { properties } from "@/data/properties";
import { getStaticPins, staticMapHref } from "@/lib/map/catalog";
import { detailMetadata } from "@/lib/pages";
import { shortText } from "@/lib/simple/text";

type Props = { params: Promise<{ slug: string }> };

const items = properties;

export function generateStaticParams() {
  return items.map((item) => ({ slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = items.find((entry) => entry.slug === slug);
  if (!item) return {};
  return detailMetadata(item.name, shortText(item.summary, 2) || item.name);
}

export default async function PropertiesDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = items.find((entry) => entry.slug === slug);
  if (!item) notFound();
  
  const mapLink = item.map.kind === "area"
    ? { href: `/map?pin=${encodeURIComponent(item.map.pinId)}`, area: true, pinId: item.map.pinId }
    : { href: staticMapHref("property", item.slug), area: false, pinId: "" };
  const pinned = mapLink.area ? getStaticPins().find((entry) => entry.id === mapLink.pinId) : undefined;
  const opensArea = mapLink.area && (!pinned || pinned.role === "area");
  const map = mapLink.href;
  const related = [
    ...items.filter((entry) => entry.slug !== item.slug && entry.type === item.type),
    ...items.filter((entry) => entry.slug !== item.slug && entry.type !== item.type),
  ].slice(0, 4);

  return (
    <PageShell>
      <SimpleDetail
        crumbs={[{ label: "Home", href: "/" }, { label: 'Properties', href: "/properties" }, { label: item.name }]}
        eyebrow={item.type}
        title={item.name}
        image={item.image}
        imageAlt={item.imageAlt ?? (item.image ? item.name : undefined)}
        summary={item.summary}
        price={item.price}
        facts={[{ label: "Type", value: item.type }, { label: "Where", value: item.area }, { label: "Edition", value: /not an edition/i.test(item.edition) ? "" : item.edition }, { label: "How to get", value: shortText(item.howToGet, 1) }]}
        mapHref={map}
        mapLabel={opensArea ? "Find the area on map" : mapLink.area ? "Find on map" : undefined}
        links={item.links}
        related={related.map((entry) => ({
          href: `/properties/${entry.slug}`,
          title: entry.name,
          image: entry.image,
          imageAlt: entry.imageAlt,
          price: entry.price,
          small: true,
        }))}
      >
        {map ? null : <ViewOnMap entityType="property" entitySlug={item.slug} />}
        
      </SimpleDetail>
    </PageShell>
  );
}
