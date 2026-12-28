import Link from "next/link";

export default function ExactMapButton({ href }: { href?: string | null }) {
  if (!href) return null;
  return (
    <Link
      href={href}
      className="mt-6 inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/15 px-5 py-2.5 text-sm font-semibold text-violet-100 transition hover:bg-violet-500/25"
    >
      View exact spot on Map
    </Link>
  );
}
