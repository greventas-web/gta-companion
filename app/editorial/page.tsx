import type { Metadata } from "next";
import Link from "next/link";

import PageShell from "@/components/PageShell";
import { SimpleHero } from "@/components/simple/SimpleCard";
import { pageMetadata } from "@/lib/launch";
import { SITE } from "@/lib/site";

const description =
  "Who writes GTA Companion, how a guide is tested in the game, and what we leave out. Unofficial fan site, not affiliated with Rockstar Games or Take-Two.";

export const metadata: Metadata = {
  ...pageMetadata("Editorial", description),
  alternates: { canonical: "/editorial" },
};

export default function EditorialPage() {
  return (
    <PageShell>
      <SimpleHero
        title="Editorial"
        image="/images/official/media/screenshots-places-vice-city-vice-city-11.webp"
        imageAlt="Vice City in daylight. Image: Rockstar Games"
        credit="Image: Rockstar Games"
      />
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-pink-300">Last updated December 16, 2026</p>
      <div className="mt-6 max-w-3xl space-y-4 text-base leading-8 text-zinc-200">
        <p>
          GTA Companion is an unofficial fan site run by the people behind {SITE.email}. It is not a Rockstar Games
          site, and it is not checked by Take-Two.           The notes are written for players who are already in Leonida and
          need a code, a shop, or the next practical step. There is no staff
          list of outside writers. The same inbox that receives corrections
          is the one that publishes the page.
        </p>
        <h2 className="pt-4 text-2xl font-black tracking-[-0.03em] text-white">How a guide is tested</h2>
        <p>
          A location, a price, or a code is played before it is published. We record our own footage for the stills
          marked as gameplay. Official screenshots are Rockstar&apos;s, and the page says Images: Rockstar Games. We do
          not copy screenshots from other fan sites.
        </p>
        <p>
          If two sources disagree and we have not seen it ourselves, the detail stays off the page. An empty driveway
          is written as &quot;come back later&quot; when that is what we saw, not as a guarantee the car is always there.
        </p>
        <h2 className="pt-4 text-2xl font-black tracking-[-0.03em] text-white">What we will not print</h2>
        <p>
          Story guides stop at Chapter 3. Later missions are named only when a patch note or a practical unlock needs
          the name, and the page does not describe how those missions end. Cheat pages say that using a cheat turns
          off trophies and saving for that session, because that is what the game does.
        </p>
        <p>
          Painted sunset art is not used as a screenshot. If a card has no still of its own subject, it uses another
          real in-game photo, and the alt text says what the photo actually is.
        </p>
        <h2 className="pt-4 text-2xl font-black tracking-[-0.03em] text-white">What a page is for</h2>
        <p>
          Each guide answers one job: where the thing is, what you do when you get there, and what it counts toward.
          The map is the same job for a single pin. The checklist is the same job for the 100% rows. A page that is
          only a list of names, with no steps, is kept off the search index until it has that job written out.
        </p>
        <p>
          Ads, when they show, are labelled and do not replace the steps. A coming-soon note is not used as the body
          of a guide. If a tool is not ready, the page says so in one line and points at the guide that is ready.
        </p>
        <h2 className="pt-4 text-2xl font-black tracking-[-0.03em] text-white">Corrections</h2>
        <p>
          Send a wrong code or a missing place through the{" "}
          <Link href="/contact" className="text-pink-200 underline underline-offset-4">
            contact page
          </Link>
          . Confirmed fixes are listed on{" "}
          <Link href="/updates" className="text-pink-200 underline underline-offset-4">
            Updates
          </Link>
          . The{" "}
          <Link href="/about" className="text-pink-200 underline underline-offset-4">
            about page
          </Link>{" "}
          is the short version of this note. The{" "}
          <Link href="/privacy" className="text-pink-200 underline underline-offset-4">
            privacy policy
          </Link>{" "}
          covers cookies and Google AdSense.
        </p>
      </div>
    </PageShell>
  );
}
