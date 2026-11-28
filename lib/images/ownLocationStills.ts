/**
 * Our own footage stills for the location pages. Locations without one get
 * the designed card, never an official Rockstar image.
 */
export const OWN_LOCATION_STILLS: Record<string, { src: string; alt: string }> = {
  "vice-city": { src: "/images/footage/locations/southside-vice-city.webp", alt: "Driving into Vice City past a sign for Southside and Peacock Bay" },
  "leonida-keys": { src: "/images/footage/locations/key-lento.webp", alt: "The Key Lento Marina Club seen from a seaplane" },
  grassrivers: { src: "/images/footage/animals/american-alligator.webp", alt: "An alligator on a grassy bank in the Grassrivers" },
  "port-gellhorn": { src: "/images/footage/properties/starlet-motel-sign.webp", alt: "The Starlet Motel sign in Port Gellhorn" },
};
