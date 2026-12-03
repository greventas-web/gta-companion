import Link from "next/link";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#040404] active:scale-[0.98]";

export default function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const classes = `${base} ${
    variant === "primary"
      ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-[0_10px_30px_rgba(236,72,153,.35)] hover:brightness-110"
      : "border border-white/15 bg-white/10 text-white hover:border-pink-300/50"
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {children}
    </button>
  );
}
