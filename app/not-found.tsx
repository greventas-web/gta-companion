import Link from "next/link";

import SimpleCard from "@/components/simple/SimpleCard";

const popular = [
  { href: "/map", title: "Map", line: "Pins for shops, safes and collectibles", kind: "location" },
  { href: "/guides", title: "Guides", line: "Short how-tos for common questions", kind: "guide" },
  { href: "/missions", title: "Missions", line: "Story missions in order", kind: "mission" },
  { href: "/guides/make-money-fast", title: "Make money", line: "Cash by chapter", kind: "money" },
  { href: "/cheats", title: "Cheats", line: "All 61 codes", kind: "cheat" },
  { href: "/vehicles", title: "Vehicles", line: "Cars, bikes, boats and aircraft", kind: "vehicle" },
  { href: "/weapons", title: "Weapons", line: "Prices and where to buy", kind: "weapon" },
  { href: "/where-to-find", title: "Where to find", line: "Shops, garages and barbers", kind: "store" },
  { href: "/collectibles", title: "Collectibles", line: "Cards, flamingos, stunt jumps", kind: "collectible" },
  { href: "/search", title: "Search", line: "Look for a page by name", kind: "guide" },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#040404] px-6 py-24 text-white">
      <div className="mx-auto w-full max-w-[1100px]">
        <div className="text-center">
          <div className="text-[96px] font-black leading-none text-pink-500 sm:text-[140px]">404</div>
          <h1 className="mt-4 text-4xl font-black sm:text-5xl">Page not found</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-zinc-400">
            That address does not match a page. Try one of these, or go back home.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {popular.map((item) => (
            <SimpleCard key={item.href} {...item} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/"
            className="inline-flex rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-8 py-4 font-black text-white"
          >
            Return home
          </Link>
          <p className="mt-6 text-sm text-zinc-500">
            Unofficial fan site, not affiliated with Rockstar Games or Take-Two.
          </p>
        </div>
      </div>
    </main>
  );
}
