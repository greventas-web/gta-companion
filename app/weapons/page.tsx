import Image from "next/image";
import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import WeaponCatalog from "@/components/weapons/WeaponCatalog";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { weapons } from "@/data/weapons";
import { landscapeFitClass } from "@/lib/images/fit";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

const WEAPONS_COVER = "/images/armory/weapons/hawk-little-morgan-cover.webp";

export const metadata = pageMetadata(
  "GTA 6 Weapons List: All Guns and Prices",
  `Every GTA 6 weapon on this site: ${weapons.length} guns, melee tools, and throwables with pictures. Open a card for the stats that are on the page. Unofficial fan site.`,
  WEAPONS_COVER,
  "Hawk and Little Morgan engraved revolver",
);

export default function WeaponsPage() {
  const banner = weapons.find((weapon) => weapon.slug === "hawk-little-morgan") ?? weapons[0];

  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 weapons",
          "/weapons",
          weapons.map((weapon) => ({ name: weapon.name, url: `/weapons/${weapon.slug}` })),
        )}
      />
      <header className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A]">
        <div className="relative aspect-[16/9]">
          <Image
            src={WEAPONS_COVER}
            alt={banner?.imageAlt || "Hawk & Little Morgan engraved revolver"}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1400px) 92vw, 1400px"
            className={landscapeFitClass(WEAPONS_COVER)}
          />
        </div>
        <div className="p-5 sm:p-8">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">Weapons</h1>
          <p className="mt-2 max-w-xl text-sm font-semibold text-zinc-200">
            Photo cards grouped by class. Open a gun for the full stat card.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/weapons/tier-list" className="inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 text-sm font-bold text-white">
              Weapon tier list
            </Link>
            <Link href="/compare?type=weapons" className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-bold text-white">
              Compare weapons
            </Link>
          </div>
        </div>
      </header>

      <p className="mt-6 text-sm font-semibold text-zinc-300">{weapons.length} weapons</p>

      <WeaponCatalog weapons={weapons} />

      <QuickGuideGrid
        guides={quickGuideCards([
          "mask",
          "how-to-heal",
          "focus",
          "sell-guns",
          "stealth-takedown",
          "take-cover",
          "body-armor",
          "rob-police-car",
          "unique-weapons",
          "hellspawn-shotgun",
          "black-eagle-kalinga",
          "hyde-island",
          "ghost-ship",
          "melee-weapons",
          "silenced-pistol",
          "sniper-rifle",
          "shotgun",
          "crab-lab",
          "parachute",
          "shooting-ranges",
          "aim-assist",
          "loadout",
          "equipment",
          "drive-by",
          "rocket-launcher",
        ])}
      />
    </PageShell>
  );
}
