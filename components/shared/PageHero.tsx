import Image from "next/image";

import { landscapeFitClass } from "@/lib/images/fit";

type Props = {
  badge: string;
  title: string;
  description: string;
};

export default function PageHero({
  badge,
  title,
  description,
}: Props) {
  return (
    <section className="relative mb-12 overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A]">
      <div className="relative aspect-[16/9]">
        <Image src="/images/official/media/screenshots-places-vice-city-vice-city-03.webp" alt="" fill priority sizes="(max-width: 640px) 100vw, (max-width: 1400px) 92vw, 1400px" className={landscapeFitClass("/images/official/media/screenshots-places-vice-city-vice-city-03.webp")} />
      </div>

      <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10">
        <div className="inline-flex max-w-full break-words rounded-full border border-pink-300/40 bg-pink-500/15 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-pink-100">
          {badge}
        </div>

        <h1 className="mt-4 max-w-4xl break-words text-4xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl">
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-200">
          {description}
        </p>
      </div>
    </section>
  );
}
