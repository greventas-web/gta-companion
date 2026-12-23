import Link from "next/link";
import SimpleCard from "@/components/simple/SimpleCard";
import SupportCta from "@/components/support/SupportCta";
import { homeHubs } from "@/lib/simple/hubs";
import { assignCards } from "@/lib/media/assignCards.mjs";
import { longGuides } from "@/src/data/launch/long-guides";
import { START_HERE } from "./StartHere";

import FeaturedNewsV2 from "./FeaturedNewsV2";
import HolidaySpotlight from "./HolidaySpotlight";
import HomeHero from "./HomeHero";
import StartHere from "./StartHere";
import { HERO_RESERVED_IMAGES } from "./heroMedia";

const HUBS = [
  { href: "/guides", label: "All guides" },
  { href: "/missions", label: "Missions" },
  { href: "/guides/make-money-fast", label: "Money" },
  { href: "/weapons", label: "Weapons" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "/collectibles", label: "Collectibles" },
  { href: "/properties", label: "Properties" },
  { href: "/map", label: "Map" },
  { href: "/checklist", label: "Checklist" },
] as const;

const NEW_GUIDE_SLUGS = [
  "photo-studio",
  "fuel-and-gas",
  "nightlife-and-clubs",
  "car-washes",
  "electronics-and-headphones",
  "weather-and-sleep",
  "impound-lots",
  "where-to-eat",
  "beaches",
  "airports-and-no-fly",
  "payday-and-marked-bills",
  "quality-time",
];

const newGuides = NEW_GUIDE_SLUGS.map((slug) => longGuides.find((guide) => guide.slug === slug)).filter((guide) => guide != null);

export default function HomePageV2() {
  const filled = assignCards([
    ...newGuides.map((guide) => ({
      id: `new:${guide.path}`,
      title: guide.heading,
      kind: guide.kind,
      preferred: guide.image,
      imageAlt: guide.imageAlt,
      href: guide.path,
      line: guide.intro[0].split(". ")[0] + ".",
    })),
    ...START_HERE.map((item) => ({ id: `start:${item.href}`, title: item.title, kind: item.kind, preferred: item.image, imageAlt: item.imageAlt, href: item.href, line: item.line })),
    ...homeHubs.map((hub) => ({ id: `hub:${hub.href}`, title: hub.title, kind: hub.kind, preferred: hub.image, imageAlt: hub.imageAlt, href: hub.href, line: hub.line })),
  ], { reserved: [...HERO_RESERVED_IMAGES] });
  const byId = new Map(filled.map((card: { id: string }) => [card.id, card]));
  return (
    <main className="overflow-x-hidden bg-[#07070c] text-white">
      <HomeHero />

      <HolidaySpotlight />

      <nav aria-label="Guide hubs" className="mx-auto max-w-[1600px] px-6 pt-10 sm:px-10 lg:px-14">
        <h2 className="text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">Guide hubs</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-400">
          The main catalogs. Open one of these before you scroll the longer lists.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {HUBS.map((hub) => (
            <li key={hub.href}>
              <Link
                href={hub.href}
                className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-bold text-white hover:border-pink-400/50 hover:text-pink-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
              >
                {hub.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="mx-auto max-w-[1600px] px-6 pt-12 sm:px-10 lg:px-14">
        <h2 className="text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">New guides</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-400">
          Twelve pages for jobs the older guides only mentioned in passing. Each one says when a detail is still unconfirmed.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {newGuides.map((guide) => {
            const card = byId.get(`new:${guide.path}`) as { src?: string; alt?: string; line?: string } | undefined;
            return (
            <SimpleCard
              key={guide.path}
              href={guide.path}
              title={guide.heading}
              image={card?.src}
              imageAlt={card?.alt}
              line={card?.line}
              kind={guide.kind}
            />
            );
          })}
        </div>
      </section>

      <StartHere
        items={START_HERE.map((item) => {
          const card = byId.get(`start:${item.href}`) as { src?: string; alt?: string } | undefined;
          return { ...item, image: card?.src || item.image, imageAlt: card?.alt || item.imageAlt };
        })}
      />

      <section className="mx-auto max-w-[1600px] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <h2 className="mb-8 text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">Browse</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeHubs.map((hub) => {
            const card = byId.get(`hub:${hub.href}`) as { src?: string; alt?: string } | undefined;
            return (
            <SimpleCard
              key={hub.href}
              href={hub.href}
              title={hub.title}
              image={card?.src}
              imageAlt={card?.alt}
              line={hub.line}
              kind={hub.kind}
            />
            );
          })}
        </div>
      </section>

      <div className="px-6 sm:px-10 lg:px-14">
        <SupportCta placement="home" />
      </div>

      <FeaturedNewsV2 />
    </main>
  );
}
