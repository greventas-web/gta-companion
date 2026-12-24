/**
 * Stills that are not 16:9. Cover-cropping these in a landscape card or hero
 * cuts off boats, bike wheels, radio art, or the cat. Contain keeps the full
 * frame on the dark plate.
 */
const CONTAIN_IN_LANDSCAPE = new Set([
  "/images/official/activities/jet-skis.webp",
  "/images/official/frames/feral-cat.webp",
  "/images/official/radio/afrobank-background.webp",
  "/images/official/radio/chamber-background.webp",
  "/images/official/radio/cocoteo-background.webp",
  "/images/official/radio/country-background.webp",
  "/images/official/radio/dirty-south-background.webp",
  "/images/official/radio/flash-background.webp",
  "/images/official/weapons/klose-k17.webp",
  "/images/footage/phone/phone-home.webp",
  "/images/footage/vehicles/hung-carbon-rs-tree-approach.webp",
  "/images/footage/vehicles/hung-carbon-rs-hanging-chain.webp",
  "/images/footage/vehicles/hung-carbon-rs-vehicle-card.webp",
  "/images/footage/vehicles/gunrunner-kamacho-warehouse-garage.webp",
]);

export function canonicalImageSrc(src?: string) {
  if (!src) return "";
  return src.split("?")[0].replace(/^\/_v\/(?:640|1080)/, "");
}

export function shouldContainInLandscape(src?: string) {
  const path = canonicalImageSrc(src);
  // Gameplay weapon frames are 16:10. Cover-cropping them in a 16:9 card clips barrels and grips.
  if (path.startsWith("/images/footage/weapons/")) return true;
  return CONTAIN_IN_LANDSCAPE.has(path);
}

/** object-fit classes for a 16:9 photo frame. */
export function landscapeFitClass(src?: string, extra = "") {
  const fit = shouldContainInLandscape(src) ? "object-contain object-center" : "object-cover object-center";
  return extra ? `${fit} ${extra}` : fit;
}
