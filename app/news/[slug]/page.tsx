import type { Metadata } from "next";
import { notFound } from "next/navigation";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import Fold from "@/components/simple/Fold";
import SimpleDetail from "@/components/simple/SimpleDetail";
import { news } from "@/data/news";
import { detailMetadata } from "@/lib/pages";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { UNOFFICIAL_DISCLAIMER } from "@/lib/site";
import { shortText } from "@/lib/simple/text";
import { withRobotsForPath } from "@/lib/thin-content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return news.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = news.find((item) => item.slug === slug);
  if (!article) return {};
  return withRobotsForPath(
    `/news/${slug}`,
    detailMetadata(article.title, shortText(article.summary, 2) || article.summary || article.title, article.image, article.imageAlt || article.title),
  );
}

function longDate(date: string) {
  const parsed = new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = news.find((item) => item.slug === slug);
  if (!article) notFound();
  const others = news.filter((item) => item.slug !== article.slug).slice(0, 4);

  return (
    <PageShell>
      <JsonLd
        data={articleJsonLd({
          type: "NewsArticle",
          headline: article.title,
          description: article.summary,
          path: `/news/${article.slug}`,
          image: article.image,
          datePublished: article.date,
          dateModified: article.date,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "News", path: "/news" },
          { name: article.title, path: `/news/${article.slug}` },
        ])}
      />
      <SimpleDetail
        crumbs={[{ label: "Home", href: "/" }, { label: "News", href: "/news" }, { label: article.title }]}
        eyebrow={longDate(article.date)}
        title={article.title}
        image={article.image}
        imageAlt={article.imageAlt}
        kind="news"
        ownImagesOnly
        summary={article.summary}
        facts={[{ label: "Type", value: article.category }]}
        links={[
          { href: "/guides/since-launch", label: "Since launch" },
          { href: "/patch-notes", label: "Patch notes" },
          { href: "/timeline", label: "Timeline" },
        ]}
        related={others.map((item) => ({
          href: `/news/${item.slug}`,
          title: item.title,
          image: item.image,
          tag: item.category,
          eyebrow: longDate(item.date),
          kind: "news",
        }))}
        relatedHeading="More news"
      >
        {article.points && article.points.length > 0 ? (
          <ul className="mt-8 max-w-3xl space-y-2">
            {article.points.map((point) => (
              <li key={point} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-base leading-7 text-zinc-100">
                {point}
              </li>
            ))}
          </ul>
        ) : null}
        {article.paragraphs && article.paragraphs.length > 0 ? (
          <div className="mt-8 max-w-3xl space-y-4">
            <p className="text-base leading-8 text-zinc-200 sm:text-lg">{article.paragraphs[0]}</p>
            {article.paragraphs.length > 2 ? (
              <Fold label="Full story">
                {article.paragraphs.slice(1).map((paragraph) => (
                  <p key={paragraph} className="text-base leading-8 text-zinc-200 sm:text-lg">
                    {paragraph}
                  </p>
                ))}
              </Fold>
            ) : (
              article.paragraphs.slice(1).map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-zinc-200 sm:text-lg">
                  {paragraph}
                </p>
              ))
            )}
          </div>
        ) : null}
        {article.sources && article.sources.length > 0 ? (
          <section className="mt-10 max-w-3xl">
            <h2 className="text-xs font-black uppercase tracking-[0.18em] text-zinc-500">Sources</h2>
            <ul className="mt-3 space-y-2">
              {article.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm leading-6 text-zinc-300 underline decoration-white/20 underline-offset-4 hover:text-pink-200"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <p className="mt-8 max-w-3xl text-sm leading-6 text-zinc-500">{UNOFFICIAL_DISCLAIMER}</p>
      </SimpleDetail>
    </PageShell>
  );
}
