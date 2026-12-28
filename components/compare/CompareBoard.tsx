"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import StatBar from "@/components/shared/StatBar";
import { landscapeFitClass } from "@/lib/images/fit";

export type CompareItem = {
  slug: string;
  name: string;
  category: string;
  image?: string;
  imageAlt?: string;
  href: string;
  price?: string;
  location?: string;
  stats: { label: string; value?: number }[];
};

type Kind = "vehicles" | "weapons";

function parseKind(value: string | null): Kind {
  return value === "weapons" ? "weapons" : "vehicles";
}

export default function CompareBoard({
  vehicles,
  weapons,
}: {
  vehicles: CompareItem[];
  weapons: CompareItem[];
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [kind, setKind] = useState<Kind>(() => parseKind(searchParams.get("type")));
  const [picks, setPicks] = useState({
    a: searchParams.get("a") ?? "",
    b: searchParams.get("b") ?? "",
    c: searchParams.get("c") ?? "",
  });
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const catalog = kind === "weapons" ? weapons : vehicles;
  const slots = wide ? 3 : 2;
  const selected = (["a", "b", "c"] as const)
    .slice(0, slots)
    .map((key) => catalog.find((item) => item.slug === picks[key]))
    .filter((item): item is CompareItem => Boolean(item));

  function syncUrl(nextKind: Kind, nextPicks: { a: string; b: string; c: string }) {
    const params = new URLSearchParams();
    params.set("type", nextKind);
    if (nextPicks.a) params.set("a", nextPicks.a);
    if (nextPicks.b) params.set("b", nextPicks.b);
    if (nextPicks.c) params.set("c", nextPicks.c);
    const href = `${pathname}?${params.toString()}`;
    window.history.replaceState(window.history.state, "", href);
  }

  useEffect(() => {
    syncUrl(kind, picks);
    // Keep the address bar aligned with the current picks after every change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, picks.a, picks.b, picks.c, pathname]);

  function changeKind(nextKind: Kind) {
    const cleared = { a: "", b: "", c: "" };
    setKind(nextKind);
    setPicks(cleared);
    syncUrl(nextKind, cleared);
  }

  function changePick(key: "a" | "b" | "c", slug: string) {
    const nextPicks = { ...picks, [key]: slug };
    setPicks(nextPicks);
    syncUrl(kind, nextPicks);
  }

  const labels = selected[0]?.stats.map((stat) => stat.label) ?? catalog[0]?.stats.map((stat) => stat.label) ?? [];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(["vehicles", "weapons"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => changeKind(value)}
            className={`min-h-11 rounded-full px-5 text-sm font-bold ${
              kind === value ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white" : "border border-white/15 text-zinc-100"
            }`}
          >
            {value === "vehicles" ? "Vehicles" : "Weapons"}
          </button>
        ))}
      </div>

      <div className={`mt-6 grid gap-4 ${slots === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
        {(["a", "b", "c"] as const).slice(0, slots).map((key, index) => (
          <Picker
            key={`${kind}-${key}`}
            label={`Pick ${index + 1}`}
            catalog={catalog}
            value={picks[key]}
            onChange={(slug) => changePick(key, slug)}
          />
        ))}
      </div>

      {selected.length >= 2 ? (
        <div className={`mt-8 grid gap-4 ${selected.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
          {selected.map((item) => (
            <article key={item.slug} className="overflow-hidden rounded-[24px] border border-white/10 bg-[#08080A]">
              <div className="relative aspect-video bg-black">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.imageAlt || item.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className={landscapeFitClass(item.image)}
                  />
                ) : null}
              </div>
              <div className="p-5">
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">{item.category}</p>
                <h2 className="mt-2 text-2xl font-black text-white">{item.name}</h2>
                <p className="mt-2 text-sm font-semibold text-zinc-300">{item.price || "No listed price"}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{item.location || "No single spawn listed"}</p>
                <Link href={item.href} className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-pink-200">
                  Open the detail page
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-[20px] border border-white/10 bg-white/[0.03] p-5 text-zinc-300">
          Pick at least two {kind} to compare stats, price, and location.
        </p>
      )}

      {selected.length >= 2 ? (
        <section className="mt-8 grid gap-3">
          {labels.map((label) => {
            const values = selected.map((item) => item.stats.find((stat) => stat.label === label)?.value);
            const numeric = values.filter((value): value is number => typeof value === "number");
            const best = numeric.length ? Math.max(...numeric) : undefined;
            return (
              <div key={label} className="rounded-[20px] border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-zinc-400">{label}</p>
                <div className={`mt-3 grid gap-3 ${selected.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
                  {selected.map((item) => {
                    const value = item.stats.find((stat) => stat.label === label)?.value;
                    const winner = typeof value === "number" && value === best && numeric.filter((entry) => entry === best).length === 1;
                    return (
                      <div key={item.slug} className={`rounded-2xl p-1 ${winner ? "ring-2 ring-emerald-400/50" : ""}`}>
                        <p className="mb-2 text-sm font-bold text-white">{item.name}</p>
                        {winner ? (
                          <p className="mb-2 text-[11px] font-black uppercase tracking-[0.14em] text-emerald-300">Winner</p>
                        ) : null}
                        {typeof value === "number" ? (
                          <StatBar label={label} value={value} />
                        ) : (
                          <p className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-zinc-400">No in-game bar</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      ) : null}
    </div>
  );
}

function Picker({
  label,
  catalog,
  value,
  onChange,
}: {
  label: string;
  catalog: CompareItem[];
  value: string;
  onChange: (slug: string) => void;
}) {
  const [query, setQuery] = useState("");
  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = needle
      ? catalog.filter((item) => `${item.name} ${item.category}`.toLowerCase().includes(needle))
      : catalog;
    return list.slice(0, 12);
  }, [catalog, query]);

  return (
    <div className="rounded-[20px] border border-white/10 bg-[#08080A] p-4">
      <p className="text-[11px] font-black uppercase tracking-[0.16em] text-pink-200">{label}</p>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search the catalog"
        className="mt-3 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-pink-400/50"
      />
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-3 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white"
      >
        <option value="">Choose one</option>
        {catalog.map((item) => (
          <option key={item.slug} value={item.slug}>
            {item.name}
          </option>
        ))}
      </select>
      <ul className="mt-3 grid max-h-40 gap-1 overflow-y-auto">
        {matches.map((item) => (
          <li key={item.slug}>
            <button
              type="button"
              onClick={() => onChange(item.slug)}
              className={`w-full rounded-xl px-3 py-2 text-left text-sm ${
                value === item.slug ? "bg-pink-500/20 text-white" : "text-zinc-300 hover:bg-white/[0.05]"
              }`}
            >
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
