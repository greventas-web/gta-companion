import Image from "next/image";

import type { TrailerFrame } from "@/lib/media/trailerCatalog";

const CREDIT = "Image: Rockstar Games";

/** Official trailer stills with a real width and height, lazy loaded, and a visible credit. */
export default function TrailerStrip({
  frames,
  heading = "From the trailers",
}: {
  frames: readonly TrailerFrame[];
  heading?: string;
}) {
  if (frames.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">{heading}</h2>
      <div className="mt-4 grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {frames.map((frame) => (
          <figure key={frame.id} className="overflow-hidden rounded-[20px] border border-white/10 bg-[#08080A]">
            <Image
              src={frame.src}
              alt={frame.alt}
              width={frame.width}
              height={frame.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
              loading="lazy"
              className="h-auto w-full"
            />
            {frame.src.startsWith("/images/official/") || frame.src.startsWith("http") ? (
              <figcaption className="px-3 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                {CREDIT}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </section>
  );
}
