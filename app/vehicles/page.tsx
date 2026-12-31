import Image from "next/image";
import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import { QuickFacts } from "@/components/simple/SimpleCard";
import VehicleBrowser, { type BrowserVehicle } from "@/components/vehicles/VehicleBrowser";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { vehicles } from "@/data/vehicles";
import { pageMetadata } from "@/lib/launch";
import { makerLabel, vehicleMark } from "@/lib/simple/marks";
import { itemListJsonLd } from "@/lib/seo";
import { landscapeFitClass } from "@/lib/images/fit";
import { ROCKSTAR_CREDIT, shotsFor } from "@/lib/vehicles/photos";
import { quickGuideCards } from "@/src/data/launch/quick-guides";
import { vehicleCounts } from "@/src/data/launch/launch-facts";

const confirmed = vehicles.filter((vehicle) => vehicle.status === "Confirmed");

export const metadata = pageMetadata(
  "GTA 6 Cars List",
  `Unofficial GTA 6 cars list: ${confirmed.length} vehicles on this site, with pictures, classes, and checked stats.`,
);

const cards: BrowserVehicle[] = confirmed.map((vehicle) => {
  const shot = shotsFor(vehicle.slug)[0];
  return {
    slug: vehicle.slug,
    name: vehicle.name,
    manufacturer: makerLabel(vehicle.manufacturer),
    category: vehicle.category,
    image: shot?.src,
    imageAlt: shot?.alt,
    mark: vehicleMark(vehicle.category, vehicle.slug),
    speed: vehicle.stats?.speed,
    acceleration: vehicle.stats?.acceleration,
    price: vehicle.price,
    standout: Boolean(vehicle.standoutSet) || vehicle.category === "Standout",
    rare: Boolean(vehicle.rareOrHidden),
    needsPhoto: !shot,
  };
});

export default function VehiclesPage() {
  const banner = shotsFor("grotti-cheetah-1995")[0];

  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 vehicles",
          "/vehicles",
          confirmed.map((vehicle) => ({ name: vehicle.name, url: `/vehicles/${vehicle.slug}` })),
        )}
      />
      <header className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A]">
        <div className="relative aspect-[16/9]">
          {banner ? (
            <Image
              src={banner.src}
              alt={banner.alt}
              fill
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className={landscapeFitClass(banner.src)}
            />
          ) : null}
        </div>
        <div className="p-5 sm:p-8">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">Vehicles</h1>
          <p className="mt-2 max-w-xl text-sm font-semibold text-zinc-200">
            Filter by class and maker, and sort by the stats we have actually checked.
          </p>
          <Link
            href="/compare?type=vehicles"
            className="mt-4 inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/[0.05] px-5 text-sm font-bold text-white"
          >
            Compare vehicles
          </Link>
        </div>
        <p className="px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400 sm:px-8">{ROCKSTAR_CREDIT}</p>
      </header>

      <QuickFacts
        facts={[
          { label: "Vehicles on this site", value: `${confirmed.length}` },
          { label: "Standouts on this list", value: `${confirmed.filter((vehicle) => vehicle.standoutSet || vehicle.category === "Standout").length}` },
          { label: "With a Speed bar", value: `${confirmed.filter((vehicle) => typeof vehicle.stats?.speed === "number").length}` },
          { label: "Progress menu total", value: `${vehicleCounts.total}` },
        ]}
      />
      <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-300">
        You cannot buy cars in GTA VI Story Mode. Steal or claim them, pay a registration fee from $1,400 to $100,000 to
        make them yours, and store them in one of 8 purchasable garages priced from $5,000 to $50,000. Cars and bikes also
        need fuel or electric charging. This catalog lists {confirmed.length} confirmed vehicles. The in-game Progress menu
        counts {vehicleCounts.total} vehicles, {vehicleCounts.baseModels} base models and {vehicleCounts.standout} Standout
        Vehicles. Fastest car:{" "}
        <Link href="/guides/fastest-car-andrew-nodes-thrax" className="font-semibold text-pink-300 underline decoration-pink-300/40 underline-offset-4">
          Andrew Node&apos;s Thrax
        </Link>
        , Speed 9.2. Class picks with photos and bars are on the{" "}
        <Link href="/guides/best-cars" className="font-semibold text-pink-300 underline decoration-pink-300/40 underline-offset-4">
          best cars by class
        </Link>{" "}
        hub.
      </p>

      <VehicleBrowser vehicles={cards} />

      <QuickGuideGrid
        guides={quickGuideCards([
          "red-queen-dubsta",
          "hidden-cars",
          "garage-codes",
          "register-car",
          "buy-a-car",
          "impounded-car",
          "call-your-car",
          "slim-jim",
          "key-cloner",
          "randys-wish-list",
          "pegassi-infernus",
          "car-trackers",
          "fast-and-furious-car",
          "1010-murals",
          "la-perle-garage",
          "declasse-vamos",
          "wyman-cars",
          "motorcycle",
          "refuel",
          "repair-car",
          "customize-car",
          "plane",
          "sell-cars",
          "helicopter",
          "fighter-jet",
          "tank",
          "military-base",
          "boat",
          "turn-signals",
          "headlights",
          "auto-drive",
          "street-races",
          "horn",
          "partner-drive",
          "scan-car",
          "hotwire",
          "carjack",
          "handbrake",
        ])}
      />
    </PageShell>
  );
}
