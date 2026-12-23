"use client";

import type { ReactNode, RefObject } from "react";
import Link from "next/link";
import { CategoryMark } from "@/components/map/community/category-icons";
import { LandmarkMark } from "@/components/map/community/landmark-icons";
import {
  LANDMARK_FILTERS,
  MAP_CATEGORIES,
  MAP_GROUPS,
  type LandmarkFilterId,
  type MapCategoryId,
} from "@/lib/map/model";
import { LAYER_DEFS } from "@/lib/map/layers-core";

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
  found: number;
  total: number;
  pct: number;
  hideFound: boolean;
  onToggleHideFound: () => void;
  search: string;
  onSearch: (value: string) => void;
  hits: SearchHit[];
  totals: Record<MapCategoryId, Totals>;
  layersLoading: boolean;
  enabled: (id: MapCategoryId) => boolean;
  onToggle: (id: MapCategoryId) => void;
  onOnly: (id: MapCategoryId) => void;
  onSetGroup: (ids: MapCategoryId[], on: boolean) => void;
  onShowAll: () => void;
  onHideAll: () => void;
  onResetKeyPoints: () => void;
  keyPointsOn: boolean;
  keyPointCount: number;
  onToggleKeyPoints: () => void;
  landmarkTotals: Record<LandmarkFilterId, Totals>;
  landmarkOn: (id: LandmarkFilterId) => boolean;
  onToggleLandmark: (id: LandmarkFilterId) => void;
  onOnlyLandmark: (id: LandmarkFilterId) => void;
  landmarksReady: boolean;
  children?: ReactNode;
};

function Count({ total, loading }: { found: number; total: number; loading: boolean }) {
  if (loading) return <span className="w-8 shrink-0 text-right text-[11px] text-zinc-500">…</span>;
  return (
    <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-zinc-100">
      {total.toLocaleString("en-US")}
    </span>
  );
}

export default function LayerPanel(props: Props) {
  const {
    open,
    onClose,
    asideRef,
    found,
    total,
    pct,
    hideFound,
    onToggleHideFound,
    search,
    onSearch,
    hits,
    totals,
    layersLoading,
    enabled,
    onToggle,
    onOnly,
    onSetGroup,
    onShowAll,
    onHideAll,
    onResetKeyPoints,
    keyPointsOn,
    keyPointCount,
    onToggleKeyPoints,
    landmarkTotals,
    landmarkOn,
    onToggleLandmark,
    onOnlyLandmark,
    landmarksReady,
    children,
  } = props;

  return (
    <>
      {open ? (
        <button
          type="button"
          aria-label="Close layers"
          className="absolute inset-0 z-[440] bg-black/45 md:hidden"
          onClick={onClose}
        />
      ) : null}
      <aside
        ref={asideRef}
        id="map-layers"
        aria-label="Map layers"
        className={`${
          open ? "flex" : "hidden"
        } absolute inset-x-0 bottom-0 z-[460] max-h-[78%] flex-col overflow-hidden rounded-t-[28px] border border-white/10 bg-[#0c0714]/98 text-white shadow-2xl md:inset-y-3 md:left-3 md:right-auto md:bottom-3 md:max-h-none md:w-[340px] md:rounded-3xl`}
      >
        <div className="mx-auto mt-2 h-1.5 w-12 rounded-full bg-white/20 md:hidden" aria-hidden />
        <div className="shrink-0 space-y-3 border-b border-white/10 p-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">Leonida map</p>
              <p className="mt-1 text-sm font-semibold text-white">Add layers when you need them</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close layers"
              className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100"
            >
              Close
            </button>
          </div>
          <label className="relative block">
            <span className="sr-only">Search the map</span>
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
              onClick={onResetKeyPoints}
              className="rounded-full bg-pink-500 px-3 py-1.5 text-xs font-semibold text-white"
            >
              Key Points only
            </button>
            <button
              type="button"
              onClick={onShowAll}
              className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100"
            >
              Show all
            </button>
            <button
              type="button"
              onClick={onHideAll}
              className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100"
            >
              Clear
            </button>
            <button
              type="button"
              aria-pressed={hideFound}
              onClick={onToggleHideFound}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${hideFound ? "bg-pink-500 text-white" : "border border-white/20 text-zinc-100"}`}
            >
              Hide found
            </button>
          </div>
          {total > 0 ? (
            <div>
              <div className="mb-1 flex items-center justify-between text-[11px] text-zinc-400">
                <span>
                  {found.toLocaleString("en-US")} of {total.toLocaleString("en-US")} found
                </span>
                <span>{pct}%</span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="h-full rounded-full bg-gradient-to-r from-pink-500 to-violet-500" style={{ width: `${pct}%` }} />
              </div>
            </div>
          ) : null}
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
            <label className="flex items-center gap-2 rounded-xl px-1 py-2">
              <input
                type="checkbox"
                checked={keyPointsOn}
                onChange={onToggleKeyPoints}
                className="h-4 w-4 accent-pink-400"
              />
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pink-400 text-[10px] font-black text-[#160818]">
                K
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-zinc-100">Key Points</span>
                <span className="block truncate text-[10px] text-zinc-500">Major regions and top landmarks</span>
              </span>
              <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold tabular-nums">
                {keyPointCount}
              </span>
            </label>
          </section>

          {MAP_GROUPS.map((group) => {
            const items = MAP_CATEGORIES.filter((item) => item.group === group.id);
            if (items.length === 0) return null;
            const on = items.filter((item) => enabled(item.id)).length;
            return (
              <section key={group.id}>
                <div className="mb-1 flex items-center justify-between gap-2 px-1">
                  <h2 className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">{group.label}</h2>
                  <button
                    type="button"
                    onClick={() => onSetGroup(items.map((item) => item.id), on < items.length)}
                    className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-pink-100 hover:bg-white/10"
                  >
                    {on < items.length ? "All on" : "All off"}
                  </button>
                </div>
                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const row = totals[item.id];
                    const guideHref = LAYER_DEFS.find((layer) => layer.id === item.id)?.href;
                    return (
                      <li key={item.id} className="flex items-center gap-1 rounded-xl py-0.5">
                        <label className="flex min-w-0 flex-1 items-center gap-2 px-1">
                          <input
                            type="checkbox"
                            checked={enabled(item.id)}
                            onChange={() => onToggle(item.id)}
                            className="h-4 w-4 accent-pink-400"
                          />
                          <CategoryMark id={item.id} />
                          <span className="min-w-0">
                            <span className="block truncate text-sm text-zinc-100">{item.label}</span>
                            <span className="block truncate text-[10px] text-zinc-500">{item.blurb}</span>
                          </span>
                        </label>
                        {guideHref ? (
                          <Link
                            href={guideHref}
                            className="shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-pink-200 hover:bg-white/10"
                          >
                            Guide
                          </Link>
                        ) : null}
                        <Count found={row.found} total={row.total} loading={Boolean(item.layer) && layersLoading} />
                        <button
                          type="button"
                          onClick={() => onOnly(item.id)}
                          className="shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-pink-200 hover:bg-white/10"
                          aria-label={`Only ${item.label}`}
                        >
                          Only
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
            <ul className="space-y-0.5">
              {LANDMARK_FILTERS.map((item) => {
                const row = landmarkTotals[item.id];
                return (
                  <li key={item.id} className="flex items-center gap-1 rounded-xl py-0.5">
                    <label className="flex min-w-0 flex-1 items-center gap-2 px-1">
                      <input
                        type="checkbox"
                        checked={landmarkOn(item.id)}
                        onChange={() => onToggleLandmark(item.id)}
                        className="h-4 w-4 accent-pink-400"
                      />
                      <LandmarkMark id={item.id} />
                      <span className="min-w-0 truncate text-sm text-zinc-100">{item.label}</span>
                    </label>
                    <Count found={row.found} total={row.total} loading={!landmarksReady} />
                    <button
                      type="button"
                      onClick={() => onOnlyLandmark(item.id)}
                      className="shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-pink-200 hover:bg-white/10"
                      aria-label={`Only ${item.label}`}
                    >
                      Only
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-1 px-1 text-[11px] leading-4 text-zinc-500">
              {landmarksReady
                ? "Street-level gtadb.org landmarks. Off until you turn a type on. Nearby pins group into numbered badges when zoomed out."
                : "Loading landmarks…"}
            </p>
          </section>
          {children}
        </div>
      </aside>
    </>
  );
}
