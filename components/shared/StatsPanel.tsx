import StatBar from "@/components/shared/StatBar";

export type SpecPill = {
  label: string;
  value: string;
};

export type StatMeter = {
  label: string;
  value?: number;
};

export function knownSpec(value: string | number | undefined | null): string | null {
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  const shown = typeof value === "string" ? value.trim() : "";
  if (!shown) return null;
  if (/^(unknown|n\/a|none listed|not shown|not named)$/i.test(shown)) return null;
  return shown;
}

export function specPill(label: string, value: string | number | undefined | null, always = false): SpecPill | null {
  const shown = knownSpec(value);
  if (shown) return { label, value: shown };
  if (always) return { label, value: "TBA" };
  return null;
}

export default function StatsPanel({
  pills,
  bars,
  footnote,
}: {
  pills: SpecPill[];
  bars: StatMeter[];
  footnote?: string;
}) {
  return (
    <section className="mt-6 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-white/[0.06] via-[#0c0c12] to-[#09090d] p-4 shadow-[0_24px_80px_rgba(0,0,0,.35)] sm:p-6">
      <div className="flex items-end justify-between gap-3">
        <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Stats</h2>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">In-game card</p>
      </div>

      {pills.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {pills.map((pill) => (
            <li
              key={pill.label}
              className="min-w-[7.5rem] flex-1 rounded-2xl border border-white/10 bg-black/25 px-3.5 py-2.5 sm:flex-none"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-zinc-500">{pill.label}</p>
              <p className="mt-1 text-sm font-black text-white">{pill.value}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {bars.length > 0 ? (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {bars.map((bar) => (
            <StatBar key={bar.label} label={bar.label} value={bar.value} />
          ))}
        </div>
      ) : null}

      {footnote && bars.length > 0 ? <p className="mt-4 text-sm leading-6 text-zinc-400">{footnote}</p> : null}
    </section>
  );
}
