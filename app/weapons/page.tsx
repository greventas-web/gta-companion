import Image from "next/image";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import DetailHeroScrim from "@/components/shared/DetailHeroScrim";
import WeaponCatalog from "@/components/weapons/WeaponCatalog";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { weapons } from "@/data/weapons";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

const WEAPONS_COVER = "/images/armory/weapons/hawk-little-morgan-cover.webp";

export const metadata = pageMetadata(
  "GTA 6 Weapons List: All Guns and Prices",
  `Every GTA 6 weapon on this site: ${weapons.length} guns, melee tools, and throwables with pictures. Open a card for the stats that are on the page. Unofficial fan site.`,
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
        <div className="relative aspect-[16/9] min-h-[220px]">
          <Image
            src={WEAPONS_COVER}
            alt={banner?.imageAlt || "Hawk & Little Morgan engraved revolver"}
            fill
            priority
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover object-center"
          />
          <DetailHeroScrim />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <h1 className="text-4xl font-black tracking-[-0.04em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,.9)] sm:text-6xl">Weapons</h1>
            <p className="mt-2 max-w-xl text-sm font-semibold text-zinc-100 drop-shadow-[0_2px_8px_rgba(0,0,0,.85)]">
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
