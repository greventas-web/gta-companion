import Link from "next/link";

import CopyCodeButton from "@/components/guides/CopyCodeButton";
import { safeCodeBoard, type SafeCodeRow } from "@/src/data/launch/safe-code-board";

const GROUPS: { id: SafeCodeRow["group"]; title: string; line: string }[] = [
  { id: "hideouts", title: "Gang hideout safes", line: "Fixed codes that stay the same in every game." },
  { id: "garages", title: "Garage keypads", line: "Each door hides a car worth keeping." },
  { id: "story", title: "Story keypads and passwords", line: "These only count during the named job or chapter window." },
  { id: "secrets", title: "Secret passwords and hidden safes", line: "Yacht, lab, bunker and one-off keypad codes." },
];

export default function SafeCodeBoard() {
  return (
    <section id="copy-codes" className="mt-12 max-w-5xl scroll-mt-28">
      <h2 className="border-l-2 border-pink-400 pl-4 text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">
        Copy a code, then open the pin
      </h2>
      <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200 sm:text-lg">
        Tap Copy, paste the code at the keypad, then jump to the map pin. Store, pawn shop and bank safes still roll a
        new code for each save, so those are not on this board.
      </p>
      {GROUPS.map((group) => {
        const rows = safeCodeBoard.filter((row) => row.group === group.id);
        return (
          <div key={group.id} className="mt-8">
            <h3 className="text-xl font-black text-white">{group.title}</h3>
            <p className="mt-1 text-sm font-semibold text-zinc-400">{group.line}</p>
            <ul className="mt-4 grid gap-3">
              {rows.map((row) => (
                <li
                  key={row.id}
                  className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4 sm:flex sm:items-start sm:justify-between sm:gap-4 sm:p-5"
                >
                  <div className="min-w-0">
                    <p className="text-lg font-black text-white">{row.place}</p>
                    <p className="mt-1 font-mono text-2xl font-black tracking-[0.12em] text-pink-200">{row.code}</p>
                    <p className="mt-2 text-sm leading-6 text-zinc-300">{row.location}</p>
                    <p className="mt-1 text-sm font-semibold text-zinc-400">{row.reward}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 sm:mt-0 sm:shrink-0">
                    <CopyCodeButton code={row.code} label={`Copy ${row.place} code ${row.code}`} />
                    {row.mapHref ? (
                      <Link
                        href={row.mapHref}
                        className="inline-flex min-h-11 items-center rounded-full border border-violet-400/40 bg-violet-500/15 px-4 text-sm font-semibold text-violet-100 transition hover:bg-violet-500/25"
                      >
                        Map pin
                      </Link>
                    ) : (
                      <Link
                        href="/map"
                        className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm font-semibold text-zinc-100"
                      >
                        Open map
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
