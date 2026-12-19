"use client";

import { useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "gta-companion-100-checklist";
const CHANGE_EVENT = "gta-companion-100-checklist";

type Row = readonly [string, string];

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function readRaw() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function parseDone(raw: string): Record<string, boolean> {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    return {};
  }
}

function writeDone(next: Record<string, boolean> | null) {
  try {
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage full or blocked */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export default function CompletionChecklist({ rows }: { rows: readonly Row[] }) {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const done = useMemo(() => parseDone(raw), [raw]);

  function toggle(task: string) {
    writeDone({ ...done, [task]: !done[task] });
  }

  const finished = rows.filter(([task]) => done[task]).length;
  const pct = rows.length === 0 ? 0 : Math.round((finished / rows.length) * 100);

  return (
    <section className="mt-8" aria-label="100 percent checklist">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="text-sm font-semibold tabular-nums text-zinc-200">
          {finished} of {rows.length} marked · {pct}%
        </p>
        <button
          type="button"
          onClick={() => {
            writeDone(null);
          }}
          className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-200"
        >
          Clear marks
        </button>
      </div>
      <div
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${finished} of ${rows.length} checklist rows marked`}
      >
        <div className="h-full rounded-full bg-gradient-to-r from-pink-500 to-violet-500" style={{ width: `${pct}%` }} />
      </div>
      <ul className="mt-6 divide-y divide-white/10 overflow-hidden rounded-[24px] border border-white/10 bg-[#08080A]">
        {rows.map(([task, needed]) => {
          const on = Boolean(done[task]);
          return (
            <li key={task}>
              <label className="flex cursor-pointer items-start gap-3 px-4 py-4 sm:px-5">
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => toggle(task)}
                  className="mt-1 h-4 w-4 accent-pink-400"
                />
                <span className="min-w-0 flex-1">
                  <span className={`block text-base font-semibold ${on ? "text-zinc-500 line-through" : "text-white"}`}>{task}</span>
                  <span className="mt-1 block text-sm text-pink-200">{needed}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs leading-5 text-zinc-500">Saved on this device only. It does not sync with the map pins.</p>
    </section>
  );
}
