import Link from "next/link";

import type { SourceRef } from "@/components/SourceLink";

export type FaqItem = {
  question: string;
  answer: string;
  sources?: readonly SourceRef[];
};

export function faqPageJsonLd(faqs: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Visible FAQ list. Every page that ships FAQPage structured data must also
 * show the same questions and answers on the page (batch 5, Nov 28 2026).
 */
export default function FaqSection({ faqs, heading = "FAQ" }: { faqs: readonly FaqItem[]; heading?: string }) {
  if (faqs.length === 0) return null;
  return (
    <section id="faq" className="mt-12 max-w-3xl scroll-mt-24">
      <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl">{heading}</h2>
      <dl className="mt-5 space-y-5">
        {faqs.map((faq) => (
          <div key={faq.question} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
            <dt className="text-base font-black text-white">{faq.question}</dt>
            <dd className="mt-2 text-[15px] leading-7 text-zinc-300">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function RelatedLinks({
  links,
}: {
  links: readonly { href: string; label: string }[];
}) {
  if (links.length === 0) return null;

  return (
    <p className="mt-10 text-zinc-400">
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 ? " · " : null}
          <Link
            href={link.href}
            className="underline decoration-white/20 underline-offset-4 hover:text-violet-200"
          >
            {link.label}
          </Link>
        </span>
      ))}
    </p>
  );
}
