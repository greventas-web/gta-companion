import Link from "next/link";
import type { ReactNode } from "react";

import Image from "next/image";
import { PhotoThumb, type GalleryShot } from "@/components/media/ShotLightbox";
import { landscapeFitClass } from "@/lib/images/fit";
import { fallbackPhoto } from "@/lib/images/siteFallbacks";
import { mapPinHref } from "@/components/map/MapPinLink";
import { TrackButton, TrackProgress } from "@/components/simple/Track";

export type AnchorEntry = {
  id: string;
  name: string;
  value?: string;
  line?: string;
  facts?: readonly { label: string; value: string }[];
  pin?: string;
  shot?: GalleryShot;
  extra?: ReactNode;
  /** Progress tracking id (same ids the old item pages used). */
  trackId?: string;
};

/** Pulls out facts that read the same on every entry, so they show once. */
export function splitSharedFacts(entries: readonly AnchorEntry[]) {
  if (entries.length < 2) return { shared: [] as { label: string; value: string }[], entries };
  const first = entries[0].facts ?? [];
  const shared = first.filter((fact) =>
    entries.every((entry) => (entry.facts ?? []).some((other) => other.label === fact.label && other.value === fact.value))
  );
  const sharedKeys = new Set(shared.map((fact) => `${fact.label}\u0000${fact.value}`));
  return {
    shared,
    entries: entries.map((entry) => ({
      ...entry,
      facts: (entry.facts ?? []).filter((fact) => !sharedKeys.has(`${fact.label}\u0000${fact.value}`)),
    })),
  };
}

/**
 * Every entry of a merged page as its own anchored block (for example
 * /collectibles/card-sets#vice-city-flamingos), so old one-line pages can
 * redirect here without losing anything.
 */
export default function AnchorList({
  heading,
  entries,
  intro,
  headingId,
}: {
  heading: string;
  entries: readonly AnchorEntry[];
  intro?: string;
  headingId?: string;
}) {
  const { shared, entries: rows } = splitSharedFacts(entries);
  return (
    <section id={headingId} className="mt-10 max-w-4xl scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl">
          {heading}
          {heading.includes(String(entries.length)) ? null : <span className="text-zinc-500"> ({entries.length})</span>}
        </h2>
        {entries.some((entry) => entry.trackId) ? (
          <TrackProgress ids={entries.flatMap((entry) => (entry.trackId ? [entry.trackId] : []))} />
        ) : null}
      </div>
      {intro ? <p className="mt-3 max-w-3xl text-[15px] leading-7 text-zinc-300">{intro}</p> : null}
      {shared.length > 0 ? (
        <dl className="mt-4 grid gap-x-6 gap-y-1 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm sm:grid-cols-[auto_1fr]">
          {shared.map((fact) => (
            <div key={fact.label} className="contents">
              <dt className="font-black text-zinc-400">{fact.label}</dt>
              <dd className="text-zinc-200">{fact.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <ol data-card-grid={heading} className="mt-5 grid gap-3 sm:grid-cols-2">
        {rows.map((entry) => {
          const href = entry.pin ? mapPinHref(entry.pin) : undefined;
          return (
            <li
              key={entry.id}
              id={entry.id}
              data-card="1"
              data-img-status="photo"
              data-img-src={entry.shot?.src || fallbackPhoto(entry.name, "activity").src}
              className="scroll-mt-28 overflow-hidden rounded-[22px] border border-white/10 bg-[#0c0c10] shadow-[0_18px_40px_-30px_rgba(0,0,0,.85)]"
            >
              <div className="relative aspect-video bg-[#08080A]">
                {entry.shot ? (
                  <PhotoThumb shot={entry.shot} className="absolute inset-0 block h-full w-full" />
                ) : (
                  <Image src={fallbackPhoto(entry.name, "activity").src} alt={entry.name} fill sizes="(max-width: 640px) 100vw, 320px" className={landscapeFitClass(fallbackPhoto(entry.name, "activity").src)} />
                )}
              </div>
              <div className="px-4 py-4">
              <h3 className="text-lg font-black leading-6 text-white">
                {entry.name}
                {entry.value ? <span className="ml-2 align-middle text-xs font-bold text-emerald-200">{entry.value}</span> : null}
              </h3>
              {entry.shot?.credit ? <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">{entry.shot.credit}</p> : null}
              {entry.line ? <p className="mt-1.5 text-[15px] leading-6 text-zinc-300">{entry.line}</p> : null}
              {entry.facts && entry.facts.length > 0 ? (
                <dl className="mt-2 space-y-1 text-sm leading-6">
                  {entry.facts.map((fact) => (
                    <div key={fact.label + fact.value}>
                      <dt className="inline font-bold text-zinc-400">{fact.label}: </dt>
                      <dd className="inline text-zinc-200">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {entry.extra}
              {entry.trackId ? (
                <div className="mt-3">
                  <TrackButton id={entry.trackId} label={entry.name} labeled />
                </div>
              ) : null}
              {href ? (
                <Link href={href} className="mt-3 inline-flex min-h-11 items-center rounded-full border border-pink-300/40 bg-pink-500/15 px-4 text-sm font-bold text-pink-100 transition hover:bg-pink-500/25 active:scale-[0.98]">
                  View exact spot on Map
                </Link>
              ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function UpdatedLine({ updated = "2026-12-29" }: { updated?: string }) {
  const label = new Date(`${updated}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  return (
    <p className="mt-4 max-w-3xl text-sm font-semibold text-zinc-400">
      Unofficial fan guide · <time dateTime={updated}>Last updated {label}</time> · No spoilers past Chapter 3
    </p>
  );
}

export function NotConfirmed({ children }: { children: ReactNode }) {
  return (
    <aside role="note" className="mt-5 max-w-3xl rounded-2xl border border-amber-300/30 bg-amber-400/10 px-5 py-4">
      <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-200">Still being checked</p>
      <p className="mt-2 text-base leading-7 text-amber-50">{children}</p>
    </aside>
  );
}

/** A plain written section with an anchor id. */
export function ProseSection({ id, heading, paragraphs, children }: { id?: string; heading: string; paragraphs: readonly string[]; children?: ReactNode }) {
  return (
    <section id={id} className="mt-12 max-w-3xl scroll-mt-24">
      <h2 className="text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">{heading}</h2>
      <div className="mt-4 space-y-4">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base leading-8 text-zinc-200 sm:text-lg">
            {paragraph}
          </p>
        ))}
      </div>
      {children}
    </section>
  );
}
