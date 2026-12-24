"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { confirmedVehicles } from "@/data/vehicles";
import { weapons } from "@/data/weapons";
import type { SearchItem } from "@/lib/search/types";

const PLACEHOLDER = `Search ${confirmedVehicles.length} vehicles, ${weapons.length} weapons, safe codes, map pins...`;

function haystack(item: SearchItem) {
  return `${item.title} ${item.category} ${item.description ?? ""} ${item.href}`.toLowerCase();
}

function tokenHits(hay: string, token: string) {
  if (hay.includes(token)) return true;
  if (token.endsWith("s") && token.length > 3 && hay.includes(token.slice(0, -1))) return true;
  return false;
}

function rankResults(index: SearchItem[], query: string) {
  const value = query.trim().toLowerCase();
  if (!value) return [];
  const tokens = value.split(/\s+/).filter(Boolean);

  return index
    .map((item) => {
      const title = item.title.toLowerCase();
      const hay = haystack(item);
      const phrase = title.includes(value) || hay.includes(value);
      const tokensMatch = tokens.every((token) => tokenHits(hay, token));
      if (!phrase && !tokensMatch) return null;
      let score = 0;
      if (title === value) score += 100;
      if (title.startsWith(value)) score += 60;
      if (title.includes(value)) score += 40;
      if (phrase) score += 20;
      if (tokensMatch) score += 10;
      return { item, score };
    })
    .filter((row): row is { item: SearchItem; score: number } => row != null)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .slice(0, 8)
    .map((row) => row.item);
}

/** Instant homepage search wired to the same index as the site search dialog. */
export default function HeroSearch() {
  const router = useRouter();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState<SearchItem[] | null>(null);

  const results = useMemo(() => (index ? rankResults(index, query) : []), [index, query]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  async function ensureIndex() {
    if (index) return index;
    const loaded = await import("@/lib/search");
    setIndex(loaded.searchIndex);
    return loaded.searchIndex;
  }

  function goTo(href: string) {
    setOpen(false);
    router.push(href);
  }

  async function submit() {
    const loaded = await ensureIndex();
    const matches = rankResults(loaded, query);
    if (matches[0]) {
      goTo(matches[Math.min(active, matches.length - 1)]?.href ?? matches[0].href);
      return;
    }
    if (query.trim()) router.push("/search");
  }

  return (
    <div ref={rootRef} className="relative z-30 mt-5 w-full">
      <label htmlFor="hero-search" className="sr-only">
        Search GTA Companion
      </label>
      <div className="relative">
        <Search
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-pink-300"
          aria-hidden
        />
        <input
          id="hero-search"
          type="search"
          role="combobox"
          aria-expanded={open && query.trim().length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? `${listId}-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder={PLACEHOLDER}
          value={query}
          onFocus={() => {
            void ensureIndex();
            setOpen(true);
          }}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
            setOpen(true);
            void ensureIndex();
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setOpen(true);
              setActive((current) => (results.length ? (current + 1) % results.length : 0));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((current) => (results.length ? (current - 1 + results.length) % results.length : 0));
            } else if (event.key === "Enter") {
              event.preventDefault();
              void submit();
            } else if (event.key === "Escape") {
              setOpen(false);
            }
          }}
          className="h-12 w-full rounded-2xl border border-white/15 bg-[#090912]/80 pl-11 pr-4 text-[15px] font-semibold text-white shadow-[0_16px_40px_-24px_rgba(0,0,0,.9)] outline-none placeholder:font-medium placeholder:text-zinc-400 focus:border-pink-400/70 focus-visible:ring-2 focus-visible:ring-pink-300 sm:h-[52px] sm:text-base"
        />
      </div>

      {open && query.trim() ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-[calc(100%+8px)] overflow-hidden rounded-2xl border border-white/12 bg-[#090912]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,.85)]"
        >
          {results.length === 0 ? (
            <li className="px-4 py-3 text-sm font-semibold text-zinc-400">
              {index ? "No matches. Press Enter to open search." : "Loading the database…"}
            </li>
          ) : (
            results.map((item, itemIndex) => (
              <li key={`${item.href}-${item.id}`} role="option" id={`${listId}-${itemIndex}`} aria-selected={itemIndex === active}>
                <Link
                  href={item.href}
                  onMouseEnter={() => setActive(itemIndex)}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between gap-3 px-4 py-2.5 text-left transition ${
                    itemIndex === active ? "bg-pink-500/15 text-white" : "text-zinc-100 hover:bg-white/[0.05]"
                  }`}
                >
                  <span className="min-w-0 truncate text-sm font-bold">{item.title}</span>
                  <span className="shrink-0 text-[10px] font-black uppercase tracking-[0.16em] text-pink-300">
                    {item.category}
                  </span>
                </Link>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
