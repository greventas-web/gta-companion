import FaqSection, { faqPageJsonLd, type FaqItem } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import { UpdatedLine } from "@/components/simple/AnchorList";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import TrailerStrip from "@/components/media/TrailerStrip";
import { properties } from "@/data/properties";
import { trailerFrames } from "@/lib/media/trailerCatalog";
import { pageMetadata } from "@/lib/launch";
import { photoFirst } from "@/lib/simple/photoFirst";
import { staticMapHref } from "@/lib/map/catalog";
import { itemListJsonLd } from "@/lib/seo";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

export const metadata = pageMetadata(
  "GTA 6 properties – garages, prices and hideouts",
  "Unofficial GTA 6 properties: all 8 garages for sale with prices, story and edition garages, and the hideouts, with map links."
);

/** Same answers as the properties and garages guide (batch 2 fact check). */
const faqs: FaqItem[] = [
  { question: "Can you buy a house in GTA 6?", answer: "No. Safehouses come with the story: Jason's house in Key Lento, the Starlet Motel in Port Gellhorn and an apartment in Bayside in Chapter 3." },
  { question: "How do you buy a garage in GTA 6?", answer: "Finish Daily Driver in Chapter 2. It adds the Vice City Real Estate app to your phone, where all eight garages are listed." },
  { question: "What is the cheapest garage in GTA 6?", answer: "Mitchell Auto Center in Kelly County: $5,000, or $4,000 with BuckMe Gold." },
  { question: "Can you buy businesses in GTA 6?", answer: "No. There are no businesses or properties that earn money. The only thing you can buy is garages." },
];

const items = properties;
const groupDefs: { name: string; match: (type: string) => boolean }[] = [
  { name: "Garages for sale", match: (type) => type === "Garage for sale" },
  { name: "Story and edition garages", match: (type) => type === "Story garage" || type === "Garage" },
  { name: "Hideouts", match: (type) => type === "Hideout" },
];
const groups = photoFirst(
  groupDefs
    .map((group) => ({
      name: group.name,
      list: photoFirst(
        items.filter((item) => group.match(item.type)),
        (item) => Boolean(item.image)
      ),
    }))
    .filter((group) => group.list.length > 0),
  (group) => group.list.some((item) => Boolean(item.image))
);

export default function PropertiesPage() {
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          'GTA 6 properties',
          "/properties",
          items.map((item) => ({ name: item.name, url: `/properties/${item.slug}` }))
        )}
      />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <SimpleHero title="Properties" kind="property" />
      <TrailerStrip frames={trailerFrames("/properties")} heading="Interiors" />
      <UpdatedLine />
      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        You can&apos;t buy a house. Safehouses come with the story, and the eight garages are what you can buy.
      </p>
      <details className="mt-4 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
        <summary className="cursor-pointer text-sm font-bold text-pink-200">Prices and when they unlock</summary>
        <p className="mt-3 text-base leading-7 text-zinc-300">
          Jason&apos;s house in Key Lento, the Starlet Motel in Port Gellhorn and an apartment in Bayside in Chapter 3 are story safehouses. Garages open after Daily Driver in Chapter 2, which adds the Vice City Real Estate app. The cheapest is Mitchell Auto Center in Kelly County at $5,000, or $4,000 with BuckMe Gold. Buying all eight is the Little Boxes trophy. There are no businesses that earn money. Prices and what each garage holds are in the{" "}
          <Link href="/guides/properties-and-garages" className="text-pink-200 underline decoration-white/20 underline-offset-4">properties and garages guide</Link>.
        </p>
      </details>
      {groups.map((group) => {
        const photoCards = group.name !== "Hideouts";
        return (
        <CardGrid key={group.name} heading={groups.length > 1 ? group.name : undefined} count={group.list.length} dense={!photoCards}>
          {group.list.map((item) => (
            <SimpleCard
              key={item.slug}
              href={`/properties/${item.slug}`}
              title={item.name}
              image={item.image}
              imageAlt={item.imageAlt}
              eyebrow={item.type}
              line={item.area.toLowerCase().includes(item.region.toLowerCase()) ? item.area : `${item.area} · ${item.region}`}
              price={item.price}
              mapHref={staticMapHref("property", item.slug) ?? (item.map.kind === "area" ? `/map?pin=${encodeURIComponent(item.map.pinId)}` : undefined)}
              small={!photoCards}
              aspect={photoCards ? "video" : undefined}
            />
          ))}
        </CardGrid>
        );
      })}
      <FaqSection faqs={faqs} />
      <QuickGuideGrid guides={quickGuideCards(["buy-a-house", "fix-railing", "register-car", "garage-codes", "la-perle-garage", "feng-shui", "pet-snake", "jasons-stash", "skip-time", "just-a-scratch"])} />
    </PageShell>
  );
}
