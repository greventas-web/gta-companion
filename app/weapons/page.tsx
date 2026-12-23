import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";
import TrailerStrip from "@/components/media/TrailerStrip";
import WeaponStatsTable, { type WeaponStatRow } from "@/components/weapons/WeaponStatsTable";
import { trailerFrames } from "@/lib/media/trailerCatalog";
import { weapons } from "@/data/weapons";
import { topUniqueWeaponVariants, uniqueWeaponNotes } from "@/src/data/weapons/unique-variants";
import { makerLabel, weaponMark } from "@/lib/simple/marks";
import { pageMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

export const metadata = pageMetadata(
  "GTA 6 Weapons List: All Guns and Prices",
  "Every GTA 6 gun with a picture, maker, real-world basis, Ammu-Nation price, buy-order notes, and the top unique weapon variants. Unofficial fan site."
);

const ORDER = [
  "Handgun",
  "SMG",
  "Shotgun",
  "Assault Rifle",
  "Tactical Rifle",
  "Sniper Rifle",
  "LMG",
  "Launcher",
  "Explosives",
  "Melee",
];

function plural(category: string) {
  if (category === "SMG") return "SMGs";
  if (category === "LMG") return "LMGs";
  if (category === "Explosives" || category === "Melee") return category;
  return `${category}s`;
}

function categoryAnchor(category: string) {
  return plural(category).toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

const statRows: WeaponStatRow[] = weapons
  .filter((weapon) => weapon.stats)
  .map((weapon) => ({
    slug: weapon.slug,
    name: weapon.name,
    manufacturer: makerLabel(weapon.manufacturer),
    category: weapon.category,
    damage: weapon.stats?.damage,
    accuracy: weapon.stats?.accuracy,
    handling: weapon.stats?.handling,
    range: weapon.stats?.range,
    fireMode: weapon.fireMode,
    caliber: weapon.caliber,
    magazine: weapon.magazine,
    price: weapon.price,
  }));

const groups = [
  ...ORDER.map((category) => ({ category, items: weapons.filter((weapon) => weapon.category === category) })),
  { category: "Other", items: weapons.filter((weapon) => !ORDER.includes(weapon.category)) },
].filter((group) => group.items.length > 0);

export default function WeaponsPage() {
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 weapons",
          "/weapons",
          weapons.map((weapon) => ({ name: weapon.name, url: `/weapons/${weapon.slug}` }))
        )}
      />
      <SimpleHero title="Weapons" kind="weapon" image="/images/official/weapons/girardi-es9.webp" imageAlt="A Girardi pistol. Image: Rockstar Games" credit="Image: Rockstar Games" />
      <TrailerStrip frames={trailerFrames("/weapons")} />

      <WeaponStatsTable rows={statRows} />

      <section className="mt-10">
        <h2 className="text-3xl font-black tracking-[-0.03em]">Top unique weapon variants</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-300">
          {uniqueWeaponNotes.countLabel}. {uniqueWeaponNotes.sharedRule} Buy the Duke 556 ($1,450) and Body Armor first.
          The Fairview FF-SR is the best overall gun by combined stats. Full buy order:{" "}
          <Link href="/guides/best-gta-6-loadout-early-game" className="font-semibold text-pink-300 underline decoration-pink-300/40 underline-offset-4">
            best loadout and early-game gun order
          </Link>
          .
        </p>
        <div className="mt-5 overflow-x-auto rounded-[24px] border border-white/10">
          <table className="min-w-full text-left text-sm">
            <caption className="sr-only">Top 10 unique weapon variants in Leonida</caption>
            <thead className="bg-white/[0.04] text-[11px] font-black uppercase tracking-[0.16em] text-zinc-400">
              <tr>
                <th className="px-4 py-3">Unique variant</th>
                <th className="px-4 py-3">Base gun</th>
                <th className="px-4 py-3">Where</th>
                <th className="px-4 py-3">Standout trait</th>
              </tr>
            </thead>
            <tbody>
              {topUniqueWeaponVariants.map((row) => (
                <tr key={row.name} className="border-t border-white/10 text-zinc-200">
                  <td className="px-4 py-3 font-semibold text-white">{row.name}</td>
                  <td className="px-4 py-3">{row.baseGun}</td>
                  <td className="px-4 py-3">{row.location}</td>
                  <td className="px-4 py-3">{row.trait}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-8 text-sm font-semibold text-zinc-300">{weapons.length} weapons</p>

      <nav className="mt-6 flex flex-wrap gap-2">
        {groups.map((group) => (
          <a
            key={group.category}
            href={`#${categoryAnchor(group.category)}`}
            className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:border-violet-400/40"
          >
            {plural(group.category)} <span className="text-zinc-500">{group.items.length}</span>
          </a>
        ))}
      </nav>

      {groups.map((group) => (
        <CardGrid
          key={group.category}
          id={categoryAnchor(group.category)}
          heading={plural(group.category)}
          count={group.items.length}
          dense
        >
          {group.items.map((weapon) => (
            <SimpleCard
              key={weapon.slug}
              href={`/weapons/${weapon.slug}`}
              title={weapon.name}
              image={weapon.image}
              imageAlt={weapon.imageAlt}
              eyebrow={makerLabel(weapon.manufacturer)}
              price={weapon.price}
              mark={weaponMark(weapon.category, weapon.type)}
              markLabel={makerLabel(weapon.manufacturer)}
              frame
              small
              ownImagesOnly
            />
          ))}
        </CardGrid>
      ))}

      <QuickGuideGrid guides={quickGuideCards(["mask", "how-to-heal", "focus", "sell-guns", "stealth-takedown", "take-cover", "body-armor", "rob-police-car", "unique-weapons", "hellspawn-shotgun", "black-eagle-kalinga", "hyde-island", "ghost-ship", "melee-weapons", "silenced-pistol", "sniper-rifle", "shotgun", "crab-lab", "parachute", "shooting-ranges", "aim-assist", "loadout", "equipment", "drive-by", "rocket-launcher"])} />
    </PageShell>
  );
}
