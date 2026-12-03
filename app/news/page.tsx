import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import { news } from "@/data/news";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { UNOFFICIAL_DISCLAIMER } from "@/lib/site";
import { shortDate } from "@/lib/simple/text";

export const metadata = pageMetadata(
  "GTA 6 news",
  "Unofficial GTA 6 news since launch: day-one sales, PlayStation figures, and Rockstar's two patches. Not affiliated with Rockstar Games."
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
      <SimpleHero title="News" />
      <section className="mx-auto mt-8 max-w-3xl space-y-4">
        <p className="text-lg leading-8 text-zinc-200">
          Grand Theft Auto VI has been out since November 19, 2026, on PlayStation 5 and Xbox Series X|S. This page keeps the dated reports: what Take-Two, Sony, and Rockstar have published, then the earlier trailers and Newswire posts.
        </p>
        <p className="text-base leading-8 text-zinc-300">
          On November 20, Take-Two said day-one retail sales reached $3.79 billion, from company estimates through the end of November 19, and that 32.5 million units had sold before release. On November 23, PlayStation said more than 39 million unique PS5 players started the game between November 19 and November 22 and logged 683 million hours. Those counts are not the same thing. One is copies, across every platform, before release. The other is PlayStation accounts over four days. They should not be added together.
        </p>
        <p className="text-base leading-8 text-zinc-300">
          Rockstar has shipped two patches and, in the notes, no new missions or modes. The November 23 update is version 01.002.002 on PS5. It covers crashes, weather that would not change, autosave, story phone calls, a wanted level that would not clear, the gym deadlift, and partners who would not hand over fence bags. On November 30, Title Update 930.087.001 fixed progress blockers across the chapters, weather and the Chapter 2 clock, crashes, and a long list of smaller bugs, including impound alarms that were not sounding. PlayStation shows that update as version 1.003.000, according to VICE. Rockstar has not announced a PC version or an online mode.
        </p>
        <p className="text-sm leading-6 text-zinc-500">
          The practical write-up, with the caveats on download sizes and mission names, is the{" "}
          <Link href="/guides/since-launch" className="text-zinc-300 underline decoration-white/20 underline-offset-4 hover:text-pink-200">
            since-launch guide
          </Link>
          . {UNOFFICIAL_DISCLAIMER}
        </p>
      </section>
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
