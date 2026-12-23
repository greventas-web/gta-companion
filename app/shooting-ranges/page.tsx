import type { Metadata } from "next";

import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import FaqSection, { faqPageJsonLd } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import { UpdatedLine } from "@/components/simple/AnchorList";
import { hubArticleJsonLd, hubBreadcrumbJsonLd } from "@/lib/article-jsonld";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, QuickFacts, SimpleHero } from "@/components/simple/SimpleCard";
import { pageMetadata } from "@/lib/launch";
import { getStaticPins } from "@/lib/map/catalog";
import { itemListJsonLd } from "@/lib/seo";
import {
  courseTrackId,
  rangePrices,
  shootingRangeCheats,
  shootingRangeFaqs,
  shootingRangeQuickFacts,
  shootingRanges,
} from "@/src/data/launch/shooting-ranges";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

const title = "GTA 6 Shooting Ranges – Griffin and Rodgers Ranch";
const description =
  "GTA 6 shooting ranges: Griffin in north-west Vice City and Rodgers Ranch in north-east Port Gellhorn, all 12 courses, the $5 waiver pass, and The Shootist trophy. Unofficial.";

export const metadata: Metadata = {
  ...pageMetadata(title, description),
  keywords: [
    "GTA 6 shooting range",
    "GTA 6 shooting ranges",
    "Griffin Shooting Range",
    "Rodgers Ranch shooting range",
    "GTA 6 The Shootist",
  ],
};

function checkRangePins() {
  const known = new Set(getStaticPins().map((pin) => pin.id));
  const missing = shootingRanges.map((range) => range.areaPin).filter((id) => !known.has(id));
  if (missing.length > 0) {
    throw new Error(`shooting-ranges points at unknown map pins: ${missing.join(", ")}`);
  }
}

export default function ShootingRangesPage() {
  checkRangePins();

  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 shooting ranges",
          "/shooting-ranges",
          shootingRanges.map((range) => ({ name: range.name, url: `/shooting-ranges#${range.slug}` }))
        )}
      />
      <JsonLd data={hubArticleJsonLd({ title, description, path: "/shooting-ranges" })} />
      <JsonLd data={faqPageJsonLd(shootingRangeFaqs)} />
      <JsonLd data={hubBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shooting ranges", path: "/shooting-ranges" }])} />
      <SimpleHero title="Shooting ranges" kind="range" image="/images/official/media/screenshots-places-grassrivers-grassrivers-03.webp" imageAlt="An airboat on the Grassrivers. Image: Rockstar Games" credit="Image: Rockstar Games" />
      <UpdatedLine />
      <section className="mt-6 max-w-3xl space-y-4">
        <p className="text-lg font-semibold leading-8 text-zinc-100">
          GTA 6 has two shooting ranges with six courses each. Griffin Shooting Range in north-west Vice City runs timed courses that you move
          through, while Rodgers Ranch &amp; Shooting Range in north-east Port Gellhorn is about standing still and scoring points.
        </p>
        <p className="text-base leading-8 text-zinc-200">
          Both work the same way to start. Talk to the clerk, buy the $5 waiver pass and the courses show up on your map. If you don&apos;t have the
          right gun for a course you can rent one for $10. Every run also raises your Focus stat, so the ranges are worth a visit even if you
          don&apos;t care about medals.
        </p>
      </section>
      <QuickFacts facts={shootingRangeQuickFacts} />

      <CardGrid heading="The ranges">
        {shootingRanges.map((range) => (
          <SimpleCard
            key={range.slug}
            title={range.name}
            image={range.image ?? "/images/where-to-find/shooting-ranges.webp"}
            eyebrow={range.area}
            line={range.line}
            price="$5"
            mapPin={range.areaPin}
            chips={[
              { value: `${range.courses.length} courses` },
              { value: `${range.goldMedals} golds` },
            ]}
          />
        ))}
      </CardGrid>

      <QuickFacts heading="Prices" facts={rangePrices} />

      {shootingRanges.map((range) => (
        <section key={range.slug} id={range.slug} className="mt-12 max-w-3xl scroll-mt-24">
          <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl">{range.name}</h2>
          <p className="mt-1 text-sm font-bold text-violet-200">
            {range.area} · {range.style} · {range.goldMedals} gold medals
          </p>
          <p className="mt-3 text-base leading-8 text-zinc-200">{range.summary}</p>
        </section>
      ))}

      <QuickFacts heading="Cheats from range medals (after the story)" wide facts={shootingRangeCheats} />

      {shootingRanges.map((range) => (
        <CardGrid
          key={range.slug}
          heading={range.name}
          dense
          trackIds={range.courses.map((course) => courseTrackId(range.slug, course.name))}
        >
          {range.courses.map((course) => (
            <SimpleCard
              key={course.name}
              title={course.name}
              image="/images/where-to-find/shooting-ranges.webp"
              imageAlt="An indoor shooting range with paper targets, a bench, and ear protection"
              eyebrow={range.name}
              chips={[{ value: `${course.goldMedals} golds` }]}
              small
              trackId={courseTrackId(range.slug, course.name)}
            />
          ))}
        </CardGrid>
      ))}
      <FaqSection faqs={shootingRangeFaqs} />

      <QuickGuideGrid guides={quickGuideCards(["shooting-ranges", "aim-assist", "focus", "trophies"])} />
    </PageShell>
  );
}
