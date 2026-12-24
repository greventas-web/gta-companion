import Image from "next/image";
import Link from "next/link";

import AdSlot from "@/components/ads/AdSlot";
import Breadcrumb from "@/components/Breadcrumb";
import ShotGallery from "@/components/media/ShotGallery";
import ViewOnMap from "@/components/map/ViewOnMap";
import DesignedPlate from "@/components/media/DesignedPlate";
import DetailHeroScrim from "@/components/shared/DetailHeroScrim";
import StatBar from "@/components/shared/StatBar";
import { weapons } from "@/data/weapons";
import { makerLabel } from "@/lib/simple/marks";
import { weaponArticle } from "@/lib/weapons/depth";
import { freshWeaponGallery } from "@/lib/weapons/gallery";
import type { Weapon } from "@/types/weapon";

type SpecRow =
  | { kind: "text"; label: string; value: string }
  | { kind: "stat"; label: string; value?: number };

function textRow(label: string, value: string | undefined, always = false): SpecRow | null {
  const shown = value?.trim();
  if (!shown && !always) return null;
  return { kind: "text", label, value: shown || "Unknown" };
}

function rowsFor(weapon: Weapon): SpecRow[] {
  const maker = makerLabel(weapon.manufacturer) || "Unknown";
  const ammo = weapon.caliber || weapon.ammunition;
  return [
    textRow("Class", weapon.category, true),
    textRow("Type", weapon.type),
    textRow("Manufacturer", maker, true),
    { kind: "stat", label: "Damage", value: weapon.stats?.damage },
    { kind: "stat", label: "Fire rate" },
    { kind: "stat", label: "Accuracy", value: weapon.stats?.accuracy },
    { kind: "stat", label: "Handling", value: weapon.stats?.handling },
    { kind: "stat", label: "Range", value: weapon.stats?.range },
    textRow("Capacity", weapon.magazine ? `${weapon.magazine} rounds` : undefined, true),
    textRow("Caliber / ammo", ammo, true),
    textRow("Firing mode", weapon.fireMode, true),
    textRow("Price", weapon.price, true),
    textRow("Notes", weapon.howToGet, true),
  ].filter((item): item is SpecRow => Boolean(item));
}

function similar(weapon: Weapon) {
  return weapons
    .filter(
      (item) =>
        item.slug !== weapon.slug && (item.category === weapon.category || item.manufacturer === weapon.manufacturer),
    )
    .slice(0, 4);
}

export default function WeaponEntry({ weapon }: { weapon: Weapon }) {
  const article = weaponArticle(weapon);
  const maker = makerLabel(weapon.manufacturer);
  const related = similar(weapon);
  const gallery = freshWeaponGallery(weapon.gallery, weapon.image).map((src) => ({
    src,
    alt: `${weapon.name} gameplay still`,
    credit: src.startsWith("/images/official/") ? "Image: Rockstar Games" : undefined,
  }));

  return (
    <article className="mx-auto max-w-[1400px]">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Weapons", href: "/weapons" }, { label: weapon.name }]} />

      <header className="relative mt-5 overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A]">
        <div className="relative aspect-video min-h-[240px] w-full sm:min-h-[380px]">
          {weapon.image ? (
            <Image
              src={weapon.image}
              alt={weapon.imageAlt || weapon.name}
              fill
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-cover object-center"
            />
          ) : (
            <DesignedPlate title={weapon.name} kind="weapon" large />
          )}
          <DetailHeroScrim />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-200 drop-shadow-[0_2px_8px_rgba(0,0,0,.85)]">
              {[weapon.category, weapon.type].filter(Boolean).join(" · ")}
            </p>
            <h1 className="mt-2 max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.04em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,.9)] sm:text-6xl">
              {weapon.name}
            </h1>
            {maker ? <p className="mt-3 text-sm font-bold text-zinc-200">{maker}</p> : null}
            {weapon.price ? (
              <p className="mt-3 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-sm font-black text-emerald-200">
                {weapon.price}
              </p>
            ) : null}
          </div>
        </div>
      </header>

      {weapon.description ? (
        <p className="mt-6 max-w-3xl text-lg font-medium leading-8 text-zinc-100">{weapon.description}</p>
      ) : null}

      <section className="mt-10">
        <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Stats</h2>
        <div className="mt-4 overflow-hidden rounded-[24px] border border-white/10">
          <table className="w-full text-left text-sm">
            <tbody>
              {rowsFor(weapon).map((item) => (
                <tr key={item.label} className="border-t border-white/10 first:border-t-0">
                  <th className="w-[46%] bg-white/[0.03] px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-zinc-400 sm:w-[34%]">
                    {item.label}
                  </th>
                  <td className="px-4 py-3 font-semibold text-white">
                    {item.kind === "stat" ? <StatBar label={item.label} value={item.value} /> : item.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-zinc-400">
          Damage, accuracy, handling, and range are the in-game stat-card bars, out of 10.
        </p>
      </section>

      {weapon.howToGet ? (
        <section className="mt-10">
          <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Where to get it</h2>
          <p className="mt-4 max-w-3xl rounded-[20px] border border-white/10 bg-white/[0.03] p-5 leading-7 text-zinc-200">
            {weapon.howToGet}
          </p>
          {(weapon.getLinks ?? []).length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {(weapon.getLinks ?? []).map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-white/[0.05] px-5 text-sm font-bold text-zinc-100 transition hover:border-pink-400/40"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      <ViewOnMap entityType="weapon" entitySlug={weapon.slug} />

      {article ? (
        <section className="mt-10 max-w-3xl">
          <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Notes</h2>
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="mt-4 leading-8 text-zinc-200">
              {paragraph}
            </p>
          ))}
          <div className="mt-6 grid gap-3">
            {article.faqs.map((item) => (
              <details key={item.question} className="rounded-[20px] border border-white/10 bg-white/[0.03] px-5 py-4">
                <summary className="cursor-pointer font-black text-white">{item.question}</summary>
                <p className="mt-3 leading-7 text-zinc-200">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      <ShotGallery shots={gallery} heading="More frames" />

      {related.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Similar weapons</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/weapons/${item.slug}`}
                  className="group block overflow-hidden rounded-[20px] border border-white/10 bg-[#08080A] transition hover:-translate-y-0.5 hover:border-pink-400/40"
                >
                  <div className="relative aspect-video">
                    {item.image ? (
                      <Image
                        src={item.image.startsWith("/images/armory/weapons/") ? item.image : `/images/armory/weapons/${item.slug}.webp`}
                        alt={item.imageAlt || item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 320px"
                        className="object-cover object-center transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <DesignedPlate title={item.name} kind="weapon" />
                    )}
                  </div>
                  <p className="px-4 py-3 font-black text-white">{item.name}</p>
                  <p className="px-4 pb-4 text-sm font-semibold text-pink-200">{item.category}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <AdSlot name="detail" />
    </article>
  );
}
