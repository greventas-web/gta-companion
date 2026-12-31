import { mapPinHref } from "@/components/map/MapPinLink";
import { exactMapHrefForEntity } from "@/lib/map/exact";
import { staticMapHref } from "@/lib/map/catalog";
import type { Vehicle } from "@/types/vehicle";

/** Best map link for a catalog car: named pin, entity pin, then the map hub. */
export function vehicleMapHref(vehicle: Vehicle): string {
  const named = vehicle.mapPins?.[0];
  if (named) {
    const href = mapPinHref(named.pin);
    if (href) return href;
  }
  return exactMapHrefForEntity("vehicle", vehicle.slug) || staticMapHref("vehicle", vehicle.slug) || "/map";
}
