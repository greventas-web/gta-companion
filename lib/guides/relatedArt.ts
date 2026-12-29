import { weapons } from "@/data/weapons";
import { shotsFor } from "@/lib/vehicles/photos";

/** Catalog photo for a related-guide card that points at a vehicle or weapon page. */
export function relatedCatalogArt(href: string): { src: string; alt: string } | undefined {
  const vehicle = href.match(/^\/vehicles\/([^/#?]+)/);
  if (vehicle) {
    const shot = shotsFor(vehicle[1])[0];
    if (shot) return { src: shot.src, alt: shot.alt };
  }
  const weapon = href.match(/^\/weapons\/([^/#?]+)/);
  if (weapon) {
    const item = weapons.find((entry) => entry.slug === weapon[1]);
    if (item?.image) return { src: item.image, alt: item.imageAlt || item.name };
  }
  return undefined;
}
