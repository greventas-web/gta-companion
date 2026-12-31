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
  "Unofficial GTA 6 news since launch: day-one sales, PlayStation figures, and Rockstar's patches through 1.003.001. Not affiliated with Rockstar Games.",
  "/images/official/media/screenshots-places-vice-city-vice-city-08.webp",
  "Vice City at night, with the Ferris wheel and skyline. Image: Rockstar Games",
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
      <SimpleHero title="News" kind="news" image="/images/official/media/screenshots-places-vice-city-vice-city-08.webp" imageAlt="Vice City at night, with the Ferris wheel and skyline. Image: Rockstar Games" credit="Image: Rockstar Games" />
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
          { label: "Latest notes", value: "1.003.001, December 8" },
          { label: "PC and online", value: "No date announced" },
        ]}
      />
      <details className="mt-4 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
        <summary className="cursor-pointer text-sm font-bold text-pink-200">What those numbers mean</summary>
        <div className="mt-3 space-y-3 text-base leading-7 text-zinc-300">
          <p>
            Take-Two&apos;s $3.79 billion is a company estimate of day-one retail sales through the end of November 19, and the 32.5 million is units sold before release on every platform. Sony&apos;s 39 million is unique PlayStation 5 players from November 19 through November 22, who logged 683 million hours. Do not add the two counts together.
          </p>
          <p>
            Rockstar has shipped three bug-fix patches and, in the notes, no new missions or modes. The November 23 update is version 01.002.002 on PS5: crashes, weather that would not change, autosave, story phone calls, a wanted level that would not clear, the gym deadlift, and fence bags a partner would not hand over. On November 30, Title Update 930.087.001 fixed progress blockers, weather, the Chapter 2 clock, crashes, and impound alarms that were not sounding. VICE says PlayStation shows that update as 1.003.000. On December 8, Rockstar Support posted another Title Update: PS5 shows it as 1.003.001 and Xbox as 1.0.3.1. Rockstar has not announced a PC version or an online mode.
          </p>
          <p>
            The practical write-up is the{" "}
            <Link href="/guides/since-launch" className="text-pink-200 underline decoration-white/20 underline-offset-4">
              since-launch guide
            </Link>
            . Current version numbers and mission blockers are on the{" "}
            <Link href="/patch-notes" className="text-pink-200 underline decoration-white/20 underline-offset-4">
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
