export default function StatBar({
  label,
  value,
}: {
  label: string;
  value?: number;
}) {
  const known = typeof value === "number" && Number.isFinite(value);
  const width = known ? Math.max(0, Math.min(100, value * 10)) : 0;

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-white/10"
        role="img"
        aria-label={known ? `${label} ${value} out of 10` : `${label} unknown`}
      >
        {known ? (
          <div
            className="h-full rounded-full bg-gradient-to-r from-pink-500 to-violet-400"
            style={{ width: `${width}%` }}
          />
        ) : (
          <div className="h-full w-full bg-white/[0.04]" />
        )}
      </div>
      <span className={`w-[4.5rem] shrink-0 text-right text-sm font-black ${known ? "text-white" : "text-zinc-500"}`}>
        {known ? `${value} / 10` : "Unknown"}
      </span>
    </div>
  );
}
