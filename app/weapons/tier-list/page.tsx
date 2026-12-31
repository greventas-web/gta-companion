import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import StatBar from "@/components/shared/StatBar";
import { weapons } from "@/data/weapons";
import { hubArticleJsonLd, hubBreadcrumbJsonLd } from "@/lib/article-jsonld";
import { landscapeFitClass } from "@/lib/images/fit";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { TIER_CATEGORIES, weaponTier, weaponVerdict, weaponsInTierCategory, type WeaponTier } from "@/lib/weapons/tiers";

const title = "GTA 6 Weapon Tier List";
const description =
  "GTA 6 weapon tier list for rifles, SMGs, shotguns, pistols, snipers, heavy weapons, and melee. Ranked from the catalog stat bars, with pictures and links to each gun. Unofficial.";
const hero = "/images/armory/weapons/hawk-little-morgan-cover.webp";

const base = pageMetadata(title, description);

export const metadata: Metadata = {
  ...base,
  alternates: { canonical: "/weapons/tier-list" },
  openGraph: {
    ...base.openGraph,
    url: "/weapons/tier-list",
  },
};

const TIERS: WeaponTier[] = ["S", "A", "B", "C"];

const tierClass: Record<WeaponTier, string> = {
  S: "border-amber-300/40 bg-amber-400/10 text-amber-100",
  A: "border-pink-300/40 bg-pink-500/10 text-pink-100",
  B: "border-violet-300/40 bg-violet-500/10 text-violet-100",
  C: "border-white/15 bg-white/[0.04] text-zinc-200",
};

export default function WeaponTierListPage() {
  return (
    <PageShell>
      <JsonLd
        data={hubArticleJsonLd({
          title,
          description,
          path: "/weapons/tier-list",
          image: hero,
          updated: "2026-12-28",
        })}
      />
      <JsonLd
        data={hubBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Weapons", path: "/weapons" },
          { name: "Tier list", path: "/weapons/tier-list" },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 weapon tier list",
          "/weapons/tier-list",
          weapons.map((weapon) => ({ name: weapon.name, url: `/weapons/${weapon.slug}` })),
        )}
      />

      <header className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A]">
        <div className="relative aspect-[16/9]">
          <Image
            src={hero}
            alt="Hawk & Little Morgan engraved revolver"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1400px) 92vw, 1400px"
            className={landscapeFitClass(hero)}
          />
        </div>
        <div className="p-5 sm:p-8">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-200">Weapons</p>
          <h1 className="mt-2 text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">Weapon Tier List</h1>
          <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-zinc-200">
            S, A, B, and C ranks by class, using the catalog stat bars. Open a card for the full write-up, or compare two guns side by side.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/weapons" className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-bold text-white">
              All weapons
            </Link>
            <Link href="/compare?type=weapons" className="inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 text-sm font-bold text-white">
              Compare weapons
            </Link>
          </div>
        </div>
      </header>

      <p className="mt-6 max-w-3xl text-base leading-7 text-zinc-300">
        Ranks use the in-game bars already on each weapon page: damage, accuracy, handling, and range. Melee and throwables without bars sit lower unless the role is a blast tool. A later patch can move a card; trust the in-game weapon screen if it disagrees.
      </p>

      {TIER_CATEGORIES.map((category) => {
        const items = weaponsInTierCategory(category.id);
        return (
          <section key={category.id} id={category.id} className="mt-14 scroll-mt-36">
            <h2 className="text-3xl font-black tracking-[-0.03em]">{category.label}</h2>
            <div className="mt-6 grid gap-4">
              {TIERS.map((tier) => {
                const ranked = items.filter((weapon) => weaponTier(weapon) === tier);
                if (ranked.length === 0) return null;
                return (
                  <div key={tier} className="rounded-[24px] border border-white/10 bg-[#08080A] p-4 sm:p-5">
                    <p className={`inline-flex rounded-full border px-3 py-1 text-xs font-black uppercase tracking-[0.16em] ${tierClass[tier]}`}>
                      {tier} tier
                    </p>
                    <ul className="mt-4 grid gap-3 lg:grid-cols-2">
                      {ranked.map((weapon) => (
                        <li key={weapon.slug}>
                          <Link
                            href={`/weapons/${weapon.slug}`}
                            className="grid gap-4 rounded-[20px] border border-white/10 bg-white/[0.03] p-3 transition hover:border-pink-400/40 sm:grid-cols-[140px_1fr]"
                          >
                            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
                              {weapon.image ? (
                                <Image
                                  src={weapon.image}
                                  alt={weapon.imageAlt || weapon.name}
                                  fill
                                  sizes="140px"
                                  className={landscapeFitClass(weapon.image)}
                                />
                              ) : null}
                            </div>
                            <div>
                              <p className="text-lg font-black text-white">{weapon.name}</p>
                              <p className="mt-1 text-sm font-semibold text-pink-200">
                                {[weapon.category, weapon.price].filter(Boolean).join(" · ")}
                              </p>
                              <p className="mt-2 text-sm leading-6 text-zinc-300">{weaponVerdict(weapon)}</p>
                              {weapon.stats ? (
                                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                                  <StatBar label="Damage" value={weapon.stats.damage} />
                                  <StatBar label="Handling" value={weapon.stats.handling} />
                                </div>
                              ) : null}
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </PageShell>
  );
}
