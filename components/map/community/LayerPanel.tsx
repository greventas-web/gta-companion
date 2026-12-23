"use client";

import type { ReactNode, RefObject } from "react";
import { CategoryMark } from "@/components/map/community/category-icons";
import { LandmarkMark } from "@/components/map/community/landmark-icons";
import {
  MAP_CATEGORIES,
  MAP_GROUPS,
  type LandmarkFilterId,
  type MapCategoryId,
} from "@/lib/map/model";

type Totals = { found: number; total: number };

type SearchHit = {
  key: string;
  title: string;
  subtitle: string;
  onPick: () => void;
};

type Props = {
  open: boolean;
  onClose: () => void;
  asideRef: RefObject<HTMLElement | null>;
  search: string;
  onSearch: (value: string) => void;
  hits: SearchHit[];
  totals: Record<MapCategoryId, Totals>;
  layersLoading: boolean;
  enabled: (id: MapCategoryId) => boolean;
  onToggle: (id: MapCategoryId) => void;
  onShowAll: () => void;
  onKeyPointsOnly: () => void;
  onClear: () => void;
  keyPointsOn: boolean;
  onToggleKeyPoints: () => void;
  keyPointCount: number;
  landmarksOn: boolean;
  onToggleLandmarks: () => void;
  landmarkCount: number;
  landmarksReady: boolean;
  children?: ReactNode;
};

function Count({ total, loading }: { total: number; loading: boolean }) {
  if (loading) return <span className="w-10 shrink-0 text-right text-[11px] text-zinc-500">…</span>;
  return (
    <span className="w-10 shrink-0 text-right text-[11px] font-semibold tabular-nums text-zinc-300">
      {total.toLocaleString("en-US")}
    </span>
  );
}

export default function LayerPanel(props: Props) {
  const {
    open,
    onClose,
    asideRef,
    search,
    onSearch,
    hits,
    totals,
    layersLoading,
    enabled,
    onToggle,
    onShowAll,
    onKeyPointsOnly,
    onClear,
    keyPointsOn,
    onToggleKeyPoints,
    keyPointCount,
    landmarksOn,
    onToggleLandmarks,
    landmarkCount,
    landmarksReady,
    children,
  } = props;

  return (
    <>
      {open ? (
        <button
          type="button"
          aria-label="Close layers"
          className="fixed inset-0 z-[1040] bg-black/55 md:hidden"
          onClick={onClose}
        />
      ) : null}
      <aside
        ref={asideRef}
        id="map-layers"
        aria-label="Map layers"
        className={`${open ? "flex" : "hidden"} fixed inset-x-0 bottom-0 z-[1200] max-h-[78dvh] flex-col overflow-hidden rounded-t-[28px] border border-pink-400/25 bg-[#0c0714]/98 text-white shadow-2xl md:absolute md:inset-y-3 md:left-3 md:right-auto md:top-3 md:z-[1100] md:max-h-none md:w-[340px] md:rounded-3xl`}
      >
        <div className="mx-auto mt-2 h-1.5 w-12 rounded-full bg-white/20 md:hidden" aria-hidden />
        <div className="shrink-0 space-y-3 border-b border-white/10 p-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">GTA Companion</p>
              <p className="mt-1 text-base font-semibold text-white">Leonida map</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Hide layers"
              className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100"
            >
              Close
            </button>
          </div>
          <label className="relative hidden md:block">
            <span className="sr-only">Search locations, safes, cars</span>
            <input
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              placeholder="Search locations, safes, cars..."
              className="w-full rounded-2xl border border-white/10 bg-black/50 px-3 py-2.5 text-sm outline-none ring-pink-400/40 placeholder:text-zinc-500 focus:ring-2"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onKeyPointsOnly}
              className="rounded-full bg-pink-500 px-3 py-1.5 text-xs font-semibold text-white"
            >
              Key Points Only
            </button>
            <button type="button" onClick={onShowAll} className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100">
              Show All
            </button>
            <button type="button" onClick={onClear} className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100">
              Clear
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-3 pb-8">
          {search.trim() ? (
            <ul className="space-y-1">
              {hits.map((hit) => (
                <li key={hit.key}>
                  <button type="button" onClick={hit.onPick} className="w-full rounded-xl px-2 py-2 text-left hover:bg-white/5">
                    <span className="block truncate text-sm font-medium">{hit.title}</span>
                    <span className="block truncate text-[11px] text-zinc-400">{hit.subtitle}</span>
                  </button>
                </li>
              ))}
              {hits.length === 0 ? <li className="px-2 py-2 text-xs text-zinc-500">Nothing matches that search.</li> : null}
            </ul>
          ) : null}

          <section>
            <h2 className="mb-1 px-1 text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">Start here</h2>
            <button
              type="button"
              onClick={onToggleKeyPoints}
              aria-pressed={keyPointsOn}
              className={`flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left ${keyPointsOn ? "bg-pink-500/15" : "hover:bg-white/5"}`}
            >
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pink-400 text-[10px] font-black text-[#160818]">★</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-zinc-100">Key Points</span>
                <span className="block truncate text-[10px] text-zinc-500">Major regions and landmarks</span>
              </span>
              <Count total={keyPointCount} loading={false} />
            </button>
          </section>

          {MAP_GROUPS.map((group) => {
            const items = MAP_CATEGORIES.filter((item) => item.group === group.id);
            if (items.length === 0) return null;
            return (
              <section key={group.id}>
                <h2 className="mb-1 px-1 text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">{group.label}</h2>
                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const row = totals[item.id];
                    const on = enabled(item.id);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => onToggle(item.id)}
                          aria-pressed={on}
                          className={`flex w-full items-center gap-2 rounded-xl px-2 py-1.5 text-left ${on ? "bg-white/10" : "hover:bg-white/5"}`}
                        >
                          <CategoryMark id={item.id} />
                          <span className="min-w-0 flex-1 truncate text-sm text-zinc-100">{item.label}</span>
                          <Count total={row.total} loading={Boolean(item.layer) && layersLoading} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}

          <section>
            <h2 className="mb-1 px-1 text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">Landmarks</h2>
            <button
              type="button"
              onClick={onToggleLandmarks}
              aria-pressed={landmarksOn}
              className={`flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left ${landmarksOn ? "bg-white/10" : "hover:bg-white/5"}`}
            >
              <LandmarkMark id="landmark" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-zinc-100">All landmarks</span>
                <span className="block truncate text-[10px] text-zinc-500">Hotels, shops, and named places</span>
              </span>
              <Count total={landmarkCount} loading={!landmarksReady} />
            </button>
            <p className="mt-1 px-1 text-[11px] leading-4 text-zinc-500">
              {landmarksReady
                ? "Landmark icons stay grouped until you zoom in. CC BY 4.0."
                : "Loading landmarks…"}
            </p>
          </section>
          {children}
        </div>
      </aside>
    </>
  );
}

export type { LandmarkFilterId };
