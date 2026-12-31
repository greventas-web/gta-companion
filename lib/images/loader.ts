"use client";

import variants from "./variants.json";

const manifest = variants as Record<string, number[]>;
const EXT = /\.(webp|jpe?g|png)$/i;

/**
 * next/image loader with no server-side optimization.
 * Local images use pre-sized files from scripts/images/variants.mjs when one
 * exists for the requested width; everything else is served as-is.
 */
/**
 * Sized pairs, local or on our Blob stills.
 * 4:5 and wide names are matched first. A 4:5 file ends in -4x5-1280.webp,
 * which the plain -1280 rule would otherwise rewrite into a 16:9 HUD frame.
 */
function pickSized(src: string, width: number) {
  const [pathname, query] = src.split("?");
  const withQuery = (file: string) => (query ? `${file}?${query}` : file);

  if (/-4x5-(?:640|1280)\.webp$/i.test(pathname)) {
    const base = pathname.replace(/-4x5-(?:640|1280)\.webp$/i, "");
    const file = width <= 640 ? `${base}-4x5-640.webp` : `${base}-4x5-1280.webp`;
    return withQuery(file);
  }

  if (/-wide-(?:1280|2560)\.webp$/i.test(pathname)) {
    const base = pathname.replace(/-wide-(?:1280|2560)\.webp$/i, "");
    const file = width <= 1280 ? `${base}-wide-1280.webp` : `${base}-wide-2560.webp`;
    return withQuery(file);
  }

  // A 4:5 or wide name that did not match above is left alone, so it can never
  // be rewritten into the 16:9 file (those 16:9 frames are the ones with HUD).
  if (pathname.includes("-4x5-") || pathname.includes("-wide-")) return src;
  if (!/-(?:1280|2560)\.webp$/i.test(pathname)) return src;
  const base = pathname.replace(/-(?:1280|2560)\.webp$/i, "");
  const file = width <= 1280 ? `${base}-1280.webp` : `${base}-2560.webp`;
  return withQuery(file);
}

export default function staticImageLoader({ src, width }: { src: string; width: number }) {
  const sized = pickSized(src, width);
  const [pathname] = sized.split("?");
  const sizes = manifest[pathname];
  if (!sizes) return sized;
  const pick = sizes.find((size) => width <= size) ?? sizes[sizes.length - 1];
  if (!pick) return sized;
  return `/_v/${pick}${pathname.replace(EXT, ".webp")}`;
}
