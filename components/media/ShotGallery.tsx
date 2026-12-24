import Image from "next/image";

import { landscapeFitClass } from "@/lib/images/fit";
import type { VehicleShot } from "@/lib/vehicles/photos";

export default function ShotGallery({
  shots,
  heading = "Gallery",
}: {
  shots: readonly VehicleShot[];
  heading?: string;
}) {
  if (shots.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">{heading}</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {shots.map((shot) => {
          const portrait = shot.src.includes("-4x5-");
          return (
          <figure key={shot.src} className="overflow-hidden rounded-[20px] border border-white/10 bg-[#08080A]">
            {portrait ? (
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1280}
                height={1600}
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 640px"
                loading="lazy"
                className="h-auto w-full"
              />
            ) : (
              <div className="relative aspect-video">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 640px"
                  className={landscapeFitClass(shot.src)}
                />
              </div>
            )}
            {shot.credit ? (
              <figcaption className="px-3 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                {shot.credit}
              </figcaption>
            ) : null}
          </figure>
          );
        })}
      </div>
    </section>
  );
}
