"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { CATEGORY_COLOR, MAP_CATEGORIES, type CompanionPin, type PinPhoto } from "@/lib/map/model";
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
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const closePhoto = useCallback(() => setExpanded(false), []);
  const titleId = useId();
  const category = MAP_CATEGORIES.find((item) => item.id === pin.category);
  const link = mapPinHref(pin.id);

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
      <button
        type="button"
        onClick={() => setExpanded(true)}
        className="block w-full text-left"
        aria-label={`Show the full photo of ${pin.title}`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          sizes="(max-width: 767px) 92vw, 308px"
          className="h-36 w-full object-cover"
        />
      </button>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-100">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: CATEGORY_COLOR[pin.category] }}
                aria-hidden
              />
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
            {copied ? "Copied" : "Copy link"}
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
      {expanded ? <FullPhoto photo={photo} title={pin.title} onClose={closePhoto} /> : null}
    </article>
  );
}

function FullPhoto({ photo, title, onClose }: { photo: PinPhoto; title: string; onClose: () => void }) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 p-3 sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Photo of ${title}`}
        className="relative z-10 flex max-h-full flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="relative"
          style={{
            width: `min(calc(100vw - 1.5rem), calc(85dvh * ${photo.width} / ${photo.height}))`,
            aspectRatio: `${photo.width} / ${photo.height}`,
          }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            priority
            sizes="100vw"
            className="h-full w-full rounded-xl object-contain"
          />
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-3 min-h-10 rounded-full bg-white px-4 text-sm font-semibold text-black"
        >
          Close photo
        </button>
      </div>
    </div>,
    document.body
  );
}
