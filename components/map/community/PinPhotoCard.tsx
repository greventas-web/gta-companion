"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { CategoryMark } from "@/components/map/community/category-icons";
import { MAP_CATEGORIES, type CompanionPin, type PinPhoto } from "@/lib/map/model";
import { landscapeFitClass } from "@/lib/images/fit";
import { mapPinHref } from "@/components/map/MapPinLink";

type Props = {
  pin: CompanionPin;
  done: boolean;
  onToggleDone?: () => void;
  onClose: () => void;
  onNext?: () => void;
  hasNext: boolean;
  how?: string;
  reward?: string;
};

export default function PinPhotoCard({ pin, done, onToggleDone, onClose, onNext, hasNext, how, reward }: Props) {
  const photo = pin.photo;
  if (!photo) return null;
  return (
    <Card
      pin={pin}
      photo={photo}
      done={done}
      onToggleDone={onToggleDone}
      onClose={onClose}
      onNext={onNext}
      hasNext={hasNext}
      how={how}
      reward={reward}
    />
  );
}

function Card({
  pin,
  photo,
  done,
  onToggleDone,
  onClose,
  onNext,
  hasNext,
  how,
  reward,
}: Props & { photo: PinPhoto }) {
  const [copied, setCopied] = useState(false);
  const titleId = useId();
  const category = MAP_CATEGORIES.find((item) => item.id === pin.category);
  const link = mapPinHref(pin.id, pin.category);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyLink() {
    if (!link || typeof window === "undefined") return;
    const url = new URL(link, window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-pink-400/30 bg-[#120816] shadow-2xl" aria-labelledby={titleId}>
      <figure data-card="1" data-img-status="photo" data-img-src={photo.src}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          sizes="(max-width: 767px) 92vw, 308px"
          className={`aspect-video h-auto w-full ${landscapeFitClass(photo.src)}`}
        />
        <figcaption className="sr-only">{photo.alt}</figcaption>
      </figure>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-100">
              <CategoryMark id={pin.category} />
              {category?.label ?? "Place"}
            </p>
            <h2 id={titleId} className="mt-1.5 text-base font-semibold leading-5">
              {pin.title}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="shrink-0 px-1 py-1 text-xs text-zinc-400">
            Close
          </button>
        </div>
        {pin.description ? <p className="mt-2 text-xs leading-5 text-zinc-300">{pin.description}</p> : null}
        {pin.howTo ? <p className="mt-2 text-xs leading-5 text-zinc-200">{pin.howTo}</p> : null}
        {how ? <p className="mt-2 text-xs leading-5 text-zinc-200"><span className="font-semibold text-pink-200">How. </span>{how}</p> : null}
        {reward ? <p className="mt-1 text-xs leading-5 text-zinc-200"><span className="font-semibold text-pink-200">Reward. </span>{reward}</p> : null}
        <div className="mt-3 flex flex-wrap gap-2">
          {onToggleDone ? (
            <label className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-3 text-xs font-semibold text-zinc-100">
              <input
                type="checkbox"
                checked={done}
                onChange={onToggleDone}
                className="h-4 w-4 accent-emerald-400"
              />
              Found
            </label>
          ) : null}
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            className="min-h-10 rounded-full border border-violet-300/40 px-3 text-xs font-semibold text-violet-50 disabled:opacity-40"
          >
            Next in category
          </button>
          <button
            type="button"
            onClick={copyLink}
            className="min-h-10 rounded-full border border-white/20 px-3 text-xs font-semibold text-zinc-100"
          >
            {copied ? "Copied" : "Copy exact map link"}
          </button>
          {pin.shortUrl ? (
            <a
              href={pin.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center rounded-full bg-fuchsia-500 px-3 text-xs font-semibold text-white"
            >
              Watch the Short
            </a>
          ) : null}
        </div>
        {pin.href ? (
          <Link href={pin.href} className="mt-3 inline-flex rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 py-1.5 text-xs font-semibold text-white">
            Open the guide
          </Link>
        ) : null}
      </div>
    </article>
  );
}
