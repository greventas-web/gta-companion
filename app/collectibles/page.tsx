import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import { UpdatedLine } from "@/components/simple/AnchorList";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { assignCards } from "@/lib/media/assignCards.mjs";
import shots from "@/lib/media/topic-shots.json";
import { collectibleGuides } from "@/src/data/launch/collectible-guides";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

export const metadata = pageMetadata(
  "GTA 6 collectibles",
  "GTA 6 collectibles: card sets, Cocaine Flamingos, stunt jumps, meditation spots, drone races, magazine tattoos and styles, luxury watches, Bret's Target Decks, BURG underwater labs, underwater discoveries, Kenton treasures, basketball hoops, classic car parts, bank jobs, meteorites, 1010 Murals, Peewees billboards, Kitty Litter labs, knife flights, base jumps, under the bridges, gang operations, Snapmatic animals, and WAiNK scans, with counts and trophies. Unofficial fan site."
);

const otherTypes = [
  {
    href: "/phone/waink",
    title: "WAiNK It scans",
    line: "Scan landmarks with your phone.",
    chips: [{ label: "Trophy", value: "100 scans" }],
  },
  {
    href: "/clothing",
    title: "Styles",
    line: "Hair, makeup, and outfits you find.",
  },
  {
    href: "/vehicles",
    title: "Vehicle discovery",
    line: "Log every new ride you find.",
    chips: [{ label: "Trophy", value: "100 vehicles" }],
  },
];

export default function Page() {
  const guides = shots.guides as Record<string, { src: string; alt: string; credit: string; fit: string }>;
  const cards = assignCards(
    collectibleGuides.map((guide) => ({
      id: guide.slug,
      title: guide.title,
      preferred: guides[guide.slug]?.src,
      fit: guides[guide.slug]?.fit,
      alt: guides[guide.slug]?.alt,
      line: guide.line,
      chips: guide.quick.slice(0, 2),
    }))
  );
  const guideSrcs = cards.map((card: { src?: string }) => card.src || "").filter(Boolean);
  const moreCards = assignCards(
    otherTypes.map((type) => ({ id: type.href, title: type.title, kind: "collectible", href: type.href, line: type.line })),
    { reserved: guideSrcs }
  );
  const moreSrcs = moreCards.map((card: { src?: string }) => card.src || "").filter(Boolean);
  const rangeCards = assignCards([{ id: "/shooting-ranges", title: "Shooting ranges", kind: "range" }], { reserved: [...guideSrcs, ...moreSrcs] });
  const quickReserved = [...guideSrcs, ...moreSrcs, ...rangeCards.map((card: { src?: string }) => card.src || "").filter(Boolean)];
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd("GTA 6 collectibles", "/collectibles", [
          ...collectibleGuides.map((guide) => ({ name: guide.title, url: `/collectibles/${guide.slug}` })),
          ...otherTypes.map((type) => ({ name: type.title, url: type.href })),
        ])}
      />
      <SimpleHero title="Collectibles" kind="collectible" image="/images/official/media/screenshots-places-leonida-keys-leonida-keys-01.webp" imageAlt="The Leonida Keys in daylight. Image: Rockstar Games" credit="Image: Rockstar Games" />
      <UpdatedLine />
      <section className="mt-6 max-w-3xl space-y-4">
        <p className="text-lg font-semibold leading-8 text-zinc-100">
          Leonida is packed with things to find, and most of them count toward 100% completion. The big ones are the collectible cards (480
          cards in 18 sets, of which 15 sets count for 100%) and the Cocaine Flamingos, where any 100 of the 125 count. Each guide below lists
          every item, where to look and the trophy it feeds.
        </p>
        <p className="text-base leading-8 text-zinc-200">
          You can&apos;t miss anything for good: every collectible can still be picked up after the story. Your progress shows in the pause
          menu under Progress, Collections, and you can tick items off on these pages as you find them. For the full checklist, including
          ranges, drone trials and robberies, see the{" "}
          <Link href="/guides/100-percent-completion" className="text-violet-200 underline underline-offset-4">100% completion guide</Link>.
        </p>
        <p className="text-base leading-8 text-zinc-200">
          Newer lists cover the{" "}
          <Link href="/collectibles/magazine-tattoos" className="text-violet-200 underline underline-offset-4">17 magazine tattoos</Link>,{" "}
          <Link href="/collectibles/magazine-styles" className="text-violet-200 underline underline-offset-4">Jason and Lucia magazine styles</Link>,{" "}
          <Link href="/collectibles/luxury-watches" className="text-violet-200 underline underline-offset-4">all 34 luxury watches</Link>,{" "}
          <Link href="/collectibles/target-decks" className="text-violet-200 underline underline-offset-4">Bret&apos;s 15 Target Decks</Link> and the{" "}
          <Link href="/collectibles/burg-underwater-labs" className="text-violet-200 underline underline-offset-4">five BURG underwater labs</Link>.
          Earlier this month: the{" "}
          <Link href="/collectibles/1010-murals" className="text-violet-200 underline underline-offset-4">five 1010 Murals</Link> that unlock the 1010 Cheetah,{" "}
          <Link href="/collectibles/peewees-billboards" className="text-violet-200 underline underline-offset-4">four Peewees billboards and the puzzle answer</Link>, and{" "}
          <Link href="/collectibles/kitty-litter-labs" className="text-violet-200 underline underline-offset-4">Tyrone&apos;s Kitty Litter labs</Link>.
          New on December 8: all{" "}
          <Link href="/collectibles/knife-flights" className="text-violet-200 underline underline-offset-4">40 knife flights</Link>, the{" "}
          <Link href="/collectibles/base-jumps" className="text-violet-200 underline underline-offset-4">25 base jumps</Link>,{" "}
          <Link href="/collectibles/under-the-bridges" className="text-violet-200 underline underline-offset-4">202 under-the-bridge flights</Link>, the{" "}
          <Link href="/collectibles/gang-operations" className="text-violet-200 underline underline-offset-4">gang operations</Link> and the{" "}
          <Link href="/collectibles/snapmatic-animals" className="text-violet-200 underline underline-offset-4">nine Snapmatic animals</Link>.
          New lists: all{" "}
          <Link href="/collectibles/underwater-discoveries" className="text-violet-200 underline underline-offset-4">33 underwater discoveries</Link>,{" "}
          <Link href="/collectibles/kenton-treasures" className="text-violet-200 underline underline-offset-4">Kenton&apos;s 7 treasure sets</Link>,{" "}
          <Link href="/collectibles/basketball-hoops" className="text-violet-200 underline underline-offset-4">100 basketball hoops</Link>,{" "}
          <Link href="/collectibles/classic-car-parts" className="text-violet-200 underline underline-offset-4">15 classic car parts</Link>,{" "}
          <Link href="/collectibles/bank-jobs" className="text-violet-200 underline underline-offset-4">small bank jobs</Link> and{" "}
          <Link href="/collectibles/meteorites" className="text-violet-200 underline underline-offset-4">meteorite fragments</Link>.
          For cash routes that use these lists, see{" "}
          <Link href="/guides/make-money-fast" className="text-violet-200 underline underline-offset-4">make money fast</Link>.
        </p>
      </section>

      <CardGrid heading="Collectible guides">
        {cards.map((card: { id: string; title: string; src?: string; alt?: string; line?: string; chips?: { label?: string; value: string }[] }) => (
          <SimpleCard
            key={card.id}
            href={`/collectibles/${card.id}`}
            title={card.title}
            image={card.src || undefined}
            imageAlt={card.alt}
            line={card.line}
            chips={card.chips}
            kind="collectible"
          />
        ))}
      </CardGrid>

      <CardGrid heading="More to find">
        {moreCards.map((card: { id: string; title?: string; src?: string; alt?: string; line?: string }) => (
          <SimpleCard key={card.id} href={card.id} title={card.title || ""} image={card.src} imageAlt={card.alt} line={card.line} kind="collectible" />
        ))}
      </CardGrid>

      <CardGrid heading="More">
        {rangeCards.map((card: { src?: string; alt?: string }) => (
          <SimpleCard key="ranges" href="/shooting-ranges" title="Shooting ranges" kind="range" chips={[{ value: "42 golds" }]} image={card.src} imageAlt={card.alt} />
        ))}
      </CardGrid>
      <QuickGuideGrid
        reserved={quickReserved}
        guides={quickGuideCards(["100-percent-completion", "flamingos", "collectible-cards", "stunt-jumps", "waink-scans", "1010-murals", "shipwrecks", "shooting-ranges", "meditation"])}
      />
    </PageShell>
  );
}
