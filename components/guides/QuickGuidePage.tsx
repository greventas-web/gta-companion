import Image from "next/image";

import AdSlot from "@/components/ads/AdSlot";
import Breadcrumb from "@/components/Breadcrumb";
import { faqPageJsonLd } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import { SourceList } from "@/components/SourceLink";
import { landscapeFitClass } from "@/lib/images/fit";
import { fallbackPhoto } from "@/lib/images/siteFallbacks";
import { assignCards } from "@/lib/media/assignCards.mjs";
import Fold from "@/components/simple/Fold";
import SimpleCard, { CardGrid, PriceChip, QuickFacts } from "@/components/simple/SimpleCard";
import SupportCta from "@/components/support/SupportCta";
import { absoluteUrl } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { type QuickGuide, quickGuides } from "@/src/data/launch/quick-guides";

function breadcrumbJsonLd(guide: QuickGuide) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.url}/guides` },
      { "@type": "ListItem", position: 3, name: guide.heading, item: `${SITE.url}/guides/${guide.slug}` },
    ],
  };
}

/** Siblings shown under the related cards: the next few quick guides in the list. */
function moreGuides(guide: QuickGuide, count = 4) {
  const related = new Set(guide.related.map((link) => link.href));
  const index = quickGuides.findIndex((item) => item.slug === guide.slug);
  const ordered = [...quickGuides.slice(index + 1), ...quickGuides.slice(0, index)];
  return ordered.filter((item) => !related.has(`/guides/${item.slug}`)).slice(0, count);
}

/**
 * One quick answer: big photo (or a blank dark card), the heading, a few short
 * sentences, key facts and card links. Built for players searching one question.
 */
export default function QuickGuidePage({ guide }: { guide: QuickGuide }) {
  const photo = guide.image || fallbackPhoto(guide.heading, guide.kind || "guide").src;
  const [lead, ...rest] = guide.answer;
  const fold = rest.length >= 3;
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.description,
          image: absoluteUrl(photo),
          mainEntityOfPage: absoluteUrl(`/guides/${guide.slug}`),
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />
      <JsonLd data={faqPageJsonLd(guide.faqs)} />
      <JsonLd data={breadcrumbJsonLd(guide)} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: guide.heading }]} />
      <header className="relative mt-5 overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A]">
        <div className="relative aspect-[16/9]">
          <Image src={photo} alt={guide.imageAlt || guide.heading} fill priority sizes="(max-width: 640px) 100vw, (max-width: 1400px) 92vw, 1400px" className={landscapeFitClass(photo)} />
        </div>
        <div className="flex flex-col justify-end gap-2 p-4 sm:gap-3 sm:p-8">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-200">Quick answer</p>
          <h1 className="max-w-4xl break-words text-3xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">{guide.heading}</h1>
          {guide.price ? <PriceChip price={guide.price} className="w-fit" /> : null}
        </div>
      </header>

      {guide.notice ? (
        <aside
          role="note"
          aria-label="Before you finish Chapter 3"
          className="mt-8 max-w-3xl rounded-2xl border border-amber-300/40 bg-amber-400/10 px-5 py-4"
        >
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-200">Before you finish Chapter 3</p>
          <p className="mt-2 text-base font-semibold leading-7 text-amber-50 sm:text-lg">{guide.notice}</p>
        </aside>
      ) : null}

      <section className="mt-6 max-w-3xl space-y-3">
        {lead ? <p className="text-lg font-medium leading-8 text-zinc-100 sm:text-xl">{lead}</p> : null}
        {fold ? (
          <Fold label="The rest of the answer">
            {rest.map((sentence) => (
              <p key={sentence} className="text-base leading-8 text-zinc-200 sm:text-lg">
                {sentence}
              </p>
            ))}
          </Fold>
        ) : (
          rest.map((sentence) => (
            <p key={sentence} className="text-base leading-8 text-zinc-200 sm:text-lg">
              {sentence}
            </p>
          ))
        )}
      </section>

      {guide.youtubeId ? (
        <figure className="mt-8 max-w-sm overflow-hidden rounded-[28px] border border-white/10 bg-black">
          <iframe
            className="aspect-[9/16] w-full"
            src={`https://www.youtube-nocookie.com/embed/${guide.youtubeId}`}
            title={guide.heading}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
          <figcaption className="px-4 py-3 text-sm font-semibold text-zinc-400">Our short of this find.</figcaption>
        </figure>
      ) : null}

      {guide.facts ? <QuickFacts wide facts={guide.facts} /> : null}

      {guide.sources ? <SourceList sources={guide.sources} className="mt-4 max-w-3xl" /> : null}

      <AdSlot name="guide" />

      <CardGrid heading="Related">
        {guide.related.filter((link, index, all) => all.findIndex((other) => other.href.split("#")[0] === link.href.split("#")[0]) === index).map((link) => (
          <SimpleCard key={link.href} href={link.href} title={link.title} line={link.line} image={link.image} imageAlt={link.imageAlt} kind={link.kind} ownImagesOnly />
        ))}
      </CardGrid>

      <SupportCta placement="guide" />

      <CardGrid heading="More quick answers" dense>
        {moreGuides(guide).map((item) => (
          <SimpleCard key={item.slug} href={`/guides/${item.slug}`} title={item.heading} image={item.image} imageAlt={item.imageAlt} kind={item.kind} small ownImagesOnly />
        ))}
      </CardGrid>
    </PageShell>
  );
}

/** Card grid of quick guides for hub pages. */
export function QuickGuideGrid({
  guides,
  heading = "Quick answers",
  reserved = [],
}: {
  guides: readonly QuickGuide[];
  heading?: string;
  reserved?: string[];
}) {
  if (guides.length === 0) return null;
  const filled = assignCards(
    guides.map((guide) => ({
      id: guide.slug,
      title: guide.heading,
      kind: guide.kind,
      preferred: guide.image || "",
      imageAlt: guide.imageAlt,
      href: guide.href ?? `/guides/${guide.slug}`,
    })),
    { reserved }
  );
  return (
    <CardGrid heading={heading} dense>
      {filled.map((guide: { id: string; title?: string; href?: string; src?: string; alt?: string; kind?: string }) => {
        const source = guides.find((item) => item.slug === guide.id);
        return (
          <SimpleCard
            key={guide.id}
            href={guide.href}
            title={guide.title || source?.heading || ""}
            image={guide.src}
            imageAlt={guide.alt}
            kind={guide.kind || source?.kind}
            small
          />
        );
      })}
    </CardGrid>
  );
}
