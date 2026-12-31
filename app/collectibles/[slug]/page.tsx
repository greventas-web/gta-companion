import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Breadcrumb from "@/components/Breadcrumb";
import FaqSection, { faqPageJsonLd, RelatedLinks } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import { mapPinHref } from "@/components/map/MapPinLink";
import { exactMapHrefForPin } from "@/lib/map/exact";
import PageShell from "@/components/PageShell";
import AnchorList, { UpdatedLine } from "@/components/simple/AnchorList";
import SimpleCard, { CardGrid, QuickFacts, SimpleHero } from "@/components/simple/SimpleCard";
import { hubArticleJsonLd, hubBreadcrumbJsonLd } from "@/lib/article-jsonld";
import { pageMetadata } from "@/lib/launch";
import { withRobotsForPath } from "@/lib/thin-content";
import { getLayerPins, getStaticPins } from "@/lib/map/catalog";
import { layerForGuide } from "@/lib/map/layers";
import { assignCards } from "@/lib/media/assignCards.mjs";
import shots from "@/lib/media/topic-shots.json";
import { collectibleGuides, findCollectibleGuide } from "@/src/data/launch/collectible-guides";

function checkPins(pins: string[]) {
  const known = new Set(getStaticPins().map((pin) => pin.id));
  const missing = pins.filter((id) => !known.has(id));
  if (missing.length > 0) {
    throw new Error(`collectible guide points at unknown map pins: ${missing.join(", ")}`);
  }
}

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return collectibleGuides.map((guide) => ({ slug: guide.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = findCollectibleGuide(slug);
  if (!guide) return {};
  const guideShots = shots.guides as Record<string, { src: string; alt: string }>;
  const hero = guideShots[guide.slug];
  const claimed = assignCards([{ id: guide.slug, title: guide.heading, kind: "collectible", preferred: hero?.src || guide.image || "" }])[0] as { src?: string; alt?: string } | undefined;
  return withRobotsForPath(
    `/collectibles/${slug}`,
    pageMetadata(guide.metaTitle, guide.metaDescription, claimed?.src || hero?.src || guide.image, claimed?.alt || hero?.alt || guide.heading),
  );
}

export default async function CollectibleGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = findCollectibleGuide(slug);
  if (!guide) notFound();

  const layer = layerForGuide(slug);
  const layerCount = layer ? getLayerPins().filter((pin) => pin.category === layer.id).length : 0;

  const guideShots = shots.guides as Record<string, { src: string; alt: string; credit: string; fit: string }>;
  const itemShots = shots.items as Record<string, { src: string; alt: string; credit: string; caption?: string; fit: string }>;
  const hero = guideShots[guide.slug];
  const heroClaim = assignCards([{ id: "hero", title: guide.heading, preferred: hero?.src || guide.image, fit: hero?.fit }]);
  const heroSrc = heroClaim[0]?.src || "";
  const itemCards = assignCards(
    (guide.groups ?? []).flatMap((group) =>
      group.items.map((item) => {
        const shot = itemShots[`${guide.slug}/${item.slug}`];
        const preferred = shot?.src && shot.src !== heroSrc ? shot.src : "";
        return { id: `${group.heading}:${item.slug}`, title: item.name, kind: "collectible", preferred, fit: shot?.fit, shot, item, group: group.heading, itemPages: group.itemPages };
      })
    ),
    { reserved: heroSrc ? [heroSrc] : [] }
  );

  checkPins([
    ...guide.mapLinks.map((link) => link.pin),
    ...(guide.groups ?? []).flatMap((group) => group.items.map((item) => item.pin).filter((pin): pin is string => Boolean(pin))),
  ]);

  return (
    <PageShell>
      {guide.faqs.length > 0 ? <JsonLd data={faqPageJsonLd(guide.faqs)} /> : null}
      <JsonLd data={hubArticleJsonLd({ title: guide.metaTitle, description: guide.metaDescription, path: `/collectibles/${guide.slug}` })} />
      <JsonLd
        data={hubBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Collectibles", path: "/collectibles" },
          { name: guide.title, path: `/collectibles/${guide.slug}` },
        ])}
      />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Collectibles", href: "/collectibles" },
          { label: guide.title },
        ]}
      />
      <div className="mt-6">
        <SimpleHero
          title={guide.heading}
          image={heroSrc || undefined}
          imageAlt={hero?.alt || guide.heading}
          credit={heroSrc ? hero?.credit : undefined}
          kind="collectible"
        />
      </div>
      {guide.slug === "pool-opponents" && heroSrc ? (
        <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400">
          The hero is The Rusty Anchor in Key Lento, a gameplay still of the bar. Rockstar has not published a photo of each pool table. The other bars use a different official Leonida still, credited on the card.
        </p>
      ) : heroSrc ? (
        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">{hero?.credit}</p>
      ) : null}

      <UpdatedLine />
      <p className="mt-4 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">{guide.intro}</p>

      <QuickFacts facts={guide.quick} />
      {(() => {
        const itemPin = (guide.groups ?? []).flatMap((group) => group.items).find((item) => item.pin)?.pin;
        const layerPin = layer ? getLayerPins().find((pin) => pin.category === layer.id) : undefined;
        const href = exactMapHrefForPin(itemPin) ?? (layerPin ? exactMapHrefForPin(layerPin.id) : null) ?? exactMapHrefForPin(guide.mapLinks[0]?.pin);
        if (!href && !layer) return null;
        return (
        <p className="mt-5">
          <Link
            href={href ?? `/map?category=${layer?.id}`}
            className="inline-flex min-h-11 items-center rounded-full border border-violet-400/40 bg-violet-500/15 px-5 text-sm font-semibold text-violet-100 transition hover:bg-violet-500/25"
          >
            View exact spot on Map
          </Link>
        </p>
        );
      })()}

      {guide.tips && guide.tips.length > 0 ? <QuickFacts heading="Tips" wide facts={guide.tips} /> : null}

      {guide.groups?.map((group) => {
        const rows = itemCards.filter((card: { group?: string }) => card.group === group.heading);
        return group.itemPages ? (
          <AnchorList
            key={group.heading}
            heading={group.heading}
            entries={rows.map((card: { id: string; src?: string; alt?: string; shot?: { src: string; alt: string; credit: string; caption?: string }; item: (typeof group.items)[number] }) => {
              const item = card.item;
              const shot = card.src
                ? {
                    src: card.src,
                    alt: card.shot?.alt || card.alt || item.name,
                    credit: card.shot?.credit || (card.src.includes("/images/official/") ? "Image: Rockstar Games" : "Gameplay still"),
                    caption: card.shot?.caption || item.line,
                  }
                : undefined;
              return {
                id: item.slug,
                name: item.name,
                value: item.value,
                line: item.line,
                facts: item.facts?.filter((fact) => fact.label !== "Track it" && fact.value && fact.value !== item.value.replace(/\D+$/, "")),
                pin: item.pin,
                trackId: `${guide.slug}:${item.slug}`,
                shot,
              };
            })}
          />
        ) : (
          <CardGrid key={group.heading} heading={group.heading} count={group.items.length} dense>
            {rows.map((card: { id: string; src?: string; alt?: string; item: (typeof group.items)[number] }) => (
              <SimpleCard
                key={card.item.slug}
                title={card.item.name}
                line={card.item.line}
                image={card.src || undefined}
                imageAlt={card.alt}
                chips={card.item.value ? [{ value: card.item.value }] : undefined}
                kind="collectible"
                small
              />
            ))}
          </CardGrid>
        );
      })}

      {guide.mapLinks.length > 0 || layer ? (
        <section className="mt-10">
          <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl">See on map</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {layer ? (
              <Link
                href={`/map?layer=${layer.id}`}
                className="rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(236,72,153,.25)] transition hover:-translate-y-0.5"
              >
                Show all {layerCount} on the map
              </Link>
            ) : null}
            {guide.mapLinks.map((link) => {
              const href = mapPinHref(link.pin);
              if (!href) return null;
              return (
                <Link
                  key={link.pin + link.label}
                  href={href}
                  className="rounded-full border border-violet-400/40 bg-violet-500/15 px-4 py-2 text-sm font-semibold text-violet-100 transition hover:bg-violet-500/25"
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      <FaqSection faqs={guide.faqs} />

      <RelatedLinks links={guide.related} />
    </PageShell>
  );
}
