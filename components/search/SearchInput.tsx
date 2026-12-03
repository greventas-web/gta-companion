"use client";

import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchInput({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative">
      <Search
        size={22}
        className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-pink-300"
      />

      <input
        autoFocus
        type="search"
        value={value}
        aria-label="Search GTA Companion"
        placeholder="Search vehicles, places, guides"
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        autoComplete="off"
        className="h-14 w-full rounded-full border border-white/10 bg-white/[0.04] pl-14 pr-4 text-base font-medium text-white outline-none transition placeholder:font-normal placeholder:text-zinc-400 focus:border-pink-400/70 focus-visible:ring-2 focus-visible:ring-pink-400 sm:pr-20 sm:text-lg"
      />

      <div className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-zinc-400 sm:block">
        ESC
      </div>
    </div>
  );
}