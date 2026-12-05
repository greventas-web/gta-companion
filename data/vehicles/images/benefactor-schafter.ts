import type { VehicleImageMap } from "./types";

const CREDIT = "Image: Rockstar Games";

/** Only the three stills whose trunk badge reads SCHAFTER. 16:9 frames show HUD, so these are the 4:5 crops. */
const map: VehicleImageMap = {
  slug: "benefactor-schafter",
  frames: [],
  trailerFrames: [
    {
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-dark-luxury-sedan-on-a-sunlit-vice-city-highway-ext-07663-4x5-1280.webp",
      alt: "Benefactor Schafter from behind on a sunlit Vice City highway",
      kind: "blob",
      credit: CREDIT,
    },
    {
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-dark-luxury-sedan-with-schafter-badge-leaving-a-ext-09520-4x5-1280.webp",
      alt: "Benefactor Schafter with the trunk badge visible, leaving a car park",
      kind: "blob",
      credit: CREDIT,
    },
    {
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-dark-luxury-sedan-with-schafter-badge-in-a-car-p-ext-09550-4x5-1280.webp",
      alt: "Benefactor Schafter with the trunk badge visible in a car park",
      kind: "blob",
      credit: CREDIT,
    },
  ],
};

export default map;
