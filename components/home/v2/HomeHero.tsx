import { Car, MapPin, Newspaper } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { confirmedVehicles } from "@/data/vehicles";
import { weapons } from "@/data/weapons";
import HeroQuickHub from "./HeroQuickHub";
import HeroSearch from "./HeroSearch";
import { HERO_ALT, HERO_IMAGE } from "./heroMedia";

const CHIPS = [
  { href: "/guides/safe-codes", label: "Safe Codes" },
  { href: "/guides/fastest-car-andrew-nodes-thrax", label: "Fastest Car (Thrax)" },
  { href: "/guides/gta-6-christmas-house-snow", label: "Christmas House" },
  { href: "/guides/100-percent-completion", label: "100% Guide" },
] as const;

function HeroCopy() {
  return (
    <>
      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-pink-300/40 bg-black/45 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-pink-100 sm:text-[11px]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-400" />
        </span>
        Leonida database · Updated Dec 29, 2026
      </span>

      <h1 className="mt-4 font-black leading-[0.9] tracking-[-0.045em] text-white drop-shadow-[0_8px_28px_rgba(0,0,0,.65)]">
        <span className="block text-[40px] sm:text-[64px] lg:text-[72px]">GTA 6 Companion</span>
      </h1>

      <p className="mt-3 max-w-xl text-base font-semibold leading-snug text-white/90 sm:text-lg">
        The unofficial Leonida database: map pins, {confirmedVehicles.length} vehicles, {weapons.length} weapons, and checked guides.
      </p>

      <HeroSearch />

      <ul className="mt-3 flex flex-wrap gap-2">
        {CHIPS.map((chip) => (
          <li key={chip.href}>
            <Link
              href={chip.href}
              className="inline-flex min-h-9 items-center rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-xs font-bold text-white transition hover:border-pink-400/50 hover:bg-pink-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
            >
              {chip.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex w-full flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
        <Link
          href="/map"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 py-2.5 text-sm font-black text-white shadow-[0_12px_32px_rgba(236,72,153,.4)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200 sm:w-auto"
        >
          <MapPin size={16} aria-hidden />
          Open Interactive Map
        </Link>
        <Link
          href="/vehicles"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-black text-white transition hover:border-pink-300/60 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200 sm:w-auto"
        >
          <Car size={16} aria-hidden />
          Browse {confirmedVehicles.length} Vehicles
        </Link>
        <Link
          href="/news"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-black/35 px-5 py-2.5 text-sm font-black text-white transition hover:border-violet-300/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200 sm:w-auto"
        >
          <Newspaper size={16} aria-hidden />
          Latest News
        </Link>
      </div>
    </>
  );
}

/** Flagship homepage hero: Vice City art, instant search, and a live database hub. */
export default function HomeHero() {
  return (
    <section className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-10 sm:pt-28 lg:px-14">
      <div className="relative isolate overflow-hidden rounded-[24px] border border-white/10 bg-[#07070c] sm:rounded-[32px]">
        {/* Keep the 16:9 still fully visible on every breakpoint. Copy sits under the photo. */}
        <div className="relative aspect-video">
          <Image
            src={HERO_IMAGE}
            alt={HERO_ALT}
            fill
            preload
            sizes="(max-width: 640px) 100vw, (max-width: 1400px) 92vw, 1400px"
            className="object-cover object-center"
          />
        </div>

        <div className="bg-[#07070c] p-4 sm:p-7 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-7">
              <HeroCopy />
            </div>
            <div className="mt-5 lg:col-span-5 lg:mt-0">
              <HeroQuickHub />
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">Image: Rockstar Games</p>
    </section>
  );
}
