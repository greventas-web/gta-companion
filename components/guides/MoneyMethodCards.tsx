import Image from "next/image";
import Link from "next/link";

import { landscapeFitClass } from "@/lib/images/fit";

const METHODS = [
  {
    href: "/collectibles/bank-jobs",
    mapHref: "/map?category=banks",
    title: "Small bank jobs",
    line: "14 small banks after Credit Check, with take ranges and map pins.",
    image: "/images/footage/brands/fleeca.webp",
    imageAlt: "A Fleeca bank branch in Vice City",
  },
  {
    href: "/guides/best-cars",
    mapHref: "/map?category=standouts",
    title: "Rare car flips",
    line: "Steal a high Speed car, scan it, then sell to Moses, Pay 'n' Spray or Randy.",
    image: "/images/showroom/vehicles/truffade-thrax.webp",
    imageAlt: "Truffade Thrax on a sunlit Vice City coastal road",
  },
  {
    href: "/collectibles/kenton-treasures",
    mapHref: "/map?category=treasures",
    title: "Kenton treasures",
    line: "Seven dive sets and 41 relics. Laura's salvage sales paid five figures.",
    image: "/images/footage/money-methods/kenton-treasure-diving.webp",
    imageAlt: "A diver opening a chest on the sea floor",
  },
  {
    href: "/collectibles/underwater-discoveries",
    mapHref: "/map?category=underwater",
    title: "Underwater discoveries",
    line: "All 33 dive sites, including the five BURG labs and the 80085 safe.",
    image: "/images/official/media/screenshots-places-leonida-keys-leonida-keys-04.webp",
    imageAlt: "Scuba divers off the Leonida Keys. Image: Rockstar Games",
  },
  {
    href: "/guides/heists-and-robberies",
    mapHref: "/map",
    title: "Heists and robberies",
    line: "Stores, jewelry, hideouts, payday loans, ATMs and armored trucks.",
    image: "/images/footage/jewelry-stores-and-pawn-shops/joyeria-empenos.webp",
    imageAlt: "A plaza pawn shop with a Joyeria Empenos banner",
  },
  {
    href: "/collectibles",
    mapHref: "/map",
    title: "Collectibles that pay",
    line: "Watches, cards, SCOOP containers and other finds you can sell or keep.",
    image: "/images/official/media/screenshots-places-leonida-keys-leonida-keys-01.webp",
    imageAlt: "The Leonida Keys in daylight. Image: Rockstar Games",
  },
] as const;

export default function MoneyMethodCards() {
  return (
    <section id="fast-methods" className="mt-12 scroll-mt-28">
      <h2 className="border-l-2 border-pink-400 pl-4 text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">
        Fast money routes
      </h2>
      <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200 sm:text-lg">
        These six routes cover the searches players actually run: bank jobs, car flips, treasures, dives, heists and
        collectibles. Each card opens the guide, then the matching map layer.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {METHODS.map((method) => (
          <li key={method.href} className="overflow-hidden rounded-[24px] border border-white/10 bg-[#08080A]">
            <Link href={method.href} className="block">
              <div className="relative aspect-video bg-black">
                <Image
                  src={method.image}
                  alt={method.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`${landscapeFitClass(method.image)} opacity-100`}
                />
              </div>
            </Link>
            <div className="p-4">
              <h3 className="text-lg font-black text-white">
                <Link href={method.href} className="hover:text-pink-200">
                  {method.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-300">{method.line}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={method.href}
                  className="inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-4 text-sm font-bold text-white"
                >
                  Open guide
                </Link>
                <Link
                  href={method.mapHref}
                  className="inline-flex min-h-11 items-center rounded-full border border-violet-400/40 bg-violet-500/15 px-4 text-sm font-semibold text-violet-100"
                >
                  Open map
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm font-semibold text-zinc-400">
        Collectible lists also live at{" "}
        <Link href="/guides/collectibles" className="text-pink-300 underline underline-offset-4">
          /guides/collectibles
        </Link>
        , which opens the collectibles hub.
      </p>
    </section>
  );
}
