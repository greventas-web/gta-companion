import type { Metadata } from "next";
import Link from "next/link";

import PageShell from "@/components/PageShell";
import ProBadge from "@/components/pro/ProBadge";
import { SimpleHero } from "@/components/simple/SimpleCard";
import { pageMetadata } from "@/lib/launch";
import { SOCIAL_PROFILES, UNOFFICIAL_DISCLAIMER } from "@/lib/site";
import { comingSoon, formatUpdateDate, updateGroups, type SiteUpdate } from "@/lib/updates";

const description =
  "GTA 6 news through December 31, 2026, plus what has shipped on GTA Companion: a unique weapons guide with exact map pins, pickup notes for melee and throwable weapons, SCOOP containers, all 34 luxury watches, the Weapon Tier List, Compare, and the Leonida map. Unofficial fan site. Not affiliated with Rockstar Games or Take-Two.";

const base = pageMetadata("Updates", description);

export const metadata: Metadata = {
  ...base,
  alternates: { canonical: "/updates" },
  openGraph: {
    ...base.openGraph,
    url: "/updates",
  },
};

const discord = SOCIAL_PROFILES.find((profile) => profile.id === "discord");

const cardClass = "flex h-full flex-col rounded-[24px] border border-white/5 bg-[#08080A] p-6";
const linkCardClass = `${cardClass} transition hover:border-pink-500/40`;

function UpdateCard({ entry }: { entry: SiteUpdate }) {
  const body = (
    <>
      <time dateTime={entry.date} className="text-[11px] font-black uppercase tracking-[0.16em] text-pink-300">
        {formatUpdateDate(entry.date)}
      </time>
      <h3 className="mt-3 text-2xl font-black tracking-[-0.03em] text-white">{entry.title}</h3>
      <p className="mt-3 leading-7 text-zinc-300">{entry.body}</p>
    </>
  );
  if (!entry.href) return <article className={cardClass}>{body}</article>;
  return (
    <Link href={entry.href} className={linkCardClass}>
      {body}
    </Link>
  );
}

export default function UpdatesPage() {
  return (
    <PageShell>
      <SimpleHero
        title="Updates"
        image="/images/official/media/screenshots-places-vice-city-vice-city-01.webp"
        imageAlt="The Vice City sign at sunset, with a plane overhead. Image: Rockstar Games"
        credit="Image: Rockstar Games"
      />
      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        GTA VI news from December 9 to 31, 2026, then the bigger changes on this site, newest first.
      </p>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400">{UNOFFICIAL_DISCLAIMER}</p>

      {updateGroups.map((group) => (
        <section key={group.id} id={group.id} className="mt-14 scroll-mt-36 sm:mt-16">
          <h2 className="text-3xl font-black tracking-[-0.03em] sm:text-4xl">{group.title}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {group.entries.map((entry) => (
              <UpdateCard key={`${entry.date}-${entry.title}`} entry={entry} />
            ))}
          </div>
        </section>
      ))}

      <section id="coming-soon" className="mt-20 scroll-mt-36">
        <p className="text-[11px] font-black uppercase tracking-[0.28em] text-pink-400">Site features</p>
        <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] sm:text-4xl">The platform</h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-300">
          What is open to members today, and optional extras that are on the way.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {comingSoon.map((item) => {
            const card = (
              <>
                <span
                  className={`w-fit rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] ${
                    item.href
                      ? "border border-pink-300/50 bg-gradient-to-r from-pink-500 to-violet-600 text-white"
                      : "border border-pink-400/40 bg-pink-500/10 text-pink-200"
                  }`}
                >
                  {item.status}
                </span>
                {item.id === "badge" ? (
                  <div className="mt-6">
                    <ProBadge size="md" />
                  </div>
                ) : null}
                <h3 className="mt-5 text-2xl font-black tracking-[-0.03em]">{item.title}</h3>
                {item.price ? <p className="mt-3 text-lg font-bold text-pink-200">{item.price}</p> : null}
                <p className="mt-4 leading-7 text-zinc-300">{item.body}</p>
              </>
            );
            return item.href ? (
              <Link key={item.id} href={item.href} className={linkCardClass}>
                {card}
              </Link>
            ) : (
              <article key={item.id} className={cardClass}>
                {card}
              </article>
            );
          })}
        </div>
      </section>

      <section id="report" className="mt-20">
        <p className="text-[11px] font-black uppercase tracking-[0.28em] text-pink-400">Site info</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-[-0.03em] sm:text-4xl">
          Report a missing location or a bug
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
          Send the place name or what went wrong. The contact page and Discord both reach the people who update the site.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Link href="/contact" className={linkCardClass}>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-300">Contact</p>
            <p className="mt-3 text-2xl font-black">contact@gta-companion.com</p>
            <p className="mt-3 leading-7 text-zinc-400">Missing pin, wrong detail, or a broken page.</p>
          </Link>
          {discord ? (
            <a href={discord.href} className={linkCardClass} rel="noopener noreferrer" target="_blank">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-300">Discord</p>
              <p className="mt-3 text-2xl font-black">Join the Discord</p>
              <p className="mt-3 leading-7 text-zinc-400">Post the location or the bug in the community.</p>
            </a>
          ) : null}
        </div>
      </section>
    </PageShell>
  );
}
