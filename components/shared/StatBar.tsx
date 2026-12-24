export default function StatBar({
  label,
  value,
}: {
  label: string;
  value?: number;
}) {
  const known = typeof value === "number" && Number.isFinite(value);
  const width = known ? Math.max(0, Math.min(100, value * 10)) : 0;
  const shown = known ? (Number.isInteger(value) ? String(value) : value.toFixed(1)) : "TBA";

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,.04)]">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-zinc-400">{label}</p>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-black tabular-nums ${
            known
              ? "bg-pink-500/15 text-pink-100 ring-1 ring-pink-400/25"
              : "bg-white/[0.04] text-zinc-500 ring-1 ring-white/10"
          }`}
        >
          {known ? `${shown} / 10` : "TBA"}
        </span>
      </div>
      <div
        className={`relative mt-3 h-2.5 overflow-hidden rounded-full ${
          known ? "bg-white/10" : "border border-dashed border-white/15 bg-white/[0.03]"
        }`}
        role="img"
        aria-label={known ? `${label} ${shown} out of 10` : `${label} to be announced`}
      >
        {known ? (
          <>
            <div
              className="h-full rounded-full bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 shadow-[0_0_16px_rgba(236,72,153,.45)]"
              style={{ width: `${width}%` }}
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent 0 9%, rgba(7,7,12,.45) 9% 10%)",
              }}
            />
          </>
        ) : (
          <div
            className="h-full w-full opacity-70"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 10px, transparent 10px 18px)",
            }}
          />
        )}
      </div>
    </div>
  );
}
