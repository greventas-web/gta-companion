"use client";

import Image from "next/image";
import { landscapeFitClass } from "@/lib/images/fit";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type GalleryShot = {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  width?: number;
  height?: number;
};

export function ShotLightbox({
  shots,
  index,
  onClose,
  onIndex,
}: {
  shots: readonly GalleryShot[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const shot = shots[index];
  const several = shots.length > 1;

  const go = useCallback(
    (delta: number) => {
      if (!several) return;
      onIndex((index + delta + shots.length) % shots.length);
    },
    [index, onIndex, several, shots.length]
  );

  useEffect(() => {
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose]);

  const startX = useRef(0);
  function onTouchStart(event: React.TouchEvent) {
    startX.current = event.changedTouches[0]?.clientX ?? 0;
  }
  function onTouchEnd(event: React.TouchEvent) {
    const dx = (event.changedTouches[0]?.clientX ?? 0) - startX.current;
    if (dx > 48) go(-1);
    if (dx < -48) go(1);
  }

  if (!shot || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/80 p-3 sm:items-center sm:p-8" role="presentation" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[#07020f] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="relative min-h-[42dvh] flex-1 bg-black">
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-contain opacity-100"
            priority
          />
        </div>
        <div className="flex items-start justify-between gap-3 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p id={titleId} className="text-sm font-semibold leading-6 text-zinc-100">
              {shot.caption || shot.alt}
            </p>
            {shot.credit ? <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">{shot.credit}</p> : null}
            {several ? (
              <p className="mt-1 text-xs font-semibold text-zinc-500">
                {index + 1} of {shots.length}
              </p>
            ) : null}
          </div>
          <div className="flex shrink-0 gap-2">
            {several ? (
              <>
                <button type="button" className="min-h-11 min-w-11 rounded-full border border-white/15 text-sm font-bold text-white" onClick={() => go(-1)} aria-label="Previous photo">
                  ‹
                </button>
                <button type="button" className="min-h-11 min-w-11 rounded-full border border-white/15 text-sm font-bold text-white" onClick={() => go(1)} aria-label="Next photo">
                  ›
                </button>
              </>
            ) : null}
            <button ref={closeRef} type="button" className="min-h-11 rounded-full bg-white px-4 text-sm font-bold text-black" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

/** Thumbnail that opens the lightbox. One real photo is enough. Duplicates are not added. */
export function PhotoThumb({
  shot,
  shots,
  className = "relative aspect-video w-full",
}: {
  shot: GalleryShot;
  shots?: readonly GalleryShot[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const gallery = (shots && shots.length > 0 ? shots : [shot]).filter((item, i, all) => all.findIndex((other) => other.src === item.src) === i);
  const start = Math.max(0, gallery.findIndex((item) => item.src === shot.src));

  return (
    <>
      <button
        type="button"
        className={`block overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${className}`}
        onClick={() => {
          setIndex(start);
          setOpen(true);
        }}
        aria-label={`Open photos: ${shot.alt}`}
      >
        <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 640px) 100vw, 480px" className={landscapeFitClass(shot.src)} loading="lazy" />
      </button>
      {open ? <ShotLightbox shots={gallery} index={index} onClose={() => setOpen(false)} onIndex={setIndex} /> : null}
    </>
  );
}
