import type { Metadata } from "next";
import { notFound } from "next/navigation";

import AdSlot from "@/components/ads/AdSlot";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import { faqPageJsonLd } from "@/components/intent/FaqSection";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import { hubArticleJsonLd, hubBreadcrumbJsonLd } from "@/lib/article-jsonld";
import { pageMetadata } from "@/lib/launch";
import { withRobotsForPath } from "@/lib/thin-content";
import { getStaticPins } from "@/lib/map/catalog";
import { itemListJsonLd } from "@/lib/seo";
import { imageForPin } from "@/lib/simple/pinImage";
import { imageForPath } from "@/lib/simple/placeImages";
import FenceGuide from "@/components/guides/FenceGuide";
import { UpdatedLine } from "@/components/simple/AnchorList";
import WhereFaq from "@/components/where-to-find/WhereFaq";
import { assignCards } from "@/lib/media/assignCards.mjs";
import { findWhereTopic, whereToFindTopics, wherePlaces, type WhereTopic } from "@/src/data/launch/where-to-find";

type Props = {
  params: Promise<{ topic: string }>;
};

export function generateStaticParams() {
  return whereToFindTopics.map((topic) => ({ topic: topic.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = findWhereTopic(slug);
  if (!topic) return {};
  return withRobotsForPath(`/where-to-find/${slug}`, {
    ...pageMetadata(topic.metaTitle, `${topic.metaDescription} Unofficial.`),
    keywords: topic.keywords,
  });
}

/** Fails the build on a pin id the map does not have. */
function checkPins(topic: WhereTopic) {
  const known = new Set(getStaticPins().map((pin) => pin.id));
  const ids = [
    topic.mapPin,
    ...topic.groups.flatMap((group) =>
      group.places.flatMap((place) => [place.pin, place.areaPin].filter(Boolean) as string[])
    ),
  ];
  const missing = ids.filter((id) => !known.has(id));
  if (missing.length > 0) {
    throw new Error(`where-to-find/${topic.slug} points at unknown map pins: ${missing.join(", ")}`);
  }
}

export default async function WhereToFindTopicPage({ params }: Props) {
  const { topic: slug } = await params;
  const topic = findWhereTopic(slug);
  if (!topic) notFound();
  checkPins(topic);

  const places = wherePlaces(topic);
  const heroImage = imageForPath(`/where-to-find/${topic.slug}`) ?? imageForPin(topic.mapPin);
  const groups = [...new Set(places.map((place) => place.group))];
  // Count of each chain ("Podium Sports – Southside" counts as Podium Sports), from the list itself.
  const chains = Object.entries(
    places.reduce<Record<string, number>>((acc, place) => {
      const chain = place.name.split(" – ")[0].trim();
      acc[chain] = (acc[chain] ?? 0) + 1;
      return acc;
    }, {})
  ).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
  const showChains = chains.length >= 2 && chains.some(([, count]) => count > 1);
  const photos = assignCards(
    places.map((place) => {
      const own = imageForPath(`/where-to-find/${topic.slug}/${place.slug}`) ?? imageForPin(place.pin);
      return { id: place.slug, title: place.name, kind: "store", preferred: own?.src || "", imageAlt: own?.alt, href: `/where-to-find/${topic.slug}` };
    })
  );
  const photoBySlug = new Map(photos.map((card: { id: string; src?: string; alt?: string }) => [card.id, card]));

  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          topic.heading,
          `/where-to-find/${topic.slug}`,
          places.map((place) => ({ name: place.name, url: `/where-to-find/${topic.slug}/${place.slug}` }))
        )}
      />
      {topic.faqs.length ? <JsonLd data={faqPageJsonLd(topic.faqs)} /> : null}
      <JsonLd data={hubArticleJsonLd({ title: topic.metaTitle, description: topic.metaDescription, path: `/where-to-find/${topic.slug}` })} />
      <JsonLd
        data={hubBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Where to find", path: "/where-to-find" },
          { name: topic.label, path: `/where-to-find/${topic.slug}` },
        ])}
      />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Where to find", href: "/where-to-find" }, { label: topic.label }]} />
      <div className="mt-6">
        <SimpleHero title={topic.label} kind="store" image={heroImage.src} imageAlt={heroImage.alt} />
      </div>
      <UpdatedLine />
      <section className="mt-6 max-w-3xl">
        <p className="text-lg font-semibold leading-8 text-zinc-100">{topic.answer}</p>
        {topic.facts.length > 0 ? (
          <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-7 text-zinc-200 marker:text-pink-300">
            {topic.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        ) : null}
        <p className="mt-5 text-base leading-7 text-zinc-300">
          {places.length} places in total, listed by area below. Tap one for its page and map pin.
        </p>
        {showChains ? (
          <p className="mt-5 text-base leading-7 text-zinc-300">
            <span className="font-bold text-zinc-100">By name: </span>
            {chains.map(([chain, count]) => `${chain} (${count})`).join(", ")}.
          </p>
        ) : null}
      </section>
      {topic.slug === "fences" ? <FenceGuide /> : null}

      {groups.map((group, index) => (
        <div key={group}>
        {index === 1 ? <AdSlot name="list" /> : null}
        <CardGrid heading={group} dense>
          {places
            .filter((place) => place.group === group)
            .map((place) => {
              const found = photoBySlug.get(place.slug) as { src?: string; alt?: string } | undefined;
              const image = { src: found?.src, alt: found?.alt };
              if (!place.note) {
                return (
                  <SimpleCard
                    key={place.slug}
                    href={`/where-to-find/${topic.slug}/${place.slug}`}
                    title={place.name}
                    image={image.src}
                    imageAlt={image.alt}
                    eyebrow={place.area}
                    line={place.tag}
                    price={place.price}
                    small
                  />
                );
              }
              return (
                <div key={place.slug} className="flex h-full flex-col">
                  <div className="min-h-0 flex-1">
                    <SimpleCard
                      href={`/where-to-find/${topic.slug}/${place.slug}`}
                      title={place.name}
                      image={image.src}
                      imageAlt={image.alt}
                      eyebrow={place.area}
                      line={place.tag}
                      price={place.price}
                      small
                    />
                  </div>
                  <p className="mt-2 rounded-xl border border-amber-300/35 bg-amber-400/10 px-3 py-2 text-xs font-semibold leading-5 text-amber-50">
                    {place.note}
                  </p>
                </div>
              );
            })}
        </CardGrid>
        </div>
      ))}

      <WhereFaq faqs={topic.faqs} />

      <p className="mt-12 text-xs leading-5 text-zinc-500">
        Map positions: gtadb.org and all contributors (CC BY 4.0).
      </p>
    </PageShell>
  );
}
