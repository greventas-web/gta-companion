import { vehicles } from "@/data/vehicles";
import { hasVehiclePhoto } from "@/lib/vehicles/photos";
import type { Vehicle } from "@/types/vehicle";

/** A page leaves noindex only with real prose, a stat, and a real photo. */
export const VEHICLE_WORD_BAR = 300;

export function vehicleProse(vehicle: Vehicle) {
  return [
    vehicle.description,
    vehicle.whereToFind,
    ...(vehicle.paragraphs ?? []),
    ...(vehicle.howToGetSteps ?? []),
    ...(vehicle.faqs ?? []).flatMap((item) => [item.question, item.answer]),
    ...(vehicle.locations ?? []).flatMap((item) => [item.name, item.detail]),
  ]
    .filter(Boolean)
    .join(" ");
}

export function wordCount(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

export function vehicleHasStat(vehicle: Vehicle) {
  const stats = vehicle.stats;
  if (!stats) return false;
  return Object.values(stats).some((value) => typeof value === "number");
}

export function vehicleIsIndexable(vehicle: Vehicle) {
  if (vehicle.status !== "Confirmed") return false;
  if (!hasVehiclePhoto(vehicle.slug)) return false;
  if (!vehicleHasStat(vehicle)) return false;
  return wordCount(vehicleProse(vehicle)) >= VEHICLE_WORD_BAR;
}

export function isIndexableVehicleSlug(slug: string) {
  const vehicle = vehicles.find((item) => item.slug === slug);
  return vehicle ? vehicleIsIndexable(vehicle) : false;
}

export function vehiclesNeedingPhoto() {
  return vehicles
    .filter((vehicle) => vehicle.status === "Confirmed" && !hasVehiclePhoto(vehicle.slug))
    .map((vehicle) => vehicle.name);
}
