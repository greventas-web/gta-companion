import type { ReactNode } from "react";

/**
 * Native disclosure for long copy. The text stays in the page, closed until
 * someone asks for it, and it works without JavaScript.
 */
export default function Fold({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <details className="group mt-4 rounded-2xl border border-white/10 bg-white/[0.03] open:bg-white/[0.045]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-3 text-sm font-bold text-pink-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 [&::-webkit-details-marker]:hidden">
        <span>{label}</span>
        <span
          aria-hidden
          className="inline-block text-xs text-zinc-400 transition-transform duration-200 group-open:rotate-180"
        >
          ▾
        </span>
      </summary>
      <div className="space-y-4 px-5 pb-5">{children}</div>
    </details>
  );
}

const body = "text-base leading-7 text-zinc-200 sm:text-lg sm:leading-8";

/** First paragraph stays visible. Three or more fold the rest. */
export function Paragraphs({
  paragraphs,
  lead = false,
}: {
  paragraphs: readonly string[];
  lead?: boolean;
}) {
  if (paragraphs.length === 0) return null;
  const [first, ...rest] = paragraphs;
  const fold = rest.length >= 2;
  return (
    <div className="mt-8 max-w-3xl space-y-4">
      <p className={lead ? "text-lg font-semibold leading-8 text-zinc-100 sm:text-xl" : body}>{first}</p>
      {fold ? (
        <Fold label="More detail">
          {rest.map((paragraph) => (
            <p key={paragraph} className={body}>
              {paragraph}
            </p>
          ))}
        </Fold>
      ) : (
        rest.map((paragraph) => (
          <p key={paragraph} className={body}>
            {paragraph}
          </p>
        ))
      )}
    </div>
  );
}
