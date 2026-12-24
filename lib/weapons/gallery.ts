/** Old shop cutouts on a purple glow. They are not the current armory renders. */
export function isLegacyWeaponCutout(src: string) {
  return src.includes("/images/footage/weapons/");
}

export function freshWeaponGallery(gallery: readonly string[], primary?: string) {
  const seen = new Set<string>(primary ? [primary] : []);
  const next: string[] = [];
  for (const src of gallery) {
    if (!src || seen.has(src) || isLegacyWeaponCutout(src)) continue;
    seen.add(src);
    next.push(src);
  }
  return next;
}
