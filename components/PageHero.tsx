import { ReactNode } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

import { landscapeFitClass } from "@/lib/images/fit";

type Props = {
  badge: string;
  title: string;
  description: string;
  children?: ReactNode;
  image?: string;
  imageAlt?: string;
};

export default function PageHero({
  badge,
  title,
  description,
  children,
  image,
  imageAlt = "",
}: Props) {
  const src = image || "/images/official/media/screenshots-places-vice-city-vice-city-03.webp";
  return (
    <section className="relative mb-10 overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A] shadow-[0_40px_120px_rgba(0,0,0,.45)]">
      <div className="relative aspect-[16/9]">
        <Image
          src={src}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1400px) 92vw, 1400px"
          className={landscapeFitClass(src)}
        />
      </div>

      <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex w-fit max-w-full items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-2 text-pink-400 backdrop-blur-xl">
          <Sparkles className="shrink-0" size={14} />
          <span className="min-w-0 break-words text-[10px] font-black uppercase leading-5 tracking-[0.12em] sm:text-[11px] sm:tracking-[0.2em]">
            {badge}
          </span>
        </div>

        <h1 className="mt-5 max-w-5xl break-words text-4xl font-black leading-tight tracking-[-0.03em] text-white lg:text-5xl">
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-100">
          {description}
        </p>

        {children && (
          <div className="mt-5">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
