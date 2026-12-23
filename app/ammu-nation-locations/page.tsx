import type { Metadata } from "next";

import FaqSection, { faqPageJsonLd, type FaqItem } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import { UpdatedLine } from "@/components/simple/AnchorList";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import { launchMetadata } from "@/lib/launch";
import { getStaticPins } from "@/lib/map/catalog";
import { itemListJsonLd } from "@/lib/seo";
import { AMMU_COUNTIES, ammuPinIds, ammuStores } from "@/lib/simple/ammu";
import { imageForPin } from "@/lib/simple/pinImage";
import { imageForPath } from "@/lib/simple/placeImages";

const title = "GTA 6 Ammu-Nation Locations – All 24 Stores";
const description =
  "Unofficial GTA 6 Ammu-Nation map: all 24 gun stores by county, with each store's stock tier (Limited, Standard, Hunting, Expanded) and map links.";

export const metadata: Metadata = {
  ...launchMetadata(title, description),
  keywords: ["GTA 6 Ammu-Nation locations", "GTA 6 gun stores", "GTA 6 Ammu-Nation", "GTA VI Ammu-Nation"],
};

/** Answers already checked for the weapons guide (batch 2) and the store notes (PowerPyx, DayOne). */
const faqs: FaqItem[] = [
  { question: "How many Ammu-Nation stores are in GTA 6?", answer: `${ammuStores.length}, spread over Mariana, Vice-Dale, Kelly, Leonard and Lummox counties. Names and stock tiers agree in PowerPyx and DayOne.` },
  { question: "Can you sell guns in GTA 6?", answer: "No. Neither Ammu-Nation nor fences buy weapons. Store spare long guns in your car's trunk or an Ammu-Nation locker." },
  { question: "How much is body armor in GTA 6?", answer: "$250 at Ammu-Nation, shown as $225 at Chuck's Tackle & Shot while the early discount is on. Switch it on from the item wheel." },
];

/** Fails the build if a map link does not use a real /map pin id. */
function checkAmmuPins() {
  const known = new Set(getStaticPins().map((pin) => pin.id));
  const missing = ammuPinIds.filter((id) => !id.startsWith("confirmed:") || !known.has(id));
  if (missing.length > 0) {
    throw new Error(`ammu-nation-locations points at unknown map pins: ${missing.join(", ")}`);
  }
}

export default function AmmuNationLocationsPage() {
  checkAmmuPins();

  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 Ammu-Nation locations",
          "/ammu-nation-locations",
          ammuStores.map((store) => ({ name: store.name, url: `/ammu-nation-locations/${store.slug}` }))
        )}
      />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <SimpleHero
        title="Ammu-Nation"
        kind="gunstore"
        image="/images/challenges/challenge-well-armed.webp"
        imageAlt="A gun-shop wall of rifles above a glass counter of pistols and ammunition"
      />
      <UpdatedLine />
      <section className="mt-6 max-w-3xl space-y-4">
        <p className="text-lg font-semibold leading-8 text-zinc-100">
          There are {ammuStores.length} Ammu-Nation gun stores in Leonida, listed here by county. They don&apos;t all sell the same things:
          hover a store&apos;s icon on the in-game map and it shows a stock tier of Limited, Standard, Hunting or Expanded.
        </p>
        <p className="text-base leading-8 text-zinc-200">
          Expanded stores carry the widest range, including sniper rifles, grenade launchers and rocket launchers, so they are the ones to
          drive to for heavy weapons. Many branches also sell clothing and have a weapon locker, and some sell fishing
          gear. Body armor is $250, and guns can&apos;t be sold back, so pick what you buy with care.
        </p>
      </section>
      {AMMU_COUNTIES.map((county) => {
        const list = ammuStores.filter((store) => store.county === county);
        return (
          <CardGrid key={county} heading={county} count={list.length} dense>
            {list.map((store) => (
              <SimpleCard
                key={store.slug}
                href={`/ammu-nation-locations/${store.slug}`}
                title={store.name}
                image={imageForPath(`/ammu-nation-locations/${store.slug}`)?.src ?? (store.exactPin ? imageForPin(store.pin).src : undefined)}
                eyebrow={store.area}
                chips={[{ value: store.inventory }]}
                mapPin={store.pin}
                small
              />
            ))}
          </CardGrid>
        );
      })}
      <FaqSection faqs={faqs} />
    </PageShell>
  );
}
