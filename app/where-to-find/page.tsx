import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import { UpdatedLine } from "@/components/simple/AnchorList";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { imageForPin } from "@/lib/simple/pinImage";
import { imageForPath } from "@/lib/simple/placeImages";
import { whereToFindTopics, wherePlaces } from "@/src/data/launch/where-to-find";

const title = "GTA 6 Where to Find – Stores, Garages, Mod Shops (Map)";
const description =
  "Where to find things in GTA 6: clothing stores, gun stores, Pay ’n’ Spray, mod shops, garages, safehouses, and barbers, each linked to our Leonida map. Unofficial.";

export const metadata: Metadata = {
  ...pageMetadata(title, description),
  keywords: ["GTA 6 where to find", "GTA 6 locations", "GTA 6 store locations", "GTA 6 map locations"],
};

const more = [
  { href: "/ammu-nation-locations", label: "Ammu-Nation", image: undefined, imageAlt: undefined },
  {
    href: "/shooting-ranges",
    label: "Shooting ranges",
    image: "/images/where-to-find/shooting-ranges.webp",
    imageAlt: "An indoor shooting range with paper silhouette targets and ear protection on the bench",
  },
  {
    href: "/collectibles",
    label: "Collectibles",
    image: "/images/where-to-find/collectibles.webp",
    imageAlt: "A gold trophy, toy flamingo, model car, camera, playing cards, and a map on a wooden table",
  },
  { href: "/properties", label: "Properties", image: undefined, imageAlt: undefined },
];

function firstSentence(text: string) {
  const match = text.match(/^.+?[.!?](?=\s|$)/);
  return match ? match[0] : text;
}

export default function WhereToFindHubPage() {
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 where to find",
          "/where-to-find",
          whereToFindTopics.map((topic) => ({ name: topic.heading, url: `/where-to-find/${topic.slug}` }))
        )}
      />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Where to find" }]} />
      <div className="mt-6">
        <SimpleHero title="Where to find" kind="guide" image="/images/official/media/screenshots-places-vice-city-vice-city-09.webp" imageAlt="A Vice City street under an overpass. Image: Rockstar Games" credit="Image: Rockstar Games" />
      </div>
      <UpdatedLine />
      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        Where to buy, sell, fix or eat in Leonida. Each topic lists every place we could confirm, grouped by area, with a link to its pin on
        our map. The short answers below are the quickest version; open a topic for the full list.
      </p>

      <CardGrid>
        {whereToFindTopics.map((topic) => {
          const places = wherePlaces(topic);
          const image = imageForPath(`/where-to-find/${topic.slug}`) ?? imageForPin(topic.mapPin);
          return (
            <SimpleCard
              key={topic.slug}
              href={`/where-to-find/${topic.slug}`}
              title={topic.label}
              image={image.src}
              imageAlt={image.alt}
              chips={[{ value: `${places.length} places` }]}
            />
          );
        })}
        {more.map((link) => {
          const image = imageForPath(link.href);
          return (
            <SimpleCard
              key={link.href}
              href={link.href}
              title={link.label}
              image={link.image ?? image?.src}
              imageAlt={link.imageAlt ?? image?.alt}
            />
          );
        })}
      </CardGrid>
      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl">Quick answers</h2>
        <dl className="mt-5 space-y-4">
          {whereToFindTopics.map((topic) => (
            <div key={topic.slug}>
              <dt className="font-black text-white">
                <Link href={`/where-to-find/${topic.slug}`} className="hover:text-pink-200">
                  {topic.label}
                </Link>
              </dt>
              <dd className="mt-1 text-[15px] leading-7 text-zinc-300">{firstSentence(topic.answer)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </PageShell>
  );
}
