import Image from "next/image";
import Link from "next/link";

import AdSlot from "@/components/ads/AdSlot";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedGuides from "@/components/RelatedGuides";
import ShotGallery from "@/components/media/ShotGallery";
import ExactMapButton from "@/components/map/ExactMapButton";
import ViewOnMap from "@/components/map/ViewOnMap";
import { staticMapHref } from "@/lib/map/catalog";
import DesignedPlate from "@/components/media/DesignedPlate";
import StatsPanel, { specPill, type SpecPill, type StatMeter } from "@/components/shared/StatsPanel";
import { weapons } from "@/data/weapons";
import { landscapeFitClass } from "@/lib/images/fit";
import { HERO_IMAGE_SIZES } from "@/lib/images/sizes";
import { relatedGuidesForWeapon } from "@/lib/related-guides";
import { makerLabel } from "@/lib/simple/marks";
import { weaponArticle } from "@/lib/weapons/depth";
import { freshWeaponGallery } from "@/lib/weapons/gallery";
import type { Weapon } from "@/types/weapon";

function pillsFor(weapon: Weapon): SpecPill[] {
  const maker = makerLabel(weapon.manufacturer);
  const ammo = weapon.caliber || weapon.ammunition;
  return [
    specPill("Category", weapon.category, true),
    specPill("Manufacturer", maker || weapon.manufacturer),
    specPill("Type", weapon.type),
    specPill("Price", weapon.price),
    specPill("Ammo", ammo),
    specPill("Mag size", weapon.magazine ? `${weapon.magazine} rounds` : undefined),
    specPill("Fire mode", weapon.fireMode),
  ].filter((item): item is SpecPill => Boolean(item));
}

function barsFor(weapon: Weapon): StatMeter[] {
  return [
    { label: "Damage", value: weapon.stats?.damage },
    { label: "Accuracy", value: weapon.stats?.accuracy },
    { label: "Handling", value: weapon.stats?.handling },
    { label: "Range", value: weapon.stats?.range },
  ].filter((bar) => typeof bar.value === "number");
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
        <div className="relative aspect-video w-full">
          {weapon.image ? (
            <Image
              src={weapon.image}
              alt={weapon.imageAlt || weapon.name}
              fill
              priority
              sizes={HERO_IMAGE_SIZES}
              className={landscapeFitClass(weapon.image)}
            />
          ) : (
            <DesignedPlate title={weapon.name} kind="weapon" large />
          )}
        </div>
        <div className="p-5 sm:p-8">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-200">
            {[weapon.category, weapon.type].filter(Boolean).join(" · ")}
          </p>
          <h1 className="mt-2 max-w-4xl text-3xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            {weapon.name}
          </h1>
          {maker ? <p className="mt-3 text-sm font-bold text-zinc-200">{maker}</p> : null}
          {weapon.price ? (
            <p className="mt-3 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-sm font-black text-emerald-200">
              {weapon.price}
            </p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href={`/compare?type=weapons&a=${weapon.slug}`}
              className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/[0.05] px-5 text-sm font-bold text-zinc-100 transition hover:border-pink-400/40"
            >
              Compare
            </Link>
            <Link
              href="/weapons/tier-list"
              className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-bold text-zinc-100 transition hover:border-pink-400/40"
            >
              Tier list
            </Link>
          </div>
        </div>
      </header>

      <StatsPanel
        pills={pillsFor(weapon)}
        bars={barsFor(weapon)}
        footnote="Damage, accuracy, handling, and range are the in-game stat-card bars, out of 10."
      />

      {weapon.description ? (
        <p className="mt-8 max-w-3xl text-lg font-medium leading-8 text-zinc-100">{weapon.description}</p>
      ) : null}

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
      {staticMapHref("weapon", weapon.slug) ? null : (
        <ExactMapButton href={(weapon.getLinks ?? []).find((link) => link.href.includes("/map?pin="))?.href} />
      )}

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
            {related.map((item) => {
              const similarSrc = item.image?.startsWith("/images/armory/weapons/")
                ? item.image
                : `/images/armory/weapons/${item.slug}.webp`;
              return (
              <li key={item.slug}>
                <Link
                  href={`/weapons/${item.slug}`}
                  className="group block overflow-hidden rounded-[20px] border border-white/10 bg-[#08080A] transition hover:-translate-y-0.5 hover:border-pink-400/40"
                >
                  <div className="relative aspect-video">
                    {item.image ? (
                      <Image
                        src={similarSrc}
                        alt={item.imageAlt || item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 320px"
                        className={landscapeFitClass(similarSrc)}
                      />
                    ) : (
                      <DesignedPlate title={item.name} kind="weapon" />
                    )}
                  </div>
                  <p className="px-4 py-3 font-black text-white">{item.name}</p>
                  <p className="px-4 pb-4 text-sm font-semibold text-pink-200">{item.category}</p>
                </Link>
              </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <RelatedGuides links={relatedGuidesForWeapon()} />

      <AdSlot name="detail" />
    </article>
  );
}
