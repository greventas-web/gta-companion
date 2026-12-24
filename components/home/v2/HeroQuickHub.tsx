import { BookOpen, Car, Crosshair, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { FEATURED_ALT, FEATURED_IMAGE } from "./heroMedia";
import { confirmedVehicles } from "@/data/vehicles";
import { weapons } from "@/data/weapons";
import { landscapeFitClass } from "@/lib/images/fit";

const STATS = [
  { href: "/vehicles", label: `${confirmedVehicles.length} Vehicles`, hint: "Full catalog", icon: Car },
  { href: "/weapons", label: `${weapons.length} Weapons`, hint: "Guns and prices", icon: Crosshair },
  { href: "/map", label: "Interactive Map", hint: "Pins across Leonida", icon: MapPin },
  { href: "/guides", label: "Guides & Codes", hint: "Safes, money, 100%", icon: BookOpen },
] as const;

/** Right-column Leonida hub: database stats plus a featured guide. */
export default function HeroQuickHub() {
  return (
    <aside className="flex h-full flex-col rounded-2xl border border-white/12 bg-[#090912]/90 p-4 shadow-2xl lg:bg-[#090912]/75 lg:p-5 lg:backdrop-blur-xl">
      <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-300">Leonida quick hub</p>
      <h2 className="mt-1 text-xl font-black tracking-[-0.03em] text-white sm:text-2xl">Jump into the database</h2>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.href}
              href={stat.href}
              className="group rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 transition hover:border-pink-400/50 hover:bg-pink-500/10 hover:shadow-[0_0_28px_rgba(236,72,153,.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
            >
              <Icon size={18} className="text-pink-300 transition group-hover:text-pink-200" aria-hidden />
              <p className="mt-2 text-sm font-black leading-tight text-white sm:text-[15px]">{stat.label}</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-400">{stat.hint}</p>
            </Link>
          );
        })}
      </div>

      <Link
        href="/guides/fastest-car-andrew-nodes-thrax"
        className="group mt-3 flex items-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-black/30 p-2 transition hover:border-violet-400/50 hover:shadow-[0_0_28px_rgba(139,92,246,.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
      >
        <span className="relative aspect-video w-[128px] shrink-0 overflow-hidden rounded-lg">
          <Image
            src={FEATURED_IMAGE}
            alt={FEATURED_ALT}
            fill
            sizes="128px"
            className={landscapeFitClass(FEATURED_IMAGE)}
          />
        </span>
        <span className="min-w-0 pr-1">
          <span className="block text-[10px] font-black uppercase tracking-[0.18em] text-violet-300">Featured right now</span>
          <span className="mt-1 block text-sm font-black leading-snug text-white">Andrew Node&apos;s Thrax, Speed 9.2</span>
          <span className="mt-1 block text-xs font-semibold text-zinc-400">Fastest car in GTA 6, about 20 minutes</span>
        </span>
      </Link>
    </aside>
  );
}
