import Image from "next/image";
import Link from "next/link";

import { landscapeFitClass } from "@/lib/images/fit";
import type { GuideItemCard } from "@/lib/guides/itemCards";

export default function GuideItemCards({ items }: { items: readonly GuideItemCard[] }) {
  if (items.length === 0) return null;

  return (
    <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="group block overflow-hidden rounded-[20px] border border-white/10 bg-[#08080A] transition hover:-translate-y-0.5 hover:border-pink-400/40"
          >
            <div className="relative aspect-video">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 50vw, 240px"
                className={landscapeFitClass(item.image)}
              />
            </div>
            <div className="p-3">
              <p className="line-clamp-2 text-sm font-black leading-tight text-white">{item.title}</p>
              {item.line ? <p className="mt-1 text-xs font-semibold text-pink-200">{item.line}</p> : null}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
