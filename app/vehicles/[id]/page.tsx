import { notFound } from "next/navigation";
import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import VehicleEntry from "@/components/vehicles/VehicleEntry";
import { vehicles } from "@/data/vehicles";
import { pageMetadata } from "@/lib/launch";
import { getStaticPins } from "@/lib/map/catalog";
import { breadcrumbJsonLd, vehicleJsonLd } from "@/lib/seo";
import { THIN_ROBOTS } from "@/lib/thin-content";
import { shotsFor } from "@/lib/vehicles/photos";
import { vehicleIsIndexable, vehicleProse } from "@/lib/vehicles/quality";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return vehicles.map((vehicle) => ({ id: vehicle.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const vehicle = vehicles.find((item) => item.slug === id);
  if (!vehicle) return {};
  const indexable = vehicleIsIndexable(vehicle);
  const hero = shotsFor(vehicle.slug)[0];
  const blurb = indexable
    ? `${vehicle.name} in GTA 6. ${vehicle.paragraphs?.[0] || vehicle.description} Class, stats, locations, and how to get this ${vehicle.category.toLowerCase()}.`
    : shotsFor(vehicle.slug).length
      ? `${vehicle.name} is in the official trailers. It is not a confirmed car on this list.`
      : vehicle.status === "Confirmed"
        ? `${vehicle.name} in GTA 6. Stats and locations are listed when they are confirmed.`
        : "Not seen in GTA 6 yet. This name is from an earlier GTA game.";
  const meta = pageMetadata(`${vehicle.name} GTA 6`, blurb, hero?.src, hero?.alt || vehicle.name);
  if (indexable) return meta;
  return { ...meta, robots: THIN_ROBOTS };
}

export default async function VehicleDetailsPage({ params }: Props) {
  const { id } = await params;
  const vehicle = vehicles.find((item) => item.slug === id);
  if (!vehicle) notFound();
  const mapPins = (vehicle.mapPins ?? []).map((link) => link.pin);
  if (mapPins.length > 0) {
    const known = new Set(getStaticPins().map((pin) => pin.id));
    const missing = mapPins.filter((pin) => !known.has(pin));
    if (missing.length > 0) {
      throw new Error(`${vehicle.slug} points at unknown map pins: ${missing.join(", ")}`);
    }
  }
  const hero = shotsFor(vehicle.slug)[0];
  const description = vehicle.paragraphs?.[0] || vehicleProse(vehicle) || vehicle.name;

  return (
    <PageShell>
      {vehicleIsIndexable(vehicle) ? (
        <>
          <JsonLd
            data={vehicleJsonLd({
              name: vehicle.name,
              path: `/vehicles/${vehicle.slug}`,
              description,
              image: hero?.src,
            })}
          />
          <JsonLd
            data={breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Vehicles", path: "/vehicles" },
              { name: vehicle.name, path: `/vehicles/${vehicle.slug}` },
            ])}
          />
        </>
      ) : null}
      <VehicleEntry vehicle={vehicle} />
    </PageShell>
  );
}
