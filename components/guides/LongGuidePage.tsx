import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import GuideItemCards from "@/components/guides/GuideItemCards";
import GuideGallery, { creditForSrc } from "@/components/media/GuideGallery";
import { landscapeFitClass } from "@/lib/images/fit";
import { assignCards } from "@/lib/media/assignCards.mjs";
import AdSlot from "@/components/ads/AdSlot";
import Breadcrumb from "@/components/Breadcrumb";
import { faqPageJsonLd } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import { SourceList } from "@/components/SourceLink";
import Fold from "@/components/simple/Fold";
import SimpleCard, { CardGrid, QuickFacts } from "@/components/simple/SimpleCard";
import SupportCta from "@/components/support/SupportCta";
import { SITE } from "@/lib/site";
import { cardsForGuideSection, cardsForGuideText } from "@/lib/guides/itemCards";
import { relatedCatalogArt } from "@/lib/guides/relatedArt";
import { exactMapHrefForPin, firstMapPinInValue } from "@/lib/map/exact";
import type { LongGuide, LongGuideSection, LongGuideTimelineItem } from "@/src/data/launch/long-guides/types";

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Turns [label](/path) or [label](https://...) into a link. Plain sentences pass through unchanged. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\((?:\/|https:\/\/)[^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(((?:\/|https:\/\/)[^)]+)\)$/);
        if (!match) return <span key={index}>{part}</span>;
        const href = match[2];
        const className = "font-semibold text-pink-300 underline decoration-pink-300/40 underline-offset-4 hover:text-white";
        if (href.startsWith("https://")) {
          return (
            <a key={index} href={href} target="_blank" rel="noopener noreferrer" className={className}>
              {match[1]}
            </a>
          );
        }
        return (
          <Link key={index} href={href} className={className}>
            {match[1]}
          </Link>
        );
      })}
    </>
  );
}

function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\((?:\/|https:\/\/)[^)]+\)/g, "$1");
}

function TimelineCards({ items }: { items: LongGuideTimelineItem[] }) {
  return (
    <section id="timeline" className="mt-10 max-w-5xl scroll-mt-28">
      <h2 className="border-l-2 border-pink-400 pl-4 text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">Version timeline</h2>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <li key={item.version} className="flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03]">
            {item.image ? (
              <div className="relative aspect-video bg-black">
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className={landscapeFitClass(item.image.src)} />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col p-5">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-300">{item.date}</p>
              <h3 className="mt-2 text-xl font-black tracking-[-0.03em] text-white">{item.version}</h3>
              {item.size ? <p className="mt-2 text-sm font-semibold text-zinc-400">{item.size}</p> : null}
              <p className="mt-3 text-sm leading-6 text-zinc-300">{item.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function articleJsonLd(guide: LongGuide) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    image: `${SITE.url}${guide.image}`,
    dateModified: guide.updated,
    mainEntityOfPage: `${SITE.url}${guide.path}`,
    author: { "@type": "Organization", name: SITE.name, url: `${SITE.url}/editorial` },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
}

function breadcrumbJsonLd(guide: LongGuide) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.url}/guides` },
      { "@type": "ListItem", position: 3, name: guide.heading, item: `${SITE.url}${guide.path}` },
    ],
  };
}

function Section({ section }: { section: LongGuideSection }) {
  const [lead, ...rest] = section.paragraphs;
  const fold = rest.length >= 2;
  const cards = cardsForGuideSection(section);
  return (
    <section id={section.id} className="mt-12 max-w-3xl scroll-mt-28">
      <h2 className="border-l-2 border-pink-400 pl-4 text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">{section.heading}</h2>
      <div className="mt-4 space-y-4">
        {lead ? (
          <p className="text-lg font-medium leading-8 text-zinc-100">
            <RichText text={lead} />
          </p>
        ) : null}
        {fold ? (
          <Fold label="Keep reading">
            {rest.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-zinc-200 sm:text-lg">
                <RichText text={paragraph} />
              </p>
            ))}
          </Fold>
        ) : (
          rest.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-zinc-200 sm:text-lg">
              <RichText text={paragraph} />
            </p>
          ))
        )}
      </div>
      {section.steps ? (
        <ol className="mt-5 list-decimal space-y-2 pl-6 text-base leading-7 text-zinc-200 marker:font-bold marker:text-pink-300 sm:text-lg">
          {section.steps.map((step) => (
            <li key={step}>
              <RichText text={step} />
            </li>
          ))}
        </ol>
      ) : null}
      {section.bullets ? (
        <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-7 text-zinc-200 marker:text-pink-300 sm:text-lg">
          {section.bullets.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      ) : null}
      {section.table ? (
        <div className="table-scroll mt-6 overflow-x-auto rounded-2xl border border-white/10">
          <table className="site-table w-full min-w-[520px] text-left text-sm sm:text-base">
            {section.table.caption ? (
              <caption className="px-4 pt-3 text-left text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                {section.table.caption}
              </caption>
            ) : null}
            <thead>
              <tr className="border-b border-white/10 text-zinc-400">
                {section.table.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 font-bold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row.join("|")} className="border-b border-white/5 last:border-0">
                  {row.map((cell, index) => (
                    <td key={`${index}-${cell}`} className={`px-4 py-3 align-top ${index === 0 ? "font-semibold text-white" : "text-zinc-300"}`}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {section.unconfirmed ? (
        <aside role="note" className="mt-5 rounded-2xl border border-amber-300/30 bg-amber-400/10 px-5 py-4">
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-200">Still being checked</p>
          <p className="mt-2 text-base leading-7 text-amber-50">{section.unconfirmed}</p>
        </aside>
      ) : null}
      {section.image ? (
        <GuideGallery
          shots={[
            {
              src: section.image.src,
              alt: section.image.alt,
              caption: section.image.caption,
              credit: creditForSrc(section.image.src),
              width: section.image.width,
              height: section.image.height,
            },
          ]}
        />
      ) : null}
      <GuideItemCards items={cards} />
    </section>
  );
}

/**
 * A long written guide: photo header, a dated byline, a short intro, the
 * key facts, then headed sections with steps, tables and our own stills.
 */
export default function LongGuidePage({ guide, children }: { guide: LongGuide; children?: ReactNode }) {
  const mid = Math.max(1, Math.min(guide.sections.length - 1, Math.ceil(guide.sections.length / 2)));
  const faqs = guide.faqs.map((faq) => ({ question: plainText(faq.question), answer: plainText(faq.answer) }));
  return (
    <PageShell>
      <JsonLd data={articleJsonLd(guide)} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd(guide)} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: guide.heading }]} />
      <header className="relative mt-5 overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A]">
        <div className="relative aspect-[16/9]">
          <Image src={guide.image} alt={guide.imageAlt} fill priority sizes="(max-width: 640px) 100vw, (max-width: 1400px) 92vw, 1400px" className={landscapeFitClass(guide.image)} />
        </div>
        <div className="flex flex-col justify-end gap-2 p-4 sm:gap-3 sm:p-8">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-200">Guide</p>
          <h1 className="max-w-4xl break-words text-3xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">{guide.heading}</h1>
        </div>
      </header>

      <p className="mt-5 max-w-3xl text-sm font-semibold text-zinc-400">
        Unofficial fan guide · <time dateTime={guide.updated}>Last updated {formatDate(guide.updated)}</time>
        {" · "}
        <Link href="/editorial" className="text-pink-300 underline decoration-pink-300/40 underline-offset-4 hover:text-white">
          GTA Companion editorial
        </Link>
        {" · No spoilers past Chapter 3"}
      </p>

      <section className="mt-5 max-w-3xl space-y-4">
        {guide.intro[0] ? (
          <p className="text-lg font-medium leading-8 text-zinc-100 sm:text-xl">
            <RichText text={guide.intro[0]} />
          </p>
        ) : null}
        {guide.intro.length > 3 ? (
          <>
            {guide.intro[1] ? (
              <p className="text-base leading-8 text-zinc-200 sm:text-lg">
                <RichText text={guide.intro[1]} />
              </p>
            ) : null}
            <Fold label="Keep reading">
              {guide.intro.slice(2).map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-zinc-200 sm:text-lg">
                  <RichText text={paragraph} />
                </p>
              ))}
            </Fold>
          </>
        ) : (
          guide.intro.slice(1).map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-zinc-200 sm:text-lg">
              <RichText text={paragraph} />
            </p>
          ))
        )}
      </section>

      {guide.facts ? <QuickFacts wide facts={guide.facts} /> : null}
      {(() => {
        const pin = firstMapPinInValue(guide);
        const href = exactMapHrefForPin(pin);
        if (!href) return null;
        return (
          <p className="mt-5">
            <Link
              href={href}
              className="inline-flex min-h-11 items-center rounded-full border border-violet-400/40 bg-violet-500/15 px-5 text-sm font-semibold text-violet-100 transition hover:bg-violet-500/25"
            >
              View exact spot on Map
            </Link>
          </p>
        );
      })()}

      <div className="max-w-3xl">
        <GuideItemCards items={cardsForGuideText([...guide.intro, ...(guide.facts ?? []).map((fact) => `${fact.label} ${fact.value}`)].join("\n"))} />
      </div>

      {guide.timeline && guide.timeline.length > 0 ? <TimelineCards items={guide.timeline} /> : null}

      <nav aria-label="On this page" className="sticky top-16 z-30 mt-8 max-w-3xl rounded-2xl border border-white/10 bg-[#07020f]/95 px-3 py-3">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-zinc-400">On this page</p>
        <ol className="mt-3 flex flex-wrap gap-2">
          {guide.timeline && guide.timeline.length > 0 ? (
            <li>
              <a
                href="#timeline"
                className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-semibold text-zinc-100 hover:border-pink-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
              >
                Version timeline
              </a>
            </li>
          ) : null}
          {guide.sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-semibold text-zinc-100 hover:border-pink-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
              >
                {section.heading}
              </a>
            </li>
          ))}
          {guide.faqs.length > 0 ? (
            <li>
              <a
                href="#faq"
                className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-semibold text-zinc-100 hover:border-pink-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
              >
                FAQ
              </a>
            </li>
          ) : null}
        </ol>
      </nav>

      {guide.sections.slice(0, mid).map((section) => (
        <Section key={section.id} section={section} />
      ))}

      <AdSlot name="guide" />

      {guide.sections.slice(mid).map((section) => (
        <Section key={section.id} section={section} />
      ))}

      {guide.faqs.length > 0 ? (
        <section id="faq" className="mt-12 max-w-3xl scroll-mt-28">
          <h2 className="border-l-2 border-pink-400 pl-4 text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">FAQ</h2>
          <dl className="mt-5 space-y-4">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                <dt className="text-base font-black text-white">{faq.question}</dt>
                <dd className="mt-2 text-base leading-7 text-zinc-300">
                  <RichText text={faq.answer} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <SourceList sources={guide.sources} className="mt-8 max-w-3xl" />

      <CardGrid heading="Related">
        {assignCards(guide.related.map((link) => {
          const catalog = relatedCatalogArt(link.href);
          return { ...link, id: link.href, title: link.title, kind: link.kind, preferred: link.image || catalog?.src || "", imageAlt: link.imageAlt || catalog?.alt };
        }), { reserved: guide.image ? [guide.image] : [] }).map((link: { href: string; title: string; line?: string; src?: string; alt?: string; imageAlt?: string; kind?: string }) => (
          <SimpleCard key={link.href} href={link.href} title={link.title} line={link.line} image={link.src || undefined} imageAlt={link.alt || link.imageAlt} kind={link.kind} />
        ))}
      </CardGrid>

      {children}

      <SupportCta placement="guide" />
    </PageShell>
  );
}
