/**
 * Vehicle photography.
 * 1. Official Rockstar screenshots we host (rockstargames.com/VI, 3840 source,
 *    saved here as 2560 and 1280 WebP).
 * 2. Our own stills only when the subject is clear and nobody is standing in
 *    front of it.
 * 3. Otherwise the page draws a class icon. Those slugs are "needs photo-mode shot".
 */

export const ROCKSTAR_CREDIT = "Image: Rockstar Games";

export type VehicleShot = {
  src: string;
  alt: string;
  credit?: string;
};

const VEHICLE = "/images/official/vehicles";
const STILL = "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/2026-12-05";

function official(file: string, alt: string): VehicleShot {
  return { src: `${VEHICLE}/${file}-2560.webp`, alt, credit: ROCKSTAR_CREDIT };
}

function still(id: string, alt: string): VehicleShot {
  return { src: `${STILL}/${id}-2560.webp`, alt };
}

function series(base: string, count: number, alt: string): VehicleShot[] {
  return Array.from({ length: count }, (_, index) => official(`${base}-${String(index + 1).padStart(2, "0")}`, alt));
}

export const vehicleShots: Record<string, VehicleShot[]> = {
  "grotti-cheetah-1995": series("grotti-cheetah-1995", 4, "Official screenshot of the '95 Grotti Cheetah"),
  "shitzu-squalo": series("shitzu-squalo", 4, "Official screenshot of the Shitzu Squalo"),
  "vapid-dominator-buggy": series("vapid-dominator-buggy", 4, "Official screenshot of the '67 Vapid Dominator Buggy"),
  "vapid-ganado": [official("vapid-ganado-01", "Official screenshot of the Vapid Ganado retro build")],
  "vapid-stanier-1955": series("vapid-stanier-1955", 4, "Official screenshot of the '55 Vapid Stanier"),
  "dinka-enduro": [official("dinka-enduro-01", "Official screenshot of the Dinka Enduro")],
  "crest-kayak": [official("crest-kayak-01", "Official screenshot of the Crest Kayak")],
  "vapid-venomous-marshall": [
    still("marshall-front-oak", "Vapid Venomous Marshall head-on on a dirt track, red barn and oak behind"),
    still("marshall-creek-bridge", "Vapid Venomous Marshall descending a riverbank toward a creek"),
    still("marshall-riverbank", "Vapid Venomous Marshall on a riverbank above a wide sandy river"),
    still("marshall-red-barn-yard", "Vapid Venomous Marshall parked in a farmyard beside a smaller sedan"),
    still("marshall-shaded-yard", "Vapid Venomous Marshall under an oak in a farmyard"),
    still("marshall-dirt-powerlines", "Vapid Venomous Marshall on a dirt road under power lines"),
    still("marshall-passing-pickup", "Vapid Venomous Marshall passing a smaller pickup"),
    still("marshall-under-bridge-road", "Vapid Venomous Marshall on a country road under a steel bridge"),
    still("marshall-highway-underpass", "Vapid Venomous Marshall heading under a highway overpass"),
    still("marshall-trail-bridge", "Vapid Venomous Marshall on a dirt trail beside a river and an old bridge"),
  ],
  "bravado-devils-rope-gauntlet": [
    still("devils-rope-gauntlet-wet-street", "Bravado Devil's Rope Gauntlet on a wet street"),
    still("devils-rope-gauntlet-front", "Bravado Devil's Rope Gauntlet, three-quarter front"),
    still("devils-rope-gauntlet-guardhouse", "Bravado Devil's Rope Gauntlet from behind at a guardhouse"),
    still("devils-rope-gauntlet-sidewalk", "Bravado Devil's Rope Gauntlet on a suburban street"),
    still("devils-rope-gauntlet-rail-tracks", "Bravado Devil's Rope Gauntlet on rail tracks"),
    still("stunt-jump-gauntlet-airborne", "Bravado Devil's Rope Gauntlet in the air off a stunt jump"),
    still("devils-rope-gauntlet-industrial", "Bravado Devil's Rope Gauntlet on a road under storm clouds"),
  ],
};

export function shotsFor(slug: string): VehicleShot[] {
  return vehicleShots[slug] ?? [];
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
