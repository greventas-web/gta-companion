import Image from "next/image";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import WeaponCatalog from "@/components/weapons/WeaponCatalog";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { weapons } from "@/data/weapons";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

export const metadata = pageMetadata(
  "GTA 6 Weapons List: All Guns and Prices",
  "Every GTA 6 gun with a picture, maker, and Ammu-Nation price. Open a weapon card for damage, accuracy, range, ammo, and the rest of the stats. Unofficial fan site.",
);

export default function WeaponsPage() {
  const banner = weapons.find((weapon) => weapon.slug === "duke-556") ?? weapons[0];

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
        <div className="relative aspect-[16/9] min-h-[220px] sm:aspect-[21/9]">
          {banner?.image ? (
            <Image
              src={banner.image}
              alt={banner.imageAlt || banner.name}
              fill
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-cover object-center"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07020f] via-[#07020f]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <h1 className="text-4xl font-black tracking-[-0.04em] text-white sm:text-6xl">Weapons</h1>
            <p className="mt-2 max-w-xl text-sm font-semibold text-zinc-200">
              Photo cards grouped by class. Open a gun for the full stat card.
            </p>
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
