import Image from "@/components/SafeImage";
import Link from "next/link";

import { landscapeFitClass } from "@/lib/images/fit";

type Props = {
  title: string;
  category: string;
  href: string;
  image?: string;
  description?: string;
};

export default function SearchResultCard({
  title,
  category,
  href,
  image,
  description,
}: Props) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/50 hover:bg-white/[0.05] hover:shadow-[0_20px_60px_rgba(236,72,153,.18)]"
    >
      <div className="flex items-center gap-3 p-3 sm:gap-5 sm:p-4">

        <div className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#08080A] sm:w-32">

          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="128px"
              className={landscapeFitClass(image)}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs font-black uppercase tracking-[0.12em] text-pink-200">
              GTA
            </div>
          )}

        </div>

        <div className="min-w-0 flex-1">

          <span className="inline-flex max-w-full truncate rounded-full border border-pink-400/30 bg-pink-500/15 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] text-pink-200">

            {category}

          </span>

          <h3 className="mt-2 text-lg font-black leading-tight text-white transition duration-300 group-hover:text-pink-200 sm:text-xl">

            {title}

          </h3>

          {description && (
            <p className="mt-3 line-clamp-2 text-sm leading-7 text-zinc-400">
              {description}
            </p>
          )}

        </div>

        <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-pink-300 sm:flex">

          →

        </div>

      </div>
    </Link>
  );
}