"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import Silhouette from "@/components/simple/Silhouette";
import { landscapeFitClass } from "@/lib/images/fit";
import type { VehicleMark } from "@/lib/simple/marks";

export type BrowserVehicle = {
  slug: string;
  name: string;
  manufacturer: string;
  category: string;
  image?: string;
  imageAlt?: string;
  mark: VehicleMark;
  speed?: number;
  acceleration?: number;
  price?: string;
  standout: boolean;
  rare: boolean;
  needsPhoto: boolean;
};

const SORTS = [
  { id: "name", label: "Name" },
  { id: "class", label: "Class" },
  { id: "maker", label: "Maker" },
  { id: "speed", label: "Speed" },
  { id: "acceleration", label: "Acceleration" },
  { id: "price", label: "Price" },
] as const;

type SortId = (typeof SORTS)[number]["id"];

function money(value?: string) {
  const match = value?.match(/\$[\d,]+/);
  if (!match) return null;
  const amount = Number(match[0].replace(/[$,]/g, ""));
  return Number.isFinite(amount) ? amount : null;
}

function compare(sort: SortId, a: BrowserVehicle, b: BrowserVehicle) {
  if (sort === "speed" || sort === "acceleration") {
    const left = a[sort];
    const right = b[sort];
    if (typeof left === "number" && typeof right === "number" && left !== right) return right - left;
    if (typeof left === "number") return -1;
    if (typeof right === "number") return 1;
  }
  if (sort === "price") {
    const left = money(a.price);
    const right = money(b.price);
    if (left !== null && right !== null && left !== right) return right - left;
    if (left !== null) return -1;
    if (right !== null) return 1;
  }
  if (sort === "class" && a.category !== b.category) return a.category.localeCompare(b.category);
  if (sort === "maker" && a.manufacturer !== b.manufacturer) return a.manufacturer.localeCompare(b.manufacturer);
  return a.name.localeCompare(b.name);
}

const chip = "min-h-11 rounded-full border px-4 text-sm font-semibold transition";

export default function VehicleBrowser({ vehicles }: { vehicles: BrowserVehicle[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [maker, setMaker] = useState("All");
  const [photo, setPhoto] = useState<"all" | "photo" | "needed">("all");
  const [standout, setStandout] = useState(false);
  const [rare, setRare] = useState(false);
  const [sort, setSort] = useState<SortId>("name");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(vehicles.map((item) => item.category))).sort()],
    [vehicles],
  );
  const makers = useMemo(
    () => ["All", ...Array.from(new Set(vehicles.map((item) => item.manufacturer).filter(Boolean))).sort()],
    [vehicles],
  );

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vehicles
      .filter((item) => (category === "All" ? true : item.category === category))
      .filter((item) => (maker === "All" ? true : item.manufacturer === maker))
      .filter((item) => (standout ? item.standout : true))
      .filter((item) => (rare ? item.rare : true))
      .filter((item) => (photo === "photo" ? !item.needsPhoto : photo === "needed" ? item.needsPhoto : true))
      .filter((item) => (q ? `${item.name} ${item.manufacturer} ${item.category}`.toLowerCase().includes(q) : true))
      .sort((a, b) => compare(sort, a, b));
  }, [vehicles, query, category, maker, photo, standout, rare, sort]);

  return (
    <div className="mt-8">
      <div className="grid gap-3 rounded-[24px] border border-white/10 bg-white/[0.03] p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">
          Search
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name or maker"
            className="mt-2 min-h-11 w-full rounded-full border border-white/10 bg-black/40 px-4 text-sm font-semibold normal-case tracking-normal text-white outline-none focus:border-pink-400"
          />
        </label>
        <label className="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">
          Class
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-full border border-white/10 bg-black/40 px-4 text-sm font-semibold normal-case tracking-normal text-white outline-none"
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">
          Maker
          <select
            value={maker}
            onChange={(event) => setMaker(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-full border border-white/10 bg-black/40 px-4 text-sm font-semibold normal-case tracking-normal text-white outline-none"
          >
            {makers.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">
          Sort
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortId)}
            className="mt-2 min-h-11 w-full rounded-full border border-white/10 bg-black/40 px-4 text-sm font-semibold normal-case tracking-normal text-white outline-none"
          >
            {SORTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(
          [
            ["all", "All photos"],
            ["photo", "Has a photo"],
            ["needed", "Needs a photo"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setPhoto(id)}
            className={`${chip} ${photo === id ? "border-pink-300/50 bg-pink-500/20 text-white" : "border-white/10 text-zinc-200"}`}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setStandout((value) => !value)}
          className={`${chip} ${standout ? "border-pink-300/50 bg-pink-500/20 text-white" : "border-white/10 text-zinc-200"}`}
        >
          Standouts
        </button>
        <button
          type="button"
          onClick={() => setRare((value) => !value)}
          className={`${chip} ${rare ? "border-pink-300/50 bg-pink-500/20 text-white" : "border-white/10 text-zinc-200"}`}
        >
          Rare / Hidden
        </button>
        <p className="ml-auto self-center text-sm font-semibold text-zinc-400">
          {shown.length} of {vehicles.length}
        </p>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/vehicles/${item.slug}`}
              className="group block overflow-hidden rounded-[24px] border border-white/10 bg-[#08080A] transition hover:-translate-y-0.5 hover:border-pink-400/40"
            >
              <div className="relative aspect-video">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.imageAlt || item.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 320px"
                    className={landscapeFitClass(item.image)}
                  />
                ) : (
                  <Silhouette mark={item.mark} />
                )}
                {item.standout || item.rare ? (
                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    {item.standout ? (
                      <span className="rounded-full border border-pink-200/40 bg-black/55 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] text-pink-100">
                        Standout
                      </span>
                    ) : null}
                    {item.rare ? (
                      <span className="rounded-full border border-amber-200/40 bg-black/55 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] text-amber-100">
                        Rare
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </div>
              <div className="p-4">
                <p className="line-clamp-2 text-base font-black leading-tight text-white">{item.name}</p>
                <p className="mt-1 text-sm font-semibold text-pink-200">
                  {[item.manufacturer, item.category].filter(Boolean).join(" · ")}
                </p>
                {typeof item.speed === "number" ? (
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">Speed {item.speed} / 10</p>
                ) : null}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
