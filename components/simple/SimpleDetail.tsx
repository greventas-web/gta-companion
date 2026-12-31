import Link from "next/link";
import Image from "next/image";

import AdSlot from "@/components/ads/AdSlot";
import Breadcrumb from "@/components/Breadcrumb";
import { mapPinHref } from "@/components/map/MapPinLink";
import DesignedPlate from "@/components/media/DesignedPlate";
import ShotGallery from "@/components/media/ShotGallery";
import DetailHeroScrim from "@/components/shared/DetailHeroScrim";
import { landscapeFitClass } from "@/lib/images/fit";
import { cardArt, kindFromHref, resolveRealImage } from "@/lib/simple/cardImage";
import type { CatalogMark } from "@/lib/simple/marks";
import { isRadioLogoSrc } from "@/lib/simple/radio";
import { shortText } from "@/lib/simple/text";

import { RadioLogoPanel } from "./RadioLogo";
import SimpleCard, { ArtworkTag, CardGrid, PriceChip, QuickFacts, type SimpleCardProps } from "./SimpleCard";
import { TrackButton } from "./Track";

export type Fact = { label: string; value: string };

export type SimpleDetailProps = {
  crumbs: { label: string; href?: string }[];
  title: string;
  eyebrow?: string;
  image?: string;
  imageAlt?: string;
  /** 1 to 3 short plain sentences. */
  summary?: string;
  price?: string;
  /** Short labeled facts: "Where", "Unlocks", "Counts for". */
  facts?: readonly Fact[];
  /** Optional stat bars (0 to 10). */
  bars?: readonly { label: string; value: number }[];
  mapPin?: string;
  /** Ready-made map link, used when there is no pin id. */
  mapHref?: string | null;
  mapLabel?: string;
  links?: readonly { href: string; label: string }[];
  related?: readonly (SimpleCardProps & { key?: string })[];
  /** Tap-to-check id for this item. */
  trackId?: string;
  relatedHeading?: string;
  /** Item kind for the designed artwork. Read from the breadcrumb link when left out. */
  kind?: string;
  /** Replaces the photo. Used for the mission number plate. */
  visual?: React.ReactNode;
  /** Credit under `visual`, when that plate includes a Rockstar still. */
  visualCredit?: string;
  /** Class line-drawing when there is no real photo. */
  mark?: CatalogMark;
  markLabel?: string;
  /** Full-width line under the hero. */
  where?: string;
  /** Short timing note, only when the catalog already has one. */
  tip?: string;
  /** Previous and next items. */
  nav?: {
    prev?: { href: string; label: string };
    next?: { href: string; label: string };
  };
  /** Non-money reward, shown as a pill beside the price. */
  badge?: string;
  /** Mission plate: size to its content instead of a 16:10 photo frame. */
  compactVisual?: boolean;
  /** Never show an official Rockstar image: our own still, or the designed card. */
  ownImagesOnly?: boolean;
  /** Use a passed official Rockstar image and credit it. */
  allowOfficial?: boolean;
  /** 16:9 hero so a landscape still is not cropped. */
  heroAspect?: "video";
  /** Extra stills shown under the facts, such as earlier gameplay frames. */
  gallery?: readonly { src: string; alt: string; credit?: string }[];
  children?: React.ReactNode;
};

const isOfficialSrc = (src?: string) => Boolean(src && src.startsWith("/images/official/"));

const UNKNOWN_VALUE =
  /^\s*(?:[-–—]+|unknown|n\/a|na|tba|tbd|not named|not shown|none|not (?:yet )?(?:published|shown|announced|confirmed))\b/i;

/** Shared detail page: picture, name, price, a few labeled facts. */
export default function SimpleDetail({
  crumbs,
  title,
  eyebrow,
  image,
  imageAlt,
  summary,
  price,
  facts,
  bars,
  mapPin,
  mapHref: mapLink,
  mapLabel = "See on map",
  links,
  related,
  relatedHeading = "More like this",
  children,
  trackId,
  kind: kindProp,
  visual,
  visualCredit,
  mark,
  markLabel,
  where,
  tip,
  nav,
  badge,
  compactVisual = false,
  ownImagesOnly = false,
  heroAspect,
  gallery,
}: SimpleDetailProps) {
  const mapHref = mapLink ?? (mapPin ? mapPinHref(mapPin) : null);
  const text = shortText(summary, 2);
  const crumbHref = [...crumbs].reverse().find((crumb) => crumb.href && crumb.href !== "/")?.href;
  const kind = kindProp ?? kindFromHref(crumbHref);
  const found = resolveRealImage({ image, title });
  const real = found;
  const logo = isRadioLogoSrc(real.src);
  const resolved = real.src ? real : cardArt(title, kind);
  const backdrop = resolved.src;
  const isArt = resolved.source === "art";
  const factList = (facts ?? []).filter((fact) => fact.value && !UNKNOWN_VALUE.test(fact.value.trim()));
  const barList = (bars ?? []).filter((bar) => typeof bar.value === "number" && Number.isFinite(bar.value));
  const stepClass =
    "rounded-[20px] border border-white/10 bg-white/[0.03] px-5 py-4 transition hover:border-pink-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400";
  const credit = isOfficialSrc(real.src)
    ? "Image: Rockstar Games"
    : visual && visualCredit
      ? visualCredit
      : "";
  const heroAlt = visual || logo ? "" : isArt ? `Artwork: ${title}` : imageAlt || title;
  const framedPhoto = Boolean(backdrop) && !logo && !visual;

  const actionClass =
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 active:scale-[0.98]";

  const titleBlock = (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-200">{eyebrow}</p>
        ) : null}
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="max-w-4xl break-words text-3xl font-black leading-[0.95] tracking-[-0.04em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,.9)] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {trackId ? <TrackButton id={trackId} label={title} labeled /> : null}
        </div>
        {price || badge ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {price ? <PriceChip price={price} /> : null}
            {badge ? (
              <span className="inline-flex items-center rounded-full border border-pink-300/30 bg-pink-500/15 px-3 py-1 text-sm font-black text-pink-100">
                {badge}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
      {isArt && resolved.isArtwork ? <ArtworkTag /> : null}
    </div>
  );

  return (
    <section className="mx-auto max-w-[1400px]">
      <Breadcrumb items={crumbs} />

      {framedPhoto || heroAspect === "video" ? (
        <header
          data-img-source={resolved.source}
          data-mark={mark}
          data-maker={markLabel || undefined}
          className="relative mt-5 overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A]"
        >
          <div className="relative aspect-video">
            {backdrop ? (
              <Image
                src={backdrop}
                alt={heroAlt}
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1400px) 92vw, 1400px"
                className={landscapeFitClass(backdrop)}
              />
            ) : (
              <DesignedPlate title={title} kind={kind} large />
            )}
          </div>
          <div className="flex flex-col justify-end gap-3 p-4 sm:p-8">
            {titleBlock}
          </div>
          {credit ? (
            <p className="px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400 sm:px-8">
              {credit}
            </p>
          ) : null}
        </header>
      ) : (
      <header
        data-img-source={resolved.source}
        data-mark={mark}
        data-maker={markLabel || undefined}
        className="relative mt-5 overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A]"
      >
        <div className="absolute inset-0">
          {backdrop ? (
          <Image
            src={backdrop}
            alt={heroAlt}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1400px) 92vw, 1400px"
            className={landscapeFitClass(backdrop)}
          />
          ) : (
            <DesignedPlate title={title} kind={kind} large />
          )}
          <DetailHeroScrim />
        </div>

        <div className={`relative z-10 flex min-h-[300px] flex-col justify-end gap-4 p-5 sm:min-h-[380px] sm:p-8 ${compactVisual ? "lg:min-h-[340px]" : "lg:min-h-[440px]"}`}>
          {logo && real.src ? (
            <div className="mb-2 max-w-xs overflow-hidden rounded-2xl border border-white/10 bg-[#07070c]">
              <RadioLogoPanel src={real.src} alt={imageAlt || title} priority />
            </div>
          ) : visual ? (
            <div className={`mb-2 overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,.45)] ${compactVisual ? "max-w-md" : "max-w-xl"}`}>
              {visual}
            </div>
          ) : null}

          {titleBlock}
        </div>
        {credit ? (
          <p className="relative z-10 px-5 pb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400 sm:px-8">
            {credit}
          </p>
        ) : null}
      </header>
      )}

      {text ? <p className="mt-6 max-w-3xl text-lg font-medium leading-8 text-zinc-100 sm:text-xl">{text}</p> : null}

      {factList.length > 0 ? <QuickFacts wide className="mt-6" facts={factList} /> : null}

      {gallery && gallery.length > 0 ? <ShotGallery shots={gallery} heading="More frames" /> : null}

      {barList.length > 0 ? (
        <div className="mt-6 grid gap-4 rounded-[20px] border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-3">
          {barList.map((bar) => {
            const width = Math.max(0, Math.min(100, bar.value * 10));
            return (
              <div key={bar.label}>
                <div className="flex items-baseline justify-between gap-3 text-xs font-bold uppercase tracking-[0.16em] text-zinc-300">
                  <span>{bar.label}</span>
                  <span className="text-sm font-black tracking-normal text-white">{bar.value}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`${bar.label} ${bar.value} out of 10`}>
                  <div className="h-full rounded-full bg-gradient-to-r from-pink-500 to-violet-400" style={{ width: `${width}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {mapHref || (links && links.length > 0) ? (
        <div className="mt-6 flex flex-wrap gap-2">
          {mapHref ? (
            <Link href={mapHref} className={`${actionClass} bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-[0_10px_30px_rgba(236,72,153,.35)] hover:brightness-110`}>
              {mapLabel}
            </Link>
          ) : null}
          {links?.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              className={`${actionClass} border border-white/10 bg-white/[0.05] text-zinc-100 hover:border-pink-400/40`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}

      {where ? (
        <p className="mt-6 max-w-3xl rounded-[20px] border border-white/10 border-l-2 border-l-pink-400 bg-white/[0.03] px-5 py-4 text-zinc-200">
          <span className="block text-[11px] font-black uppercase tracking-[0.16em] text-pink-200">Where to find it</span>
          <span className="mt-1 block leading-7">{where}</span>
        </p>
      ) : null}
      {tip ? (
        <p className="mt-4 max-w-3xl rounded-[20px] border border-amber-300/30 bg-amber-400/10 px-5 py-4 text-amber-50">
          <span className="block text-[11px] font-black uppercase tracking-[0.16em] text-amber-200">Before you start</span>
          <span className="mt-1 block leading-7">{tip}</span>
        </p>
      ) : null}
      {nav?.prev || nav?.next ? (
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {nav.prev ? (
            <Link href={nav.prev.href} className={stepClass}>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">Previous</span>
              <span className="mt-1 block font-black text-white">{nav.prev.label}</span>
            </Link>
          ) : null}
          {nav.next ? (
            <Link href={nav.next.href} className={`${stepClass} sm:text-right ${nav.prev ? "" : "sm:col-start-2"}`}>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">Next</span>
              <span className="mt-1 block font-black text-white">{nav.next.label}</span>
            </Link>
          ) : null}
        </div>
      ) : null}

      {children}

      <AdSlot name="detail" />

      {related && related.length > 0 ? (
        <CardGrid heading={relatedHeading}>
          {related.map((card) => (
            <SimpleCard key={card.key ?? card.href ?? card.title} {...card} ownImagesOnly={ownImagesOnly || card.ownImagesOnly} />
          ))}
        </CardGrid>
      ) : null}
    </section>
  );
}
