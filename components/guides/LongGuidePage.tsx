import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";

import AdSlot from "@/components/ads/AdSlot";
import { faqPageJsonLd } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import { SourceList } from "@/components/SourceLink";
import SimpleCard, { CardGrid, QuickFacts } from "@/components/simple/SimpleCard";
import SupportCta from "@/components/support/SupportCta";
import { SITE } from "@/lib/site";
import type { LongGuide, LongGuideSection } from "@/src/data/launch/long-guides/types";

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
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
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
}

function breadcrumbJsonLd(guide: LongGuide) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Guides", item: `${SITE.url}/guides` },
      { "@type": "ListItem", position: 2, name: guide.heading, item: `${SITE.url}${guide.path}` },
    ],
  };
}

function Section({ section }: { section: LongGuideSection }) {
  return (
    <section id={section.id} className="mt-12 max-w-3xl scroll-mt-24">
      <h2 className="text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">{section.heading}</h2>
      <div className="mt-4 space-y-4">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base leading-8 text-zinc-200 sm:text-lg">
            {paragraph}
          </p>
        ))}
      </div>
      {section.steps ? (
        <ol className="mt-5 list-decimal space-y-2 pl-6 text-base leading-7 text-zinc-200 marker:font-bold marker:text-pink-300 sm:text-lg">
          {section.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}
      {section.bullets ? (
        <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-7 text-zinc-200 marker:text-pink-300 sm:text-lg">
          {section.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {section.table ? (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[520px] text-left text-sm sm:text-base">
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
                      {cell}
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
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-200">Not confirmed yet</p>
          <p className="mt-2 text-base leading-7 text-amber-50">{section.unconfirmed}</p>
        </aside>
      ) : null}
      {section.image ? (
        <figure className="mt-6 overflow-hidden rounded-[22px] border border-white/10 bg-black">
          <Image
            src={section.image.src}
            alt={section.image.alt}
            width={section.image.width}
            height={section.image.height}
            sizes="(min-width: 768px) 768px, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="px-4 py-3 text-sm leading-6 text-zinc-400">{section.image.caption}</figcaption>
        </figure>
      ) : null}
    </section>
  );
}

/**
 * A long written guide: photo header, a dated byline, a short intro, the
 * key facts, then headed sections with steps, tables and our own stills.
 */
export default function LongGuidePage({ guide, children }: { guide: LongGuide; children?: ReactNode }) {
  const half = Math.ceil(guide.sections.length / 2);
  return (
    <PageShell>
      <JsonLd data={articleJsonLd(guide)} />
      <JsonLd data={faqPageJsonLd(guide.faqs)} />
      <JsonLd data={breadcrumbJsonLd(guide)} />
      <header className="relative min-h-[240px] overflow-hidden rounded-[28px] border border-white/5 bg-[#08080A] sm:min-h-[340px]">
        <Image src={guide.image} alt={guide.imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040404] via-black/30 to-transparent" />
        <div className="relative z-20 flex min-h-[240px] flex-col justify-end gap-3 p-6 sm:min-h-[340px] sm:p-8">
          <Link href="/guides" className="w-fit text-xs font-black uppercase tracking-[0.2em] text-pink-300 hover:text-pink-200">
            Guides
          </Link>
          <h1 className="break-words text-3xl font-black leading-none tracking-[-0.03em] text-white sm:text-5xl">{guide.heading}</h1>
        </div>
      </header>

      <p className="mt-6 max-w-3xl text-sm font-semibold text-zinc-400">
        Unofficial fan guide · <time dateTime={guide.updated}>Last updated {formatDate(guide.updated)}</time> · No spoilers past Chapter 3
      </p>

      <section className="mt-6 max-w-3xl space-y-4">
        {guide.intro.map((paragraph) => (
          <p key={paragraph} className="text-lg font-semibold leading-8 text-zinc-100 sm:text-xl">
            {paragraph}
          </p>
        ))}
      </section>

      {guide.facts ? <QuickFacts wide facts={guide.facts} /> : null}

      <nav aria-label="On this page" className="mt-10 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-zinc-500">On this page</p>
        <ol className="mt-3 grid gap-2 text-[15px] font-semibold sm:grid-cols-2">
          {guide.sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-zinc-200 underline-offset-4 hover:text-pink-200 hover:underline">
                {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {guide.sections.slice(0, half).map((section) => (
        <Section key={section.id} section={section} />
      ))}

      <AdSlot name="guide" />

      {guide.sections.slice(half).map((section) => (
        <Section key={section.id} section={section} />
      ))}

      <SourceList sources={guide.sources} className="mt-8 max-w-3xl" />

      <CardGrid heading="Related">
        {guide.related.map((link) => (
          <SimpleCard key={link.href} href={link.href} title={link.title} line={link.line} image={link.image} imageAlt={link.imageAlt} kind={link.kind} ownImagesOnly />
        ))}
      </CardGrid>

      {children}

      <SupportCta placement="guide" />
    </PageShell>
  );
}
