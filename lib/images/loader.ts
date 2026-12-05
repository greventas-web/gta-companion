"use client";

import variants from "./variants.json";

const manifest = variants as Record<string, number[]>;
const EXT = /\.(webp|jpe?g|png)$/i;

/**
 * next/image loader with no server-side optimization.
 * Local images use pre-sized files from scripts/images/variants.mjs when one
 * exists for the requested width; everything else is served as-is.
 */
/** 2560 and 1280 pairs, local or on our Blob stills. */
function pickSized(src: string, width: number) {
  const [pathname, query] = src.split("?");
  if (!/-(?:1280|2560)\.webp$/i.test(pathname)) return src;
  const base = pathname.replace(/-(?:1280|2560)\.webp$/i, "");
  const file = width <= 1280 ? `${base}-1280.webp` : `${base}-2560.webp`;
  return query ? `${file}?${query}` : file;
}

export default function staticImageLoader({ src, width }: { src: string; width: number }) {
  const sized = pickSized(src, width);
  const [pathname] = sized.split("?");
  const sizes = manifest[pathname];
  if (!sizes) return sized;
  const pick = sizes.find((size) => width <= size);
  if (!pick) return sized;
  return `/_v/${pick}${pathname.replace(EXT, ".webp")}`;
}
