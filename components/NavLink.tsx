"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  accent?: boolean;
};

export default function NavLink({
  href,
  children,
  accent = false,
}: Props) {
  const pathname = usePathname();

  const active =
    pathname === href ||
    (href !== "/" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className="group relative flex h-20 items-center whitespace-nowrap rounded-full px-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 xl:px-3"
    >
      <span
        className={`relative z-10 text-[15px] font-semibold tracking-[-0.02em] transition-colors duration-300 ${
          active ? "text-white" : accent ? "text-pink-200 group-hover:text-white" : "text-zinc-300 group-hover:text-white"
        }`}
      >
        {children}
      </span>

      <span
        className={`absolute bottom-2 left-1/2 h-[3px] -translate-x-1/2 rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 transition-all duration-300 ${
          active ? "w-8 opacity-100" : "w-0 opacity-0 group-hover:w-8 group-hover:opacity-100"
        }`}
      />
    </Link>
  );
}