import type { Metadata } from "next";
import Link from "next/link";

import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import FaqSection, { faqPageJsonLd, type FaqItem } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import { UpdatedLine } from "@/components/simple/AnchorList";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, QuickFacts, SimpleHero, TrackProgress } from "@/components/simple/SimpleCard";
import { launchMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { quickGuideCards } from "@/src/data/launch/quick-guides";
import { trophyPhoto } from "@/lib/images/siteFallbacks";
import { TROPHY_COUNTS, trophies } from "@/src/data/trophies";
import type { TrophyGrade } from "@/types/trophy";

const title = "GTA 6 Trophies List";
const description = `Unofficial GTA 6 trophies list: ${TROPHY_COUNTS.total} trophies and achievements, with the platinum. Tick them off as you go. Hidden story trophies stay hidden.`;

export const metadata: Metadata = {
  ...launchMetadata(title, description),
  keywords: ["GTA 6 trophies list", "GTA 6 trophy list", "GTA 6 achievements", "GTA 6 platinum", "GTA VI trophies"],
};

const GRADES: { grade: TrophyGrade; label: string }[] = [
  { grade: "platinum", label: "Platinum" },
  { grade: "gold", label: "Gold" },
  { grade: "silver", label: "Silver" },
  { grade: "bronze", label: "Bronze" },
];

const trackId = (slug: string) => `trophy:${slug}`;

/** Same answers as the 100% completion guide (batch 4 fact check). */
const faqs: FaqItem[] = [
  { question: "How many trophies are in GTA 6?", answer: "55 including the platinum, and 28 of them are hidden." },
  { question: "Can you miss anything for 100%?", answer: "No. Everything on the checklist can still be done after the story." },
  { question: "Do cheats turn off trophies?", answer: "Yes. Entering a cheat turns off trophies, achievements and saving for the rest of that session." },
];

const groups = [
  ...GRADES.map(({ grade, label }) => ({ label, list: trophies.filter((trophy) => trophy.psGrade === grade) })),
  { label: "Other", list: trophies.filter((trophy) => !trophy.psGrade) },
].filter((group) => group.list.length > 0);

export default function TrophiesPage() {
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 trophies list",
          "/trophies",
          trophies.map((trophy) => ({ name: trophy.name, url: `/trophies/${trophy.slug}` }))
        )}
      />
      <SimpleHero title="Trophies" kind="trophy" image="/images/official/frames/parachuting.webp" imageAlt="A parachute over Vice City in daylight. Image: Rockstar Games" credit="Image: Rockstar Games">
        <TrackProgress ids={trophies.map((trophy) => trackId(trophy.slug))} />
      </SimpleHero>
      <UpdatedLine />
      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        GTA 6 has {TROPHY_COUNTS.total} trophies, platinum included, and {TROPHY_COUNTS.hidden} of them are hidden story trophies. We only
        list the ones you can see without spoilers. The same list counts as achievements on Xbox. None of the trophies listed here is marked missable,
        and you can tick trophies off here as you earn them. Your ticks stay in this browser.
      </p>
      <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
        One warning before you hunt: using any cheat turns off trophies and saving for the rest of that session, so earn the cheat-related
        trophies in a clean session. Our{" "}
        <Link href="/guides/100-percent-completion" className="text-violet-200 underline underline-offset-4">100% completion guide</Link> covers
        the collectibles, ranges and activities that most of these trophies need.
      </p>
      <JsonLd data={faqPageJsonLd(faqs)} />
      <QuickFacts
        facts={[
          { label: "Total", value: `${TROPHY_COUNTS.total}` },
          { label: "Shown here", value: `${trophies.length}` },
          { label: "Hidden (spoilers)", value: `${TROPHY_COUNTS.hidden}` },
          { label: "Missable", value: `${trophies.filter((trophy) => trophy.missable).length}` },
        ]}
      />
      {groups.map((group) => (
        <CardGrid
          key={group.label}
          heading={group.label}
          count={group.list.length}
          trackIds={group.list.map((trophy) => trackId(trophy.slug))}
          dense
        >
          {group.list.map((trophy) => (
            <SimpleCard
              key={trophy.slug}
              href={`/trophies/${trophy.slug}`}
              title={trophy.name}
              image={trophyPhoto(trophy.slug, trophy.name).src}
              imageAlt={trophyPhoto(trophy.slug, trophy.name).alt}
              line={trophy.description}
              chips={trophy.missable ? [{ value: "Missable" }] : undefined}
              trackId={trackId(trophy.slug)}
              mapPin={trophy.mapPinId}
              small
            />
          ))}
        </CardGrid>
      ))}
      <FaqSection faqs={faqs} />
      <QuickGuideGrid guides={quickGuideCards(["trophies", "stunt-jumps", "flamingos", "shooting-ranges", "collectible-cards", "waink-scans", "meditation"])} />
    </PageShell>
  );
}
