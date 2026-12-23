import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import FaqSection, { faqPageJsonLd } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import { UpdatedLine } from "@/components/simple/AnchorList";
import { hubArticleJsonLd, hubBreadcrumbJsonLd } from "@/lib/article-jsonld";
import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, QuickFacts, SimpleHero } from "@/components/simple/SimpleCard";
import { cheatCard } from "@/components/cheats/cheatCards";
import CheatTable from "@/components/cheats/CheatTable";
import { launchMetadata } from "@/lib/launch";
import { itemListJsonLd } from "@/lib/seo";
import { QuickGuideGrid } from "@/components/guides/QuickGuidePage";
import { cheatBasics, cheatFaqs } from "@/src/data/launch/cheat-faqs";
import { cheatSlug, cheatsIn } from "@/src/data/launch/cheats";
import { cheatList } from "@/src/data/launch/cheat-list";
import { quickGuideCards } from "@/src/data/launch/quick-guides";

const title = "GTA 6 Cheats: All 61 Cheat Codes and How to Unlock Them";
const description =
  "All 61 GTA 6 cheats with every known button code and unlock. Cheats turn off saves and trophies for that session. No ending spoilers. Unofficial fan site.";

const cheatIntro = [
  "There are 61 cheats: 10 for the player, 11 for combat, 21 that spawn a vehicle, 3 that change time or weather, and 16 screen filters. The table on this page is that full list. Each row has the effect, the unlock and the button code. If two guides do not print the same sequence, the code cell says \"Not listed\" and a note under it explains what is missing.",
  "Cheats stay locked until the story is finished. Before that, the Cheats menu does not appear and the button codes do nothing. Most cheats also have their own unlock on top of that, such as shooting-range medals, workouts, collectibles or a discovery in the Progress menu. This page does not describe how the story ends. When a row says \"Finish the story,\" it only means the menu exists. It does not say what that ending is.",
  "Entering a code is the same every time. Press D-pad Up to open the phone. Hold L1 and press R1 on PlayStation, or hold LB and press RB on Xbox, then press the D-pad buttons in order. The arrows in the table are that sequence: up, down, left and right.",
  "Using a cheat turns off trophies, achievements and saving for the rest of that session. Save Game stays unavailable until you are in a session where you have not entered one. Make the save you care about before you type a code. That rule covers every row, including the one money cheat, which adds $250,000 and still turns saving and trophies off for the session.",
  "The cards under the table are the same 61, split into weapons, player, vehicles and world. Cards for a vehicle or weapon cheat open the page for what you get. Nothing here goes past the unlock line, and later story chapters are not described.",
];

export const metadata: Metadata = launchMetadata(title, description);

/** Four simple groups: weapons, player, vehicles, world (time, weather and filters). */
const sections = [
  { id: "weapons", heading: "Weapons", list: cheatsIn("combat") },
  { id: "player", heading: "Player", list: cheatsIn("player") },
  { id: "vehicles", heading: "Vehicles", list: cheatsIn("vehicle") },
  { id: "world", heading: "World", list: [...cheatsIn("environment"), ...cheatsIn("filter")] },
];

export default function CheatsPage() {
  return (
    <PageShell>
      <JsonLd
        data={itemListJsonLd(
          "GTA 6 cheats",
          "/cheats",
          cheatList.map((cheat) => ({ name: cheat.name, url: `/cheats#${cheatSlug(cheat.name)}` }))
        )}
      />
      <JsonLd data={hubArticleJsonLd({ title, description, path: "/cheats" })} />
      <JsonLd data={faqPageJsonLd(cheatFaqs)} />
      <JsonLd data={hubBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Cheats", path: "/cheats" }])} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cheats" }]} />
      <div className="mt-6">
        <SimpleHero title="Cheats" kind="cheat" image="/images/official/media/artwork-jason-and-lucia-02-jason-and-lucia-02-landscape.webp" imageAlt="Jason and Lucia on a Vice City dock. Image: Rockstar Games" credit="Image: Rockstar Games" />
      </div>
      <UpdatedLine />

      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        61 cheats: 10 player, 11 combat, 21 vehicles, 3 time or weather, and 16 screen filters. They stay locked until the story is finished, and a code turns off saves and trophies for that session.
      </p>

      <details className="mt-4 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
        <summary className="cursor-pointer text-sm font-bold text-pink-200">How codes, unlocks and saves work</summary>
        <div className="mt-3 space-y-3">
          {cheatIntro.map((paragraph) => (
            <p key={paragraph} className="text-base leading-7 text-zinc-300">
              {paragraph}
            </p>
          ))}
        </div>
      </details>

      <aside
        role="note"
        className="mt-8 max-w-3xl rounded-2xl border border-amber-300/40 bg-amber-400/10 px-5 py-4"
      >
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-200">Saves and trophies</p>
        <p className="mt-2 text-base font-semibold leading-7 text-amber-50">
          Entering a cheat turns off trophies, achievements and saving for the rest of that session.
        </p>
      </aside>

      <QuickFacts facts={cheatBasics} wide />
      <CheatTable />

      {sections.map((section) => (
        <CardGrid key={section.id} id={section.id} heading={section.heading} count={section.list.length} dense>
          {section.list.map((cheat) => (
            <SimpleCard key={cheat.name} {...cheatCard(cheat)} small />
          ))}
        </CardGrid>
      ))}

      <FaqSection faqs={cheatFaqs} />

      <QuickGuideGrid guides={quickGuideCards(["cheats-locked", "flamingos"])} />
    </PageShell>
  );
}
