import Link from "next/link";

import SearchResultCard from "./SearchResultCard";

const starts = [
  { href: "/map", title: "Leonida map" },
  { href: "/guides", title: "Guides" },
  { href: "/vehicles", title: "Vehicles" },
  { href: "/weapons", title: "Weapons" },
  { href: "/missions", title: "Missions" },
  { href: "/cheats", title: "Cheats" },
];

type Result = {
  title: string;
  category: string;
  href: string;
  description?: string;
  image?: string;
};

type Props = {
  query: string;
  results: Result[];
};

export default function SearchResults({ query, results }: Props) {
  if (!query.trim()) {
    return (
      <div className="px-1 py-2">
        <h3 className="text-lg font-black tracking-[-0.02em] text-white">Search GTA Companion</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-zinc-300">
          Look up a vehicle, character, store, outfit, location, business, weapon, mission, or news article.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {starts.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-zinc-100 hover:border-pink-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  if (!results.length) {
    return (
      <div className="rounded-[24px] border border-white/10 bg-white/[0.03] px-6 py-12 text-center">
        <h3 className="text-2xl font-black tracking-tight text-white">
          No results found
        </h3>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-zinc-400">
          We couldn&apos;t find anything matching your search. Try searching for a
          vehicle, character, store, outfit, location, business, weapon, or mission.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {results.map((result) => (
        <SearchResultCard
          key={result.href}
          {...result}
        />
      ))}
    </div>
  );
}