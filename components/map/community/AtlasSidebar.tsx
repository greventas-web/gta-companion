"use client";

import { useMemo, useState, type ReactNode, type RefObject } from "react";
import { CategoryMark } from "@/components/map/community/category-icons";
import { LandmarkMark, landmarkLabel, landmarkTrackId, type LandmarkIconId } from "@/components/map/community/landmark-icons";
import {
  LANDMARK_FILTERS,
  landmarkTitle,
  MAP_CATEGORIES,
  MAP_GROUPS,
  type CompanionPin,
  type LandmarkRecord,
  type MapCategoryId,
} from "@/lib/map/model";
import { isKeyPointId } from "@/src/data/map/key-points";
import ProgressBackup from "@/components/progress/ProgressBackup";

type Totals = { found: number; total: number };
type TabId = "all" | "keypoints" | "tracked";

export type AtlasSidebarProps = {
  open: boolean;
  onClose: () => void;
  asideRef: RefObject<HTMLElement | null>;
  tab: TabId;
  onTab: (tab: TabId) => void;
  catalog: CompanionPin[];
  landmarks: LandmarkRecord[];
  totals: Record<MapCategoryId, Totals>;
  layersLoading: boolean;
  landmarksReady: boolean;
  enabled: (id: MapCategoryId) => boolean;
  onToggle: (id: MapCategoryId) => void;
  onShowAll: () => void;
  onHideAll: () => void;
  hideFound: boolean;
  onHideFound: (value: boolean) => void;
  keyPointsOn: boolean;
  onToggleKeyPoints: () => void;
  landmarksOn: boolean;
  onToggleLandmarks: () => void;
  tracked: Set<string>;
  pinTrackId: (pin: CompanionPin) => string;
  onPickPin: (pin: CompanionPin) => void;
  onPickLandmark: (landmark: LandmarkRecord, icon: LandmarkIconId) => void;
  onTogglePin: (pin: CompanionPin) => void;
  onToggleLandmark: (landmark: LandmarkRecord) => void;
  onMarkCategory: (id: MapCategoryId, found: boolean) => void;
  children?: ReactNode;
};

function EyeButton({
  on,
  label,
  onClick,
}: {
  on: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={on}
      onClick={onClick}
      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${on ? "text-pink-200" : "text-zinc-500"}`}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        {on ? (
          <>
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </>
        ) : (
          <>
            <path d="M3 3l18 18" />
            <path d="M10.6 10.6A3 3 0 0 0 12 15a3 3 0 0 0 2.4-4.8" />
            <path d="M9.9 5.1A11 11 0 0 1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-3.2 3.8" />
            <path d="M6.1 6.1C3.8 7.8 2 12 2 12s3.5 7 10 7c1.4 0 2.7-.3 3.9-.8" />
          </>
        )}
      </svg>
    </button>
  );
}

export default function AtlasSidebar(props: AtlasSidebarProps) {
  const {
    open,
    onClose,
    asideRef,
    tab,
    onTab,
    catalog,
    landmarks,
    totals,
    layersLoading,
    landmarksReady,
    enabled,
    onToggle,
    onShowAll,
    onHideAll,
    hideFound,
    onHideFound,
    keyPointsOn,
    onToggleKeyPoints,
    landmarksOn,
    onToggleLandmarks,
    tracked,
    pinTrackId,
    onPickPin,
    onPickLandmark,
    onTogglePin,
    onToggleLandmark,
    onMarkCategory,
    children,
  } = props;

  const [expanded, setExpanded] = useState<string | null>(null);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const pinsByCategory = useMemo(() => {
    const map = new Map<MapCategoryId, CompanionPin[]>();
    for (const pin of catalog) {
      const list = map.get(pin.category) ?? [];
      list.push(pin);
      map.set(pin.category, list);
    }
    for (const list of map.values()) list.sort((a, b) => a.title.localeCompare(b.title));
    return map;
  }, [catalog]);

  const keyPoints = useMemo(
    () => catalog.filter((pin) => isKeyPointId(pin.id)).sort((a, b) => a.title.localeCompare(b.title)),
    [catalog]
  );

  const trackedPins = useMemo(
    () => catalog.filter((pin) => tracked.has(pinTrackId(pin))).sort((a, b) => a.title.localeCompare(b.title)),
    [catalog, pinTrackId, tracked]
  );

  const foundTotal = trackedPins.length;
  const catalogTotal = catalog.length;

  function groupOn(groupId: string) {
    const items = MAP_CATEGORIES.filter((item) => item.group === groupId && (totals[item.id]?.total ?? 0) > 0);
    return items.length > 0 && items.every((item) => enabled(item.id));
  }

  function toggleGroup(groupId: string) {
    const items = MAP_CATEGORIES.filter((item) => item.group === groupId && (totals[item.id]?.total ?? 0) > 0);
    const turnOn = !groupOn(groupId);
    for (const item of items) {
      if (enabled(item.id) !== turnOn) onToggle(item.id);
    }
  }

  return (
    <>
      {open ? (
        <button
          type="button"
          aria-label="Close filters"
          className="fixed inset-0 z-[1040] bg-black/55 md:hidden"
          onClick={onClose}
        />
      ) : null}
      <aside
        ref={asideRef}
        id="map-layers"
        aria-label="Map filters"
        className={`atlas-sidebar ${open ? "flex" : "hidden"} fixed inset-x-0 bottom-0 z-[1200] max-h-[82dvh] flex-col overflow-hidden rounded-t-[28px] border border-pink-400/25 text-white shadow-2xl md:absolute md:inset-y-0 md:left-0 md:right-auto md:z-[1100] md:max-h-none md:w-[340px] md:rounded-none md:border-y-0 md:border-l-0`}
      >
        <div className="mx-auto mt-2 h-1.5 w-12 rounded-full bg-white/20 md:hidden" aria-hidden />
        <div className="shrink-0 space-y-3 border-b border-white/10 px-4 py-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">GTA Companion</p>
              <p className="mt-1 text-base font-semibold text-white">Leonida atlas</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Hide filters"
              className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1 rounded-2xl bg-black/40 p-1">
            {(
              [
                ["all", "All"],
                ["keypoints", "Key Points"],
                ["tracked", "Tracked"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => onTab(id)}
                className={`rounded-xl px-2 py-1.5 text-xs font-semibold ${tab === id ? "bg-pink-500 text-white" : "text-zinc-300"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={onHideAll} className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100">
              Hide all
            </button>
            <button type="button" onClick={onShowAll} className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100">
              Show all
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={hideFound}
              onClick={() => onHideFound(!hideFound)}
              className="ml-auto inline-flex items-center gap-2 text-xs font-semibold text-zinc-100"
            >
              Hide found
              <span className="atlas-switch" aria-checked={hideFound} aria-hidden />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3 pb-8">
          {tab === "keypoints" ? (
            <section>
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">Key Points</h2>
                <EyeButton on={keyPointsOn} label="Toggle key points" onClick={onToggleKeyPoints} />
              </div>
              <ul className="space-y-0.5">
                {keyPoints.map((pin) => {
                  const done = tracked.has(pinTrackId(pin));
                  return (
                    <li key={pin.id} className="flex items-center gap-2 rounded-xl px-1 py-1 hover:bg-white/5">
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => onTogglePin(pin)}
                        className="h-4 w-4 accent-emerald-400"
                        aria-label={`Mark ${pin.title} found`}
                      />
                      <button type="button" onClick={() => onPickPin(pin)} className="min-w-0 flex-1 truncate text-left text-sm">
                        {pin.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}

          {tab === "tracked" ? (
            <section className="space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">Progress</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums">
                  {foundTotal} / {catalogTotal}
                </p>
                <p className="text-xs text-zinc-400">Found on this device. Sign in with Pro to sync.</p>
                <div className="mt-3">
                  <ProgressBackup compact />
                </div>
              </div>
              <ul className="space-y-0.5">
                {trackedPins.map((pin) => (
                  <li key={pin.id}>
                    <button
                      type="button"
                      onClick={() => onPickPin(pin)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-left text-sm hover:bg-white/5"
                    >
                      <span className="truncate">{pin.title}</span>
                      <span className="text-[11px] text-zinc-500">{MAP_CATEGORIES.find((item) => item.id === pin.category)?.label}</span>
                    </button>
                  </li>
                ))}
                {trackedPins.length === 0 ? <li className="px-2 py-2 text-xs text-zinc-500">Nothing marked found yet.</li> : null}
              </ul>
            </section>
          ) : null}

          {tab === "all" ? (
            <>
              <section>
                <div className="flex items-center gap-1 rounded-xl px-1 py-1">
                  <EyeButton on={keyPointsOn} label="Toggle key points" onClick={onToggleKeyPoints} />
                  <span
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0b0712] text-[11px] font-black text-white"
                    style={{ boxShadow: "0 0 0 1.5px #f472b6, 0 2px 6px rgba(0,0,0,0.45)" }}
                  >
                    ★
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm">Key Points</span>
                  <span className="text-[11px] tabular-nums text-zinc-400">{keyPoints.length}</span>
                </div>
              </section>

              {MAP_GROUPS.map((group) => {
                const items = MAP_CATEGORIES.filter((item) => item.group === group.id);
                const visibleItems = items.filter((item) => (totals[item.id]?.total ?? 0) > 0 || layersLoading);
                if (visibleItems.length === 0) return null;
                const collapsed = collapsedGroups[group.id] ?? false;
                return (
                  <section key={group.id}>
                    <div className="mb-1 flex items-center gap-1 px-1">
                      <EyeButton on={groupOn(group.id)} label={`Toggle ${group.label}`} onClick={() => toggleGroup(group.id)} />
                      <button
                        type="button"
                        onClick={() => setCollapsedGroups((current) => ({ ...current, [group.id]: !collapsed }))}
                        className="flex min-w-0 flex-1 items-center justify-between text-left"
                      >
                        <h2 className="truncate text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">{group.label}</h2>
                        <span className="text-zinc-500">{collapsed ? "+" : "–"}</span>
                      </button>
                    </div>
                    {collapsed ? null : (
                      <ul className="space-y-0.5">
                        {visibleItems.map((item) => {
                          const row = totals[item.id] ?? { found: 0, total: 0 };
                          const on = enabled(item.id);
                          const openList = expanded === item.id;
                          const pins = pinsByCategory.get(item.id) ?? [];
                          return (
                            <li key={item.id}>
                              <div className={`flex items-center gap-1 rounded-xl px-1 py-1 ${on ? "bg-white/10" : "hover:bg-white/5"}`}>
                                <EyeButton on={on} label={`Toggle ${item.label}`} onClick={() => onToggle(item.id)} />
                                <CategoryMark id={item.id} />
                                <button
                                  type="button"
                                  onClick={() => setExpanded(openList ? null : item.id)}
                                  className="min-w-0 flex-1 truncate text-left text-sm text-zinc-100"
                                >
                                  {item.label}
                                </button>
                                <span className="shrink-0 text-[11px] tabular-nums text-zinc-400">
                                  {layersLoading && item.layer ? "…" : `${row.found} / ${row.total}`}
                                </span>
                                <button
                                  type="button"
                                  aria-label={openList ? `Collapse ${item.label}` : `Expand ${item.label}`}
                                  onClick={() => setExpanded(openList ? null : item.id)}
                                  className="grid h-7 w-7 place-items-center text-zinc-400"
                                >
                                  {openList ? "▾" : "▸"}
                                </button>
                              </div>
                              {openList ? (
                                <div className="mb-2 ml-8 mr-1 mt-1 rounded-xl border border-white/10 bg-black/30 p-2">
                                  <button
                                    type="button"
                                    onClick={() => onMarkCategory(item.id, true)}
                                    className="mb-2 w-full rounded-full border border-white/15 px-2 py-1 text-[11px] font-semibold text-zinc-100"
                                  >
                                    Mark all as found
                                  </button>
                                  <ul className="max-h-56 space-y-0.5 overflow-y-auto">
                                    {pins.map((pin) => {
                                      const done = tracked.has(pinTrackId(pin));
                                      if (hideFound && done) return null;
                                      return (
                                        <li key={pin.id} className="flex items-center gap-2 rounded-lg px-1 py-1 hover:bg-white/5">
                                          <input
                                            type="checkbox"
                                            checked={done}
                                            onChange={() => onTogglePin(pin)}
                                            className="h-3.5 w-3.5 accent-emerald-400"
                                            aria-label={`Mark ${pin.title} found`}
                                          />
                                          <button
                                            type="button"
                                            onClick={() => onPickPin(pin)}
                                            className="min-w-0 flex-1 truncate text-left text-xs text-zinc-100"
                                          >
                                            {pin.title}
                                          </button>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ) : null}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </section>
                );
              })}

              <section>
                <div className="mb-1 flex items-center gap-1 px-1">
                  <EyeButton on={landmarksOn} label="Toggle landmarks" onClick={onToggleLandmarks} />
                  <LandmarkMark id="landmark" />
                  <button
                    type="button"
                    onClick={() => setExpanded(expanded === "landmarks" ? null : "landmarks")}
                    className="min-w-0 flex-1 truncate text-left text-sm"
                  >
                    Named landmarks
                  </button>
                  <span className="text-[11px] tabular-nums text-zinc-400">
                    {landmarksReady ? landmarks.length : "…"}
                  </span>
                </div>
                {expanded === "landmarks" ? (
                  <ul className="ml-8 max-h-56 space-y-0.5 overflow-y-auto rounded-xl border border-white/10 bg-black/30 p-2">
                    {landmarks.slice(0, 400).map((landmark) => {
                      const icon = (LANDMARK_FILTERS.find((item) => landmark.tags.includes(item.id))?.id ?? "landmark") as LandmarkIconId;
                      const done = tracked.has(landmarkTrackId(landmark.id));
                      if (hideFound && done) return null;
                      return (
                        <li key={landmark.id} className="flex items-center gap-2 rounded-lg px-1 py-1 hover:bg-white/5">
                          <input
                            type="checkbox"
                            checked={done}
                            onChange={() => onToggleLandmark(landmark)}
                            className="h-3.5 w-3.5 accent-emerald-400"
                            aria-label={`Mark ${landmarkTitle(landmark.name).title} found`}
                          />
                          <button
                            type="button"
                            onClick={() => onPickLandmark(landmark, icon)}
                            className="min-w-0 flex-1 truncate text-left text-xs"
                          >
                            {landmarkTitle(landmark.name).title}
                          </button>
                          <span className="text-[10px] text-zinc-500">{landmarkLabel(icon)}</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </section>
            </>
          ) : null}

          {children}
        </div>
      </aside>
    </>
  );
}
