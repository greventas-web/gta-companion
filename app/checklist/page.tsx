import type { Metadata } from "next";
import Link from "next/link";

import CompletionChecklist from "@/components/checklist/CompletionChecklist";
import PageShell from "@/components/PageShell";
import { SimpleHero } from "@/components/simple/SimpleCard";
import { pageMetadata } from "@/lib/launch";
import { hundredPercentGuide } from "@/src/data/launch/long-guides/100-percent-completion";

const title = "GTA 6 100% checklist";
const description =
  "Tick off the GTA 6 100% tasks on this device: story, robberies, collectibles, stunts, ranges and scans. The counts match the 100% guide. Unofficial.";

export const metadata: Metadata = {
  ...pageMetadata(title, description),
  alternates: { canonical: "/checklist" },
};

export default function ChecklistPage() {
  const table = hundredPercentGuide.sections.find((section) => section.id === "checklist")?.table;
  const rows = table?.rows ?? [];

  return (
    <PageShell>
      <SimpleHero
        title="100% checklist"
        image="/images/official/media/screenshots-places-leonida-keys-leonida-keys-01.webp"
        imageAlt="The Leonida Keys from the air. Image: Rockstar Games"
        credit="Image: Rockstar Games"
      />
      <div className="mt-8 max-w-3xl space-y-4 text-base leading-8 text-zinc-200">
        <p>
          100% in GTA 6 is kinder than a full clear of every list. Most lines only need part of the set, nothing on the checklist can be
          missed for good, and progress counts from the first hour even though the in-game list stays hidden until you finish the story. It
          then shows under Progress, Stats. Finishing it unlocks the A Long Road trophy.
        </p>
        <p>
          The rows below are the same tasks as the{" "}
          <Link href="/guides/100-percent-completion" className="text-pink-200 underline underline-offset-4">
            100% completion guide
          </Link>
          . Mark a row when that line is done. The marks stay in this browser. Pins you mark on the{" "}
          <Link href="/map" className="text-pink-200 underline underline-offset-4">
            Leonida map
          </Link>{" "}
          are a separate list, for individual places.
        </p>
        <p>
          The lists that need every entry are the robberies, underwater discoveries, shooting ranges, drone time trials and Bret&apos;s target
          decks. Stunts need any 300 of 397. Cards need 15 of 18 sets. Flamingos need any 100 of 125, and only the black-and-white beak counts.
          Cheats stay locked until the story is finished, and using one turns off trophies and saving for that session.
        </p>
        <h2 className="pt-2 text-2xl font-black tracking-[-0.03em] text-white">How to use the list</h2>
        <p>
          Work one row at a time. The Needed line is the count that matters, not a demand to clear every spawn. When that count is done in
          your save, tick the row. The tick is stored in this browser only. Clearing the marks does not change the game.
        </p>
        <p>
          Do the story first. The in-game checklist stays hidden until the story is finished, but the tasks themselves count from the first
          hour, so the rows here are safe to use before that menu appears. After the credits, compare this list with Progress, Stats, and
          tick anything the game already counted.
        </p>
        <p>
          Last updated December 16, 2026. The numbers are the ones in the{" "}
          <Link href="/guides/100-percent-completion" className="text-pink-200 underline underline-offset-4">
            100% completion guide
          </Link>
          . How those notes are checked is on the{" "}
          <Link href="/editorial" className="text-pink-200 underline underline-offset-4">
            editorial page
          </Link>
          .
        </p>
      </div>
      <CompletionChecklist rows={rows.filter((row): row is [string, string] => row.length >= 2).map((row) => [row[0], row[1]] as const)} />
    </PageShell>
  );
}
