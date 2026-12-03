import { ChevronRight } from "lucide-react";
import Link from "next/link";

type BreadcrumbProps = {
  items: {
    label: string;
    href?: string;
  }[];
};

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-zinc-400">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className="rounded-md transition hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="max-w-[14rem] truncate text-zinc-200 sm:max-w-md">
                  {item.label}
                </span>
              )}
              {last ? null : <ChevronRight size={14} className="shrink-0 text-zinc-600" aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
