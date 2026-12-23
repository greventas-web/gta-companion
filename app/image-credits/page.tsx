import type { Metadata } from "next";
import Link from "next/link";

import PageShell from "@/components/PageShell";
import { SimpleHero } from "@/components/simple/SimpleCard";
import { pageMetadata } from "@/lib/launch";

const description =
  "Image credits for GTA Companion. Official stills are Rockstar Games. Gameplay stills are ours. Designed cards are not photographs. Unofficial.";

export const metadata: Metadata = {
  ...pageMetadata("Image credits", description),
  alternates: { canonical: "/image-credits" },
};

export default function ImageCreditsPage() {
  return (
    <PageShell>
      <SimpleHero
        title="Image credits"
        image="/images/official/media/screenshots-places-vice-city-vice-city-03.webp"
        imageAlt="Vice City in daylight. Image: Rockstar Games"
        credit="Image: Rockstar Games"
      />
      <div className="mt-8 max-w-3xl space-y-4 text-base leading-8 text-zinc-200">
        <p>Image: Rockstar Games.</p>
        <p>
          Official screenshots, artwork, and trailer frames on this site come from Rockstar Games: the Grand Theft Auto VI
          site, the Newswire, and the press kits Rockstar publishes. They are credited on the picture or in this line.
          GTA Companion is not affiliated with Rockstar Games or Take-Two.
        </p>
        <p>
          Stills marked &quot;Gameplay still&quot; are from our own play on a PS5. They are not press art, and they are not copied
          from other fan sites.
        </p>
        <p>
          Some character, store, and property cards use in-game stills collected by GTA Wiki. Those files are community
          captures of Rockstar Games footage. Copyright remains with Rockstar Games. Wiki text is CC BY-NC-SA.
        </p>
        <p>
          A designed card is a purple and green plate with an icon. It is used when we do not have a real still of that
          exact place. It is not a photograph, and it is not a painted sunset.
        </p>
        <p>
          The same photograph is not repeated on one page. If the hero already uses a still, the matching location card
          is a designed plate so the picture is not shown twice.
        </p>
        <p>
          How a guide is checked is on the{" "}
          <Link href="/editorial" className="text-pink-200 underline underline-offset-4">
            editorial page
          </Link>
          .
        </p>
      </div>
    </PageShell>
  );
}
