import type { PinSprite } from "@/lib/map/pin-canvas";

/**
 * Pre-rasterised pin bitmaps. Each sprite is the same circle-and-glyph artwork
 * as before, drawn once to a small canvas and then stamped with drawImage.
 */
export type SpriteSource = { svg: string; size: number };

export function createSpriteStore(resolve: (key: string, done: boolean) => SpriteSource | null, onLoad: () => void) {
  const cache = new Map<string, PinSprite>();
  const loading = new Set<string>();
  const ratio = () => Math.min(window.devicePixelRatio || 1, 2);

  return function spriteFor(key: string, done: boolean): PinSprite {
    const id = `${key}:${done ? 1 : 0}`;
    const hit = cache.get(id);
    if (hit) return hit;
    if (loading.has(id)) return null;
    const source = resolve(key, done);
    if (!source) return null;
    loading.add(id);
    const image = new Image();
    image.onload = () => {
      const r = ratio();
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(source.size * r);
      canvas.height = Math.round(source.size * r);
      canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
      cache.set(id, { canvas, size: source.size });
      loading.delete(id);
      onLoad();
    };
    image.onerror = () => loading.delete(id);
    image.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(source.svg)}`;
    return null;
  };
}
