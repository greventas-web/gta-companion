/**
 * Stills that are not 16:9. Cover-cropping these in a landscape card or hero
 * cuts off boats, bike wheels, radio art, or the cat. Contain keeps the full
 * frame on the dark plate.
 */
const CONTAIN_IN_LANDSCAPE = new Set([
  "/images/official/activities/jet-skis.webp",
  "/images/official/activities/basketball.webp",
  "/images/official/frames/feral-cat.webp",
  "/images/official/frames/piswasser.webp",
  "/images/official/frames/ecola.webp",
  "/images/official/radio/afrobank-background.webp",
  "/images/official/radio/chamber-background.webp",
  "/images/official/radio/cocoteo-background.webp",
  "/images/official/radio/country-background.webp",
  "/images/official/radio/dirty-south-background.webp",
  "/images/official/radio/flash-background.webp",
  "/images/official/weapons/klose-k17.webp",
  "/images/official/weapons/girardi-es9.webp",
  "/images/official/news/launch-trailer.webp",
  "/images/footage/phone/phone-home.webp",
  "/images/footage/phone/banking-app.webp",
  "/images/footage/phone/fitness-app.webp",
  "/images/footage/phone/ryde-me.webp",
  "/images/footage/animals/american-alligator.webp",
  "/images/footage/vehicles/hung-carbon-rs-tree-approach.webp",
  "/images/footage/vehicles/hung-carbon-rs-hanging-chain.webp",
  "/images/footage/vehicles/hung-carbon-rs-vehicle-card.webp",
  "/images/footage/vehicles/hung-carbon-rs-dropped.webp",
  "/images/footage/vehicles/gunrunner-kamacho-warehouse-garage.webp",
  "/images/footage/vehicles/gunrunner-kamacho-vehicle-card.webp",
  "/images/footage/vehicles/grotti-carbonizzare.webp",
]);

export function canonicalImageSrc(src?: string) {
  if (!src) return "";
  return src.split("?")[0].replace(/^\/_v\/(?:640|1080)/, "");
}

export function shouldContainInLandscape(src?: string) {
  const path = canonicalImageSrc(src);
  // Gameplay weapon frames are 16:10. Cover-cropping them in a 16:9 card clips barrels and grips.
  if (path.startsWith("/images/footage/weapons/")) return true;
  // Phone stills are 16:10. Cover-cropping them clips the handset and app chrome.
  if (path.startsWith("/images/footage/phone/")) return true;
  // Portrait phone wallpapers and 4:5 stills lose heads, guns, and feet in a 16:9 cover crop.
  if (path.includes("-phone-a.") || path.includes("-phone-b.") || path.includes("-4x5-")) return true;
  // Fallback card art and browse plates are 16:10. Cover-cropping them clips roofs, wheels, and gun barrels.
  if (path.startsWith("/images/art/") || path.startsWith("/images/browse/")) return true;
  // Square character portraits lose the face in a 16:9 cover crop.
  if (path.startsWith("/images/wiki/characters/")) return true;
  return CONTAIN_IN_LANDSCAPE.has(path);
}

/** object-fit classes for a 16:9 photo frame. */
export function landscapeFitClass(src?: string, extra = "") {
  const fit = shouldContainInLandscape(src) ? "object-contain object-center" : "object-cover object-center";
  return extra ? `${fit} ${extra}` : fit;
}
