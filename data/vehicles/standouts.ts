import type { Vehicle } from "@/types/vehicle";
import {
  keyLentoStandouts,
  polygonKeyLento,
  polygonPortGellhorn,
  portGellhornStandouts,
  standoutSlug,
} from "@/src/data/launch/standout-cars";

const rows = [...keyLentoStandouts, ...portGellhornStandouts];

/** Polygon standout cars that are not already a named catalog vehicle. */
export const standoutVehicles: Vehicle[] = rows.map((car, index) => {
  const source = car.region === "Key Lento" ? polygonKeyLento : polygonPortGellhorn;
  return {
    id: 7000 + index,
    slug: standoutSlug(car.name),
    name: car.name,
    manufacturer: "Not named",
    category: "Standout",
    image: "",
    description: `A ${car.set} standout in ${car.region}. Scan it with the WAiNK app. Polygon says some of these spots are not always spawned.`,
    whereToFind: car.where,
    firstAppearance: "Grand Theft Auto VI",
    status: "Confirmed",
    gallery: [],
    sources: [source],
  };
});
