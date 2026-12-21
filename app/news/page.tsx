import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, QuickFacts, SimpleHero } from "@/components/simple/SimpleCard";
import { news } from "@/data/news";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { UNOFFICIAL_DISCLAIMER } from "@/lib/site";
import { shortDate } from "@/lib/simple/text";

export const metadata = pageMetadata(
  "GTA 6 news",
  "Unofficial GTA 6 news since launch: day-one sales, PlayStation figures, and Rockstar's three updates through December 8. Not affiliated with Rockstar Games."
);

export default function NewsPage() {
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 news",
          "/news",
          news.map((article) => ({ name: article.title, url: `/news/${article.slug}` }))
        )}
      />
      <SimpleHero title="News" kind="news" />
      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        Out since November 19, 2026 on PlayStation 5 and Xbox Series X|S. The cards below are what Take-Two, Sony and Rockstar have published, then the earlier trailers.
      </p>
      <QuickFacts
        wide
        facts={[
          { label: "Day-one sales", value: "$3.79 billion, Take-Two estimate" },
          { label: "Units before release", value: "32.5 million" },
          { label: "PS5 players, 4 days", value: "39 million+" },
          { label: "Hours on PS5", value: "683 million" },
          { label: "Latest update", value: "1.003.001 on PS5, Dec 8" },
          { label: "PC and online", value: "No date announced" },
        ]}
      />
      <details className="mt-4 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
        <summary className="cursor-pointer text-sm font-bold text-pink-200">What those numbers mean</summary>
        <div className="mt-3 space-y-3 text-base leading-7 text-zinc-300">
          <p>
            Take-Two&apos;s $3.79 billion is a company estimate of day-one retail sales through the end of November 19. The 32.5 million is units sold before release. Sony&apos;s 39 million is unique PlayStation 5 players from November 19 through November 22. Do not add those two counts together.
          </p>
          <p>
            Rockstar has shipped three updates, and none of the notes add a mission or a mode. The latest, on December 8, shows as 1.003.001 on PS5 and 1.0.3.1 on Xbox. It fixes story blockers, including Fully Catered appearing twice, plus autosaves and getting stuck in Joey&apos;s Mod Shop. Rockstar&apos;s support article is still headed Title Update 930.087.001, with a section for each date. No PC version or online mode has been announced.
          </p>
          <p>
            The practical write-up is the{" "}
            <Link href="/guides/since-launch" className="text-pink-200 underline decoration-white/20 underline-offset-4">
              since-launch guide
            </Link>
            . Current version numbers and mission blockers are on the{" "}
            <Link href="/guides/patch-notes" className="text-pink-200 underline decoration-white/20 underline-offset-4">
              patch notes tracker
            </Link>
            . {UNOFFICIAL_DISCLAIMER}
          </p>
        </div>
      </details>
      <CardGrid count={news.length}>
        {news.map((article) => (
          <SimpleCard
            key={article.slug}
            href={`/news/${article.slug}`}
            title={article.title}
            image={article.image}
            imageAlt={article.imageAlt}
            tag={article.category}
            eyebrow={shortDate(article.date)}
            kind="news"
          />
        ))}
      </CardGrid>
    </PageShell>
  );
}
