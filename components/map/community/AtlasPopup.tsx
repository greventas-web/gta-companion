"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import DesignedPlate from "@/components/media/DesignedPlate";
import { CategoryMark } from "@/components/map/community/category-icons";
import { LandmarkMark, landmarkLabel, landmarkTrackId, type LandmarkIconId } from "@/components/map/community/landmark-icons";
import { mapPinHref } from "@/components/map/MapPinLink";
import { landscapeFitClass } from "@/lib/images/fit";
import { pinFact } from "@/lib/map/pin-facts";
import { LAYER_DEFS } from "@/lib/map/layers-core";
import {
  landmarkTitle,
  MAP_CATEGORIES,
  type CompanionPin,
  type LandmarkRecord,
} from "@/lib/map/model";

export type AtlasSelection =
  | { kind: "companion"; pin: CompanionPin }
  | { kind: "landmark"; landmark: LandmarkRecord; icon: LandmarkIconId };

type Props = {
  selection: AtlasSelection;
  done: boolean;
  index: number;
  total: number;
  onToggleDone: () => void;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
};

function formatCoord(x: number, y: number) {
  return `${Math.round(x)}, ${Math.round(y)}`;
}

export default function AtlasPopup({
  selection,
  done,
  index,
  total,
  onToggleDone,
  onPrev,
  onNext,
  onClose,
}: Props) {
  const titleId = useId();
  const [copied, setCopied] = useState(false);

  const companion = selection.kind === "companion" ? selection.pin : null;
  const landmark = selection.kind === "landmark" ? selection.landmark : null;
  const fact = companion ? pinFact(companion.category) : null;
  const category = companion ? MAP_CATEGORIES.find((item) => item.id === companion.category) : null;
  const landmarkNames = landmark ? landmarkTitle(landmark.name) : null;
  const title = companion?.title ?? landmarkNames?.title ?? "Place";
  const region = companion?.role || companion?.description?.split(".")[0] || landmarkNames?.area || "";
  const photo = companion?.photo?.src ?? fact?.photo;
  const photoAlt = companion?.photo?.alt ?? fact?.alt ?? title;
  const href =
    companion?.href ??
    (companion ? LAYER_DEFS.find((layer) => layer.id === companion.category)?.href ?? null : null);
  const link = companion ? mapPinHref(companion.id, companion.category) : landmark ? mapPinHref(landmarkTrackId(landmark.id)) : null;
  const x = companion?.x ?? landmark?.x ?? 0;
  const y = companion?.y ?? landmark?.y ?? 0;
  const notes = companion?.howTo || fact?.how || companion?.description || (landmark ? "A gtadb.org landmark, CC BY 4.0." : "");
  const reward = fact?.reward;

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyLink() {
    if (!link || typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(new URL(link, window.location.origin).toString());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article
      className="overflow-hidden rounded-2xl border border-pink-400/30 bg-[#120816] text-white shadow-2xl"
      aria-labelledby={titleId}
    >
      <div className="relative h-32 w-full md:aspect-video md:h-auto">
        {photo ? (
          <Image src={photo} alt={photoAlt} fill sizes="340px" className={landscapeFitClass(photo)} />
        ) : (
          <DesignedPlate title={title} kind="location" />
        )}
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-100">
              {companion ? (
                <CategoryMark id={companion.category} />
              ) : (
                <LandmarkMark id={selection.kind === "landmark" ? selection.icon : "place"} />
              )}
              {companion ? category?.label ?? "Place" : landmarkLabel(selection.kind === "landmark" ? selection.icon : "place")}
            </p>
            <h2 id={titleId} className="mt-1.5 text-base font-semibold leading-5">
              {title}
            </h2>
            <p className="mt-1 text-[11px] text-zinc-400">
              {region ? `${region} · ` : ""}
              {formatCoord(x, y)}
            </p>
            {href ? (
              <Link
                href={href}
                className="mt-2 inline-flex rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 py-1.5 text-xs font-semibold text-white"
              >
                Open page
              </Link>
            ) : null}
          </div>
          <button type="button" onClick={onClose} className="shrink-0 px-1 py-1 text-xs text-zinc-400">
            Close
          </button>
        </div>
        {notes ? <p className="mt-2 text-xs leading-5 text-zinc-300">{notes}</p> : null}
        {reward ? (
          <p className="mt-1 text-xs leading-5 text-zinc-200">
            <span className="font-semibold text-pink-200">Reward. </span>
            {reward}
          </p>
        ) : null}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <label className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-3 text-xs font-semibold text-zinc-100">
            <input type="checkbox" checked={done} onChange={onToggleDone} className="h-4 w-4 accent-emerald-400" />
            Found
          </label>
          <div className="inline-flex min-h-10 items-center overflow-hidden rounded-full border border-white/20">
            <button type="button" onClick={onPrev} className="px-3 text-xs font-semibold text-zinc-100" aria-label="Previous marker">
              Prev
            </button>
            <span className="border-x border-white/10 px-2 text-[11px] tabular-nums text-zinc-300">
              {total === 0 ? "0 / 0" : `${index} / ${total}`}
            </span>
            <button type="button" onClick={onNext} className="px-3 text-xs font-semibold text-zinc-100" aria-label="Next marker">
              Next
            </button>
          </div>
          <button
            type="button"
            onClick={copyLink}
            className="min-h-10 min-w-[10.5rem] rounded-full border border-white/20 px-3 text-xs font-semibold text-zinc-100"
          >
            {copied ? "Copied" : "Copy exact map link"}
          </button>
        </div>
        {companion?.sourceLabel ? (
          <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-zinc-500">{companion.sourceLabel}</p>
        ) : null}
      </div>
    </article>
  );
}
