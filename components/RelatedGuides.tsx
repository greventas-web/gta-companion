import Link from "next/link";

import type { RelatedGuideLink } from "@/lib/related-guides";

export default function RelatedGuides({
  links,
  heading = "Related guides",
}: {
  links: readonly RelatedGuideLink[];
  heading?: string;
}) {
  if (links.length === 0) return null;

  return (
    <section className="mt-10" aria-labelledby="related-guides-heading">
      <h2 id="related-guides-heading" className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">
        {heading}
      </h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="flex min-h-11 flex-col justify-center rounded-[18px] border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-pink-400/40 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              <span className="font-black text-white">{link.label}</span>
              <span className="mt-0.5 text-sm leading-6 text-zinc-400">{link.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
