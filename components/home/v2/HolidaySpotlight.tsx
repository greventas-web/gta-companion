"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "gta-companion-holiday-2026-spotlight";

function subscribe() {
  return () => {};
}

function spotlightVisible() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "dismissed";
  } catch {
    return true;
  }
}

export default function HolidaySpotlight() {
  const storedVisible = useSyncExternalStore(subscribe, spotlightVisible, () => true);
  const [dismissed, setDismissed] = useState(false);

  if (!storedVisible || dismissed) return null;

  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-8 sm:px-10 lg:px-14" aria-label="Holiday 2026 special">
      <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#08080A] px-5 py-5 sm:px-7 sm:py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-pink-400 via-violet-500 to-transparent" />
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            try {
              window.localStorage.setItem(STORAGE_KEY, "dismissed");
            } catch {
              // Dismiss for this visit even if storage is blocked.
            }
          }}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:border-white/25 hover:text-white"
          aria-label="Dismiss holiday spotlight"
        >
          <X size={16} />
        </button>
        <p className="pr-10 text-[11px] font-black uppercase tracking-[0.22em] text-pink-300">Holiday 2026 special</p>
        <h2 className="mt-2 max-w-4xl pr-8 text-2xl font-black tracking-[-0.03em] text-white sm:text-3xl">
          Is it snowing in Vice City? GTA 6 Christmas update status and Key Lento Christmas House location
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-300 sm:text-base">
          No official snow patch in Leonida yet. Snow files are already inside the build, and you can visit Key Lento&apos;s
          year-round Christmas House right now for a WAiNK scan, the Rudolph Tao boat, and the Festive Poodle.
        </p>
        <Link
          href="/guides/gta-6-christmas-house-snow"
          className="mt-4 inline-flex min-h-11 items-center rounded-full border border-pink-400/40 bg-pink-500/15 px-4 py-2 text-sm font-bold text-pink-100 transition hover:border-pink-300 hover:bg-pink-500 hover:text-white"
        >
          Read the Holiday Guide →
        </Link>
      </div>
    </section>
  );
}
