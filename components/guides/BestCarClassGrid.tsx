import Image from "next/image";
import Link from "next/link";

import StatBar from "@/components/shared/StatBar";
import { confirmedVehicles } from "@/data/vehicles";
import { landscapeFitClass } from "@/lib/images/fit";
import { shotsFor } from "@/lib/vehicles/photos";
import { vehicleMapHref } from "@/lib/vehicles/mapHref";
import type { Vehicle } from "@/types/vehicle";

type ClassBlock = {
  id: string;
  title: string;
  line: string;
  pick: (vehicle: Vehicle) => boolean;
};

const CLASSES: ClassBlock[] = [
  {
    id: "super",
    title: "Super",
    line: "Highest Speed bars in the catalog, including Andrew Node's Thrax.",
    pick: (vehicle) => vehicle.category === "Super",
  },
  {
    id: "sports",
    title: "Sports",
    line: "Street and stolen sports cars, led by the Pfister Comet S2.",
    pick: (vehicle) => vehicle.category === "Sports",
  },
  {
    id: "muscle",
    title: "Muscle",
    line: "Gauntlet Hellfire sits at the top of the muscle Speed bars.",
    pick: (vehicle) => vehicle.category === "Muscle",
  },
  {
    id: "off-road",
    title: "Off-Road",
    line: "Dirt, swamp and job trucks with checked handling bars.",
    pick: (vehicle) => vehicle.category === "Off-Road",
  },
  {
    id: "rare",
    title: "Rare and hidden",
    line: "Standouts, garage cars and other hard-to-find catalog entries.",
    pick: (vehicle) => Boolean(vehicle.rareOrHidden) || Boolean(vehicle.standoutSet) || vehicle.category === "Standout",
  },
];

function topCars(pick: (vehicle: Vehicle) => boolean, limit: number) {
  return confirmedVehicles
    .filter((vehicle) => pick(vehicle) && typeof vehicle.stats?.speed === "number")
    .sort((a, b) => (b.stats?.speed ?? 0) - (a.stats?.speed ?? 0) || a.name.localeCompare(b.name))
    .slice(0, limit);
}

function barsFor(vehicle: Vehicle) {
  return [
    { label: "Speed", value: vehicle.stats?.speed },
    { label: "Acceleration", value: vehicle.stats?.acceleration },
    { label: "Handling", value: vehicle.stats?.handling },
  ].filter((bar) => typeof bar.value === "number");
}

export default function BestCarClassGrid() {
  return (
    <div className="mt-4">
      {CLASSES.map((block) => {
        const cars = topCars(block.pick, block.id === "rare" ? 8 : 6);
        if (cars.length === 0) return null;
        return (
          <section key={block.id} id={block.id} className="mt-12 scroll-mt-28">
            <h2 className="border-l-2 border-pink-400 pl-4 text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">
              {block.title}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-8 text-zinc-200">{block.line}</p>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {cars.map((vehicle) => {
                const shot = shotsFor(vehicle.slug)[0];
                const mapHref = vehicleMapHref(vehicle);
                return (
                  <li key={vehicle.slug} className="overflow-hidden rounded-[24px] border border-white/10 bg-[#08080A]">
                    <Link href={`/vehicles/${vehicle.slug}`} className="block">
                      <div className="relative aspect-video bg-black">
                        {shot ? (
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className={`${landscapeFitClass(shot.src)} opacity-100`}
                          />
                        ) : null}
                      </div>
                    </Link>
                    <div className="p-4 sm:p-5">
                      <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-200">{vehicle.category}</p>
                      <h3 className="mt-1 text-xl font-black text-white">
                        <Link href={`/vehicles/${vehicle.slug}`} className="hover:text-pink-200">
                          {vehicle.name}
                        </Link>
                      </h3>
                      <div className="mt-4 grid gap-2">
                        {barsFor(vehicle).map((bar) => (
                          <StatBar key={bar.label} label={bar.label} value={bar.value} />
                        ))}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Link
                          href={`/vehicles/${vehicle.slug}`}
                          className="inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-4 text-sm font-bold text-white"
                        >
                          Open car page
                        </Link>
                        <Link
                          href={mapHref}
                          className="inline-flex min-h-11 items-center rounded-full border border-violet-400/40 bg-violet-500/15 px-4 text-sm font-semibold text-violet-100"
                        >
                          Map spawn
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
