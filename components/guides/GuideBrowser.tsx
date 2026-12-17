"use client";

import { useMemo, useState } from "react";
import SimpleCard, { CardGrid } from "@/components/simple/SimpleCard";
import { GUIDE_CATEGORY_ORDER } from "@/lib/guides/categories";

export type GuideIndexItem = {
  href: string;
  title: string;
  line: string;
  category: string;
  image: string;
  imageAlt: string;
  kind?: string;
};

export default function GuideBrowser({ items }: { items: GuideIndexItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => {
    const present = new Set(items.map((item) => item.category));
    return GUIDE_CATEGORY_ORDER.filter((name) => present.has(name));
  }, [items]);
  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!needle) return true;
      return `${item.title} ${item.line} ${item.category}`.toLowerCase().includes(needle);
    });
  }, [items, query, category]);
  const groups = categories
    .filter((name) => category === "All" || category === name)
    .map((name) => ({ name, items: shown.filter((item) => item.category === name) }))
    .filter((group) => group.items.length > 0);

  return (
    <div id="guide-index">
      <div className="mt-6 max-w-3xl">
        <label htmlFor="guide-search" className="text-[11px] font-black uppercase tracking-[0.18em] text-zinc-400">
          Search guides
        </label>
        <input
          id="guide-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try fences, stunts, Lucia, drones"
          className="mt-2 w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-base text-white outline-none ring-pink-400/40 placeholder:text-zinc-500 focus:ring-2"
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <FilterButton active={category === "All"} onClick={() => setCategory("All")} label={`All ${items.length}`} />
        {categories.map((name) => (
          <FilterButton
            key={name}
            active={category === name}
            onClick={() => setCategory(name)}
            label={`${name} ${items.filter((item) => item.category === name).length}`}
          />
        ))}
      </div>
      {groups.length === 0 ? (
        <p className="mt-8 text-base text-zinc-300">Nothing matches that search. Try a category, or clear the box.</p>
      ) : (
        groups.map((group) => (
          <CardGrid key={group.name} heading={group.name} count={group.items.length}>
            {group.items.map((item) => (
              <SimpleCard
                key={item.href}
                href={item.href}
                title={item.title}
                line={item.line}
                image={item.image}
                imageAlt={item.imageAlt}
                kind={item.kind}
              />
            ))}
          </CardGrid>
        ))
      )}
    </div>
  );
}

function FilterButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 rounded-full px-4 py-2 text-sm font-bold ${active ? "bg-pink-500 text-white" : "border border-white/15 bg-white/[0.04] text-zinc-100 hover:border-pink-400/40"}`}
    >
      {label}
    </button>
  );
}
