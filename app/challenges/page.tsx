import type { Metadata } from "next";

import FaqSection, { faqPageJsonLd } from "@/components/intent/FaqSection";
import { UpdatedLine } from "@/components/simple/AnchorList";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, QuickFacts, SimpleHero, TrackProgress } from "@/components/simple/SimpleCard";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import {
  challengeCategories,
  challengeFaqs,
  challengeQuick,
  challenges,
  challengeTrackId,
} from "@/src/data/launch/challenges";

const title = "GTA 6 Challenges List – All 80 Challenges";
const description =
  "All 80 GTA 6 challenges in 8 groups, with what each one asks. Tick them off as you go. 50 unlock One Last Thing, 70 count for 100%. Unofficial.";

export const metadata: Metadata = {
  ...pageMetadata(title, description),
  keywords: ["GTA 6 challenges", "GTA 6 challenges list", "GTA 6 One Last Thing", "GTA 6 all challenges", "GTA VI challenges"],
};

export default function ChallengesPage() {
  const allIds = challenges.map((challenge) => challengeTrackId(challenge.slug));

  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 challenges",
          "/challenges",
          challenges.map((challenge) => ({ name: challenge.name, url: `/challenges/${challenge.slug}` }))
        )}
      />
      <JsonLd data={faqPageJsonLd(challengeFaqs)} />
      <SimpleHero title="Challenges" kind="challenge" image="/images/official/media/screenshots-places-vice-city-vice-city-10.webp" imageAlt="Vice City waterfront towers in daylight. Image: Rockstar Games" credit="Image: Rockstar Games">
        <TrackProgress ids={allIds} />
      </SimpleHero>

      <UpdatedLine />
      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        GTA 6 has 80 challenges in 8 groups of 10, all open from the start. Any 50 unlock the One Last Thing trophy and any 70 count for 100%,
        so you can skip the ten you like least. Each card below says what the challenge asks. Tick them off here as you go; your ticks stay in
        this browser.
      </p>

      <QuickFacts facts={challengeQuick} />

      {challengeCategories.map((category) => {
        const list = challenges.filter((challenge) => challenge.category === category.slug);
        return (
          <CardGrid
            key={category.slug}
            id={category.slug}
            heading={category.name}
            dense
            trackIds={list.map((challenge) => challengeTrackId(challenge.slug))}
          >
            {list.map((challenge) => (
              <SimpleCard
                key={challenge.slug}
                href={`/challenges/${challenge.slug}`}
                title={challenge.name}
                image={challenge.image}
                imageAlt={challenge.imageAlt}
                line={challenge.goal}
                small
                trackId={challengeTrackId(challenge.slug)}
              />
            ))}
          </CardGrid>
        );
      })}
      <FaqSection faqs={challengeFaqs} />
    </PageShell>
  );
}
