import Image from "next/image";

import { PhotoThumb, type GalleryShot } from "@/components/media/ShotLightbox";
import { landscapeFitClass } from "@/lib/images/fit";

function uniqueShots(shots: readonly GalleryShot[]) {
  return shots.filter((shot, index, all) => shot.src && all.findIndex((other) => other.src === shot.src) === index);
}

/**
 * A section hero. Three or more distinct stills become a filmstrip that opens
 * in the lightbox. Fewer than that stay as a hero plus a caption, with no
 * second copy of the same frame.
 */
export default function GuideGallery({ shots }: { shots: readonly GalleryShot[] }) {
  const list = uniqueShots(shots);
  if (list.length === 0) return null;
  if (list.length < 3) {
    return (
      <div className="mt-6 space-y-4">
        {list.map((shot) => (
          <figure key={shot.src} data-card="1" data-img-status="photo" data-img-src={shot.src} className="overflow-hidden rounded-[22px] border border-white/10 bg-black">
            <div className="relative aspect-video">
              <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 768px) 768px, 100vw" className={landscapeFitClass(shot.src)} loading="lazy" />
            </div>
            <figcaption className="px-4 py-3 text-sm leading-6 text-zinc-400">
              {shot.caption ? <span>{shot.caption} </span> : null}
              {shot.credit ? <span className="font-bold uppercase tracking-[0.14em] text-zinc-500">{shot.credit}</span> : null}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }
  const [hero, ...rest] = list;
  return (
    <div className="mt-6" data-card-grid="gallery">
      <figure data-card="1" data-img-status="photo" data-img-src={hero.src} className="overflow-hidden rounded-[22px] border border-white/10 bg-black">
        <PhotoThumb shot={hero} shots={list} className="relative block aspect-video w-full" />
        <figcaption className="px-4 py-3 text-sm leading-6 text-zinc-400">
          {hero.caption ? <span>{hero.caption} </span> : null}
          {hero.credit ? <span className="font-bold uppercase tracking-[0.14em] text-zinc-500">{hero.credit}</span> : null}
        </figcaption>
      </figure>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {rest.map((shot) => (
          <li key={shot.src} data-card="1" data-img-status="photo" data-img-src={shot.src}>
            <PhotoThumb shot={shot} shots={list} className="relative block aspect-video w-full overflow-hidden rounded-2xl border border-white/10" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function creditForSrc(src: string) {
  if (src.includes("/images/official/")) return "Image: Rockstar Games";
  if (src.includes("/images/footage/")) return "Gameplay still";
  return "";
}
