import type { Metadata } from "next";
import { Suspense } from "react";

import CompareBoard, { type CompareItem } from "@/components/compare/CompareBoard";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import { confirmedVehicles } from "@/data/vehicles";
import { weapons } from "@/data/weapons";
import { hubArticleJsonLd, hubBreadcrumbJsonLd } from "@/lib/article-jsonld";
import { pageMetadata } from "@/lib/launch";
import { shotsFor } from "@/lib/vehicles/photos";

const title = "Compare GTA 6 Vehicles and Weapons";
const description =
  "Side-by-side GTA 6 compare tool for vehicles and weapons. Pick two or three catalog cards, read the stat bars, and share the URL. Unofficial.";

const base = pageMetadata(title, description);

export const metadata: Metadata = {
  ...base,
  alternates: { canonical: "/compare" },
  openGraph: {
    ...base.openGraph,
    url: "/compare",
  },
};

function vehicleItems(): CompareItem[] {
  return confirmedVehicles.map((vehicle) => {
    const shot = shotsFor(vehicle.slug)[0];
    return {
      slug: vehicle.slug,
      name: vehicle.name,
      category: vehicle.category,
      image: shot?.src,
      imageAlt: shot?.alt,
      href: `/vehicles/${vehicle.slug}`,
      price: vehicle.registerCost || vehicle.price || vehicle.sellValue,
      location: vehicle.whereToFind || vehicle.locations?.[0]?.detail,
      stats: [
        { label: "Speed", value: vehicle.stats?.speed },
        { label: "Acceleration", value: vehicle.stats?.acceleration },
        { label: "Handling", value: vehicle.stats?.handling },
        { label: "Off-road handling", value: vehicle.stats?.offRoadHandling },
        { label: "Strength", value: vehicle.stats?.strength },
      ],
    };
  });
}

function weaponItems(): CompareItem[] {
  return weapons.map((weapon) => ({
    slug: weapon.slug,
    name: weapon.name,
    category: weapon.category,
    image: weapon.image,
    imageAlt: weapon.imageAlt,
    href: `/weapons/${weapon.slug}`,
    price: weapon.price,
    location: weapon.howToGet,
    stats: [
      { label: "Damage", value: weapon.stats?.damage },
      { label: "Accuracy", value: weapon.stats?.accuracy },
      { label: "Handling", value: weapon.stats?.handling },
      { label: "Range", value: weapon.stats?.range },
    ],
  }));
}

export default function ComparePage() {
  return (
    <PageShell>
      <JsonLd
        data={hubArticleJsonLd({
          title,
          description,
          path: "/compare",
          image: "/logo/og-home.jpg",
          updated: "2026-12-28",
        })}
      />
      <JsonLd
        data={hubBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Compare", path: "/compare" },
        ])}
      />
      <header className="max-w-3xl">
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-200">Catalog tools</p>
        <h1 className="mt-2 text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">Compare</h1>
        <p className="mt-3 text-base leading-7 text-zinc-300">
          Switch between vehicles and weapons, search the catalog, and compare two cards on a phone or three on a desktop. The URL keeps your picks.
        </p>
      </header>
      <div className="mt-8">
        <Suspense fallback={<p className="text-zinc-400">Loading the compare tool…</p>}>
          <CompareBoard vehicles={vehicleItems()} weapons={weaponItems()} />
        </Suspense>
      </div>
    </PageShell>
  );
}
