/**
 * Vehicle photography.
 * Each car has its own file in data/vehicles/images/<slug>.ts.
 * Put a later 4K trailer grab in that file's trailerFrames array.
 * 1. The matching Vice City coastal showroom still in
 *    `/images/showroom/vehicles/<slug>.webp` for every confirmed car.
 * 2. Official Rockstar screenshots and our own gameplay stills as later frames.
 * 3. Otherwise the page draws a class icon.
 */
import { framesFor } from "@/data/vehicles/images";

export const ROCKSTAR_CREDIT = "Image: Rockstar Games";

export type VehicleShot = {
  src: string;
  alt: string;
  credit?: string;
};

const STILL = "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/2026-12-05";

function still(id: string, alt: string): VehicleShot {
  return { src: `${STILL}/${id}-2560.webp`, alt };
}

export function shotsFor(slug: string): VehicleShot[] {
  return framesFor(slug).map((frame) => ({
    src: frame.src,
    alt: frame.alt,
    credit: frame.credit ?? (frame.kind === "rockstar" || frame.kind === "blob" ? ROCKSTAR_CREDIT : undefined),
  }));
}

export function hasVehiclePhoto(slug: string) {
  return shotsFor(slug).length > 0;
}

export const LOCATION_HERO: Record<string, VehicleShot> = {
  "vice-city": {
    src: "/images/official/locations/vice-city-2560.webp",
    alt: "Official screenshot of the Vice City sign at dusk, with a jet overhead",
    credit: ROCKSTAR_CREDIT,
  },
  ambrosia: {
    src: "/images/official/locations/ambrosia-2560.webp",
    alt: "Official screenshot of bikers riding through Ambrosia, past an Ambrosia County sheriff sign",
    credit: ROCKSTAR_CREDIT,
  },
  "mount-kalaga": {
    src: "/images/official/locations/mount-kalaga-2560.webp",
    alt: "Official screenshot of dirt bikes on a track beneath industrial silos in Mount Kalaga",
    credit: ROCKSTAR_CREDIT,
  },
};

export const LOCATION_GALLERY: Record<string, VehicleShot[]> = {
  "vice-city": [
    still("vice-city-downtown-bridge", "A sportbike crossing the causeway into downtown Vice City"),
    still("vice-city-palm-boulevard", "Palm boulevard on the way through Vice City"),
    still("vice-city-palm-traffic", "Palm-lined Vice City traffic"),
  ],
  ambrosia: [still("hog-stars-garage-exterior", "Hog Stars Garage compound exterior in Ambrosia")],
  "mount-kalaga": [
    still("mount-kalaga-national-forest-sign", "The Mt. Kalaga National Forest road sign"),
    still("mount-kalaga-forest-highway", "Forest highway entering Mount Kalaga"),
    still("mount-kalaga-tunnel", "A lit road tunnel on the way into Mount Kalaga"),
    still("mount-kalaga-dirt-trail", "A sunlit dirt trail in the Mount Kalaga forest"),
    still("marshall-riverbank", "Open river country in the Mount Kalaga area"),
  ],
};
