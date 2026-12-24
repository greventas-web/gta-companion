import Image from "next/image";
import Link from "next/link";

import DesignedPlate from "@/components/media/DesignedPlate";
import { landscapeFitClass } from "@/lib/images/fit";
import { makerLabel } from "@/lib/simple/marks";
import type { Weapon } from "@/types/weapon";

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
  "Throwable",
  "Melee",
];

function plural(category: string) {
  if (category === "SMG") return "SMGs";
  if (category === "LMG") return "LMGs";
  if (category === "Explosives" || category === "Melee" || category === "Throwable") return category;
  return `${category}s`;
}

function categoryAnchor(category: string) {
  return plural(category).toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function groupsFor(weapons: Weapon[]) {
  return [
    ...ORDER.map((category) => ({ category, items: weapons.filter((weapon) => weapon.category === category) })),
    { category: "Other", items: weapons.filter((weapon) => !ORDER.includes(weapon.category)) },
  ].filter((group) => group.items.length > 0);
}

export default function WeaponCatalog({ weapons }: { weapons: Weapon[] }) {
  const groups = groupsFor(weapons);

  return (
    <div className="mt-8">
      <nav className="flex flex-wrap gap-2" aria-label="Weapon classes">
        {groups.map((group) => (
          <a
            key={group.category}
            href={`#${categoryAnchor(group.category)}`}
            className="min-h-11 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:border-pink-400/40"
          >
            {plural(group.category)} <span className="text-zinc-500">{group.items.length}</span>
          </a>
        ))}
      </nav>

      {groups.map((group) => (
        <section key={group.category} id={categoryAnchor(group.category)} className="mt-10 scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl">
              {plural(group.category)} <span className="text-zinc-500">({group.items.length})</span>
            </h2>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
            {group.items.map((weapon) => {
              const maker = makerLabel(weapon.manufacturer);
              return (
                <li key={weapon.slug}>
                  <Link
                    href={`/weapons/${weapon.slug}`}
                    className="group block overflow-hidden rounded-[24px] border border-white/10 bg-[#08080A] transition hover:-translate-y-0.5 hover:border-pink-400/40"
                  >
                    <div className="relative aspect-video">
                      {weapon.image ? (
                        <Image
                          src={weapon.image}
                          alt={weapon.imageAlt || weapon.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 320px"
                          className={landscapeFitClass(weapon.image)}
                        />
                      ) : (
                        <DesignedPlate title={weapon.name} kind="weapon" />
                      )}
                    </div>
                    <div className="p-4">
                      <p className="line-clamp-2 text-base font-black leading-tight text-white">{weapon.name}</p>
                      <p className="mt-1 text-sm font-semibold text-pink-200">
                        {[maker, weapon.category].filter(Boolean).join(" · ")}
                      </p>
                      {weapon.price ? (
                        <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">{weapon.price}</p>
                      ) : null}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
