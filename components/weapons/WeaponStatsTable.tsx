"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type WeaponStatRow = {
  slug: string;
  name: string;
  manufacturer: string;
  category: string;
  damage?: number;
  accuracy?: number;
  handling?: number;
  range?: number;
  fireMode?: string;
  caliber?: string;
  magazine?: number;
  price?: string;
};

type SortKey = "name" | "category" | "damage" | "accuracy" | "handling" | "range" | "price";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "name", label: "Weapon" },
  { key: "category", label: "Class" },
  { key: "damage", label: "Damage" },
  { key: "accuracy", label: "Accuracy" },
  { key: "handling", label: "Handling" },
  { key: "range", label: "Range" },
  { key: "price", label: "Price" },
];

function money(value?: string) {
  const match = value?.match(/\$[\d,]+/);
  if (!match) return null;
  const amount = Number(match[0].replace(/[$,]/g, ""));
  return Number.isFinite(amount) ? amount : null;
}

function cell(value: number | string | undefined) {
  if (typeof value === "number") return String(value);
  return value?.trim() || "Unknown";
}

export default function WeaponStatsTable({ rows }: { rows: WeaponStatRow[] }) {
  const [sort, setSort] = useState<SortKey>("damage");
  const [direction, setDirection] = useState<"asc" | "desc">("desc");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(rows.map((row) => row.category))).sort()];

  const shown = useMemo(() => {
    const list = rows.filter((row) => (category === "All" ? true : row.category === category));
    const factor = direction === "asc" ? 1 : -1;
    return [...list].sort((a, b) => {
      if (sort === "price") {
        const left = money(a.price);
        const right = money(b.price);
        if (left !== null && right !== null && left !== right) return (left - right) * factor;
        if (left !== null) return -1;
        if (right !== null) return 1;
      } else if (sort === "damage" || sort === "accuracy" || sort === "handling" || sort === "range") {
        const left = a[sort];
        const right = b[sort];
        if (typeof left === "number" && typeof right === "number" && left !== right) return (left - right) * factor;
        if (typeof left === "number") return -1;
        if (typeof right === "number") return 1;
      } else if (a[sort] !== b[sort]) {
        return String(a[sort] ?? "").localeCompare(String(b[sort] ?? "")) * (sort === "name" || sort === "category" ? factor : 1);
      }
      return a.name.localeCompare(b.name);
    });
  }, [rows, sort, direction, category]);

  function onSort(key: SortKey) {
    if (sort === key) {
      setDirection((value) => (value === "asc" ? "desc" : "asc"));
      return;
    }
    setSort(key);
    setDirection(key === "name" || key === "category" ? "asc" : "desc");
  }

  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Stats</h2>
        <label className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">
          Class
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="ml-2 min-h-11 rounded-full border border-white/10 bg-black/40 px-4 text-sm font-semibold normal-case tracking-normal text-white"
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4 overflow-x-auto rounded-[24px] border border-white/10">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-white/[0.04] text-[11px] font-black uppercase tracking-[0.14em] text-zinc-400">
            <tr>
              {COLUMNS.map((column) => (
                <th key={column.key} className="px-3 py-3">
                  <button type="button" onClick={() => onSort(column.key)} className="inline-flex min-h-11 items-center gap-1 text-left">
                    {column.label}
                    {sort === column.key ? <span className="text-pink-200">{direction === "asc" ? "↑" : "↓"}</span> : null}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => (
              <tr key={row.slug} className="border-t border-white/10">
                <th className="px-3 py-3 font-black text-white">
                  <Link href={`/weapons/${row.slug}`} className="hover:text-pink-200">
                    {row.name}
                  </Link>
                  <span className="mt-1 block text-xs font-semibold normal-case tracking-normal text-zinc-400">
                    {[row.manufacturer, row.caliber, row.fireMode, row.magazine ? `${row.magazine} rounds` : ""]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </th>
                <td className="px-3 py-3 text-zinc-200">{row.category}</td>
                <td className="px-3 py-3 font-semibold text-white">{cell(row.damage)}</td>
                <td className="px-3 py-3 font-semibold text-white">{cell(row.accuracy)}</td>
                <td className="px-3 py-3 font-semibold text-white">{cell(row.handling)}</td>
                <td className="px-3 py-3 font-semibold text-white">{cell(row.range)}</td>
                <td className="px-3 py-3 font-semibold text-white">{cell(row.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-zinc-400">
        Bars are the in-game stat card, out of 10. A blank card is shown as Unknown. Prices are Ammu-Nation prices already checked for this site.
      </p>
    </section>
  );
}
