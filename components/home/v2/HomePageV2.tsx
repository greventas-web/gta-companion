import Link from "next/link";
import SimpleCard from "@/components/simple/SimpleCard";
import SupportCta from "@/components/support/SupportCta";
import { homeHubs } from "@/lib/simple/hubs";

import FeaturedNewsV2 from "./FeaturedNewsV2";
import HomeHero from "./HomeHero";
import StartHere from "./StartHere";

export default function HomePageV2() {
  return (
    <main className="overflow-x-hidden bg-[#040404] text-white">
      <HomeHero />

      <section className="mx-auto max-w-[1600px] px-6 pt-10 sm:px-10 lg:px-14">
        <h2 className="text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">How to use this site</h2>
        <div className="mt-4 max-w-3xl space-y-4 text-base leading-8 text-zinc-300">
          <p>
            Start with the map if you are already in Leonida and need a place. Open Layers, turn on one category, and search the name.
            Mark a pin found and it stays on this device. The card on a pin links to the guide for that subject.
          </p>
          <p>
            Start with the guides if you are planning a session. The long guides cover money, guns, cars, the story through Chapter 3,
            and 100% completion. They are written from our own play. A code or a price goes on a page only after we have checked it in
            the game. If we have not checked it, it is left off.
          </p>
          <p>
            The{" "}
            <Link href="/checklist" className="text-pink-300 underline underline-offset-4">
              100% checklist
            </Link>{" "}
            is the task list from the completion guide, saved in this browser. It is separate from the pins on the map. Who writes the
            notes, and how a guide is tested, is on the{" "}
            <Link href="/editorial" className="text-pink-300 underline underline-offset-4">
              editorial page
            </Link>
            .
          </p>
        </div>
      </section>

      <StartHere />

      <section className="mx-auto max-w-[1600px] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <h2 className="mb-8 text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">Browse</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeHubs.map((hub) => (
            <SimpleCard
              key={hub.href}
              href={hub.href}
              title={hub.title}
              image={hub.image}
              imageAlt={hub.imageAlt}
              line={hub.line}
              kind={hub.kind}
            />
          ))}
        </div>
      </section>

      <div className="px-6 sm:px-10 lg:px-14">
        <SupportCta placement="home" />
      </div>

      <FeaturedNewsV2 />
    </main>
  );
}
