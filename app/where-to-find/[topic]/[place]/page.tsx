import type { Metadata } from "next";
import { notFound } from "next/navigation";

import PageShell from "@/components/PageShell";
import SimpleDetail from "@/components/simple/SimpleDetail";
import { pageMetadata } from "@/lib/launch";
import { imageForPin } from "@/lib/simple/pinImage";
import { imageForWherePlace } from "@/lib/simple/placeImages";
import { findWherePlace, whereToFindTopics, wherePlaces } from "@/src/data/launch/where-to-find";
import { fenceSection } from "@/src/data/launch/fence-guide";
import { isThinPath, THIN_ROBOTS } from "@/lib/thin-content";

type Props = { params: Promise<{ topic: string; place: string }> };

export function generateStaticParams() {
  return whereToFindTopics.flatMap((topic) =>
    wherePlaces(topic).map((place) => ({ topic: topic.slug, place: place.slug }))
  );
}

export const dynamicParams = false;

async function baseMetadata({ params }: Props): Promise<Metadata> {
  const { topic, place } = await params;
  const entry = findWherePlace(topic, place);
  if (!entry) return {};
  const guide = topic === "fences" ? fenceSection(place) : undefined;
  const description = guide
    ? `${guide.paragraphs[0]} Unofficial.`
    : `${entry.place.name} in GTA 6${entry.place.area ? `, ${entry.place.area}` : ""}. Where it is and what it costs. Unofficial.`;
  return pageMetadata(`${entry.place.name} – GTA 6 ${entry.topic.label}`, description);
}

/** Thin database page: kept out of search results until it has its own commentary (lib/thin-content.ts). */
export async function generateMetadata(props: Props): Promise<Metadata> {
  const meta = await baseMetadata(props);
  const { topic, place } = await props.params;
  return isThinPath(`/where-to-find/${topic}/${place}`) ? { ...meta, robots: THIN_ROBOTS } : meta;
}

export default async function WherePlacePage({ params }: Props) {
  const { topic: topicSlug, place: placeSlug } = await params;
  const entry = findWherePlace(topicSlug, placeSlug);
  if (!entry) notFound();
  const { topic, place } = entry;
  const image = imageForWherePlace(topic.slug, place.slug, imageForPin(place.pin));
  const guide = topic.slug === "fences" ? fenceSection(place.slug) : undefined;

  const others = wherePlaces(topic)
    .filter((other) => other.slug !== place.slug)
    .slice(0, 6)
    .map((other) => {
      const otherImage = imageForWherePlace(topic.slug, other.slug, imageForPin(other.pin));
      return {
        href: `/where-to-find/${topic.slug}/${other.slug}`,
        title: other.name,
        image: otherImage?.src,
        imageAlt: otherImage?.alt,
        eyebrow: other.area,
        price: other.price,
        small: true,
      };
    });

  return (
    <PageShell>
      <SimpleDetail
        crumbs={[
          { label: "Home", href: "/" },
          { label: topic.label, href: `/where-to-find/${topic.slug}` },
          { label: place.name },
        ]}
        eyebrow={place.group}
        title={place.name}
        image={image?.src}
        imageAlt={image?.alt}
        price={place.price}
        summary={[place.area ? `In ${place.area}.` : null, place.note].filter(Boolean).join(" ") || undefined}
        facts={[{ label: topic.slug === "fences" ? "Opens" : "Type", value: place.tag ?? "" }]}
        mapPin={place.pin ?? place.areaPin}
        mapLabel={place.pin ? "Find on map" : "Find the area on map"}
        links={guide?.links}
        related={others}
        relatedHeading={`More ${topic.label.toLowerCase()}`}
      >
        {guide ? (
          <div className="mt-8 max-w-3xl space-y-4">
            {guide.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-7 text-zinc-200">
                {paragraph}
              </p>
            ))}
          </div>
        ) : null}
      </SimpleDetail>
    </PageShell>
  );
}
