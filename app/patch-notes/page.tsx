import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import { QuickFacts, SimpleHero } from "@/components/simple/SimpleCard";
import { hubArticleJsonLd, hubBreadcrumbJsonLd } from "@/lib/article-jsonld";
import { landscapeFitClass } from "@/lib/images/fit";
import { pageMetadata } from "@/lib/launch";
import { UNOFFICIAL_DISCLAIMER } from "@/lib/site";
import {
  latestPatch,
  patchNoteSources,
  patchNotes,
  PATCH_NOTES_CHECKED,
} from "@/src/data/patch-notes";

const title = "GTA 6 Patch Notes";
const description =
  "GTA 6 title updates since launch: November 23, November 30, and December 8, 2026. PS5 and Xbox versions, download sizes, and the key fixes. Unofficial.";
const hero = "/images/official/media/screenshots-places-leonida-keys-leonida-keys-02.webp";

const base = pageMetadata(title, description);

export const metadata: Metadata = {
  ...base,
  alternates: { canonical: "/patch-notes" },
  openGraph: {
    ...base.openGraph,
    url: "/patch-notes",
  },
};

export default function PatchNotesPage() {
  return (
    <PageShell>
      <JsonLd
        data={hubArticleJsonLd({
          title,
          description,
          path: "/patch-notes",
          image: hero,
          updated: PATCH_NOTES_CHECKED,
        })}
      />
      <JsonLd
        data={hubBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "News", path: "/news" },
          { name: "Patch notes", path: "/patch-notes" },
        ])}
      />
      <SimpleHero
        title="Patch notes"
        image={hero}
        imageAlt="A sunny Leonida Keys street with a scooter, a bus, and an iguana. Image: Rockstar Games"
        credit="Image: Rockstar Games"
      />
      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        Every GTA 6 title update since launch, newest first. Check back here when the next patch lands.
      </p>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400">{UNOFFICIAL_DISCLAIMER}</p>

      <QuickFacts
        wide
        facts={[
          { label: "Latest PS5", value: latestPatch.ps5 },
          { label: "Latest Xbox", value: latestPatch.xbox },
          { label: "Released", value: latestPatch.dateLabel },
          { label: "Download", value: latestPatch.size },
          { label: "New content", value: "None in the notes" },
          { label: "Checked", value: "December 28, 2026" },
        ]}
      />

      <p className="mt-6 max-w-3xl text-base leading-7 text-zinc-300">
        On PS5, highlight GTA VI, press Options, and open Information to see the installed version. The day-of write-ups stay on{" "}
        <Link href="/news" className="font-semibold text-pink-300 underline decoration-pink-300/40 underline-offset-4">
          News
        </Link>
        . Mission checks if a job will not finish stay on the{" "}
        <Link href="/guides/patch-notes" className="font-semibold text-pink-300 underline decoration-pink-300/40 underline-offset-4">
          known-bugs guide
        </Link>
        .
      </p>

      <ol className="mt-12 grid gap-6">
        {patchNotes.map((patch, index) => (
          <li
            key={patch.id}
            className="overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03]"
          >
            <div className="relative aspect-video bg-black">
              <Image
                src={patch.image}
                alt={patch.imageAlt}
                fill
                sizes="(min-width: 1024px) 960px, 100vw"
                className={landscapeFitClass(patch.image)}
              />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-pink-300">
                  {index === 0 ? "Latest · " : ""}
                  {patch.dateLabel}
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-[-0.03em] text-white sm:text-3xl">
                  {patch.ps5}
                  <span className="text-zinc-500"> · </span>
                  Xbox {patch.xbox}
                </h2>
                <p className="mt-2 text-sm font-semibold text-zinc-400">{patch.size}</p>
                {patch.rockstarTitle ? (
                  <p className="mt-1 text-sm text-zinc-500">Rockstar notes: {patch.rockstarTitle}</p>
                ) : null}
                <p className="mt-4 text-base leading-7 text-zinc-200">{patch.summary}</p>
                <ul className="mt-5 space-y-2">
                  {patch.fixes.map((fix) => (
                    <li
                      key={fix}
                      className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm leading-6 text-zinc-100"
                    >
                      {fix}
                    </li>
                  ))}
                </ul>
                <Link
                  href={patch.newsHref}
                  className="mt-5 text-sm font-bold text-pink-300 underline decoration-pink-300/40 underline-offset-4 hover:text-white"
                >
                  Day-of news post
                </Link>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-14 max-w-3xl">
        <h2 className="border-l-2 border-pink-400 pl-4 text-2xl font-black tracking-[-0.02em] text-white sm:text-3xl">
          What to expect next
        </h2>
        <p className="mt-4 text-base leading-8 text-zinc-200">
          As of December 28, 2026, Rockstar Support still ends with the December 8 notes. No fourth title update has shipped. Lists circulating as 1.004 repeat the December 8 fixes under a new number. Rockstar has not dated the next patch.
        </p>
        <p className="mt-4 text-base leading-8 text-zinc-200">
          A hidden Reduce Vignetting setting turned up in the files on December 26. It is not in the menu, and Rockstar has not announced it. That find is not a released patch. Details are in the{" "}
          <Link
            href="/news/gta-vi-this-week-december-28"
            className="font-semibold text-pink-300 underline decoration-pink-300/40 underline-offset-4"
          >
            December 28 weekly roundup
          </Link>
          .
        </p>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="text-xs font-black uppercase tracking-[0.18em] text-zinc-500">Sources</h2>
        <ul className="mt-3 space-y-2">
          {patchNoteSources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm leading-6 text-zinc-300 underline decoration-white/20 underline-offset-4 hover:text-pink-200"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-6 text-zinc-500">
          Download sizes come from console reports, not from Rockstar. Rockstar Support last updated the notes article on December 8, 2026. This page was checked on December 28, 2026.
        </p>
      </section>
    </PageShell>
  );
}
