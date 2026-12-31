import type { Metadata } from "next";
import { notFound } from "next/navigation";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import RelatedGuides from "@/components/RelatedGuides";
import { MissionPlate } from "@/components/simple/MissionCard";
import SimpleDetail from "@/components/simple/SimpleDetail";
import SpoilerReveal from "@/components/SpoilerReveal";
import { detailMetadata } from "@/lib/pages";
import { relatedGuidesForMission } from "@/lib/related-guides";
import { breadcrumbJsonLd, missionJsonLd } from "@/lib/seo";
import { THIN_ROBOTS } from "@/lib/thin-content";
import { isIndexableMissionSlug, missionDepth } from "@/src/data/missions/depth";
import { longGuides } from "@/src/data/launch/long-guides";
import { findQuickGuide, missionGuides } from "@/src/data/launch/quick-guides";
import { fallbackPhoto } from "@/lib/images/siteFallbacks";
import { assignCards } from "@/lib/media/assignCards.mjs";
import { findMission, missions } from "@/src/data/missions";
import {
  chapterEyebrow,
  missionArea,
  missionLead,
  missionNeighbors,
  missionTip,
  missionUnlock,
  rewardText,
} from "@/src/data/missions/present";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return missions.map((mission) => ({ slug: mission.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mission = findMission(slug);
  if (!mission) return {};
  const shot = assignCards([{ id: mission.slug, title: mission.name, kind: "mission" }])[0] as { src?: string; alt?: string } | undefined;
  const photo = shot?.src ? { src: shot.src, alt: shot.alt || mission.name } : fallbackPhoto(mission.name, "mission");
  const kind = mission.type === "side" ? "side mission" : "story mission";
  const blurb = `${mission.name} is a GTA 6 ${kind}. ${missionLead(mission)} Chapter, giver, location, and rewards on this unofficial mission page.`;
  const meta = detailMetadata(`${mission.name} GTA 6`, blurb, photo.src, photo.alt);
  return isIndexableMissionSlug(mission.slug) ? meta : { ...meta, robots: THIN_ROBOTS };
}

export default async function MissionPage({ params }: Props) {
  const { slug } = await params;
  const mission = findMission(slug);
  if (!mission) notFound();

  const guideSlug = missionGuides[mission.slug];
  const quickGuide = guideSlug ? findQuickGuide(guideSlug) : undefined;
  // Folded quick guides now live inside a long guide.
  const longGuide = guideSlug && !quickGuide ? longGuides.find((item) => item.replaces.includes(guideSlug)) : undefined;
  const guide = quickGuide
    ? { href: `/guides/${quickGuide.slug}`, label: quickGuide.heading }
    : longGuide
      ? { href: longGuide.path, label: longGuide.heading }
      : undefined;
  const neighbors = missionNeighbors(mission);
  const shot = assignCards([{ id: mission.slug, title: mission.name, kind: "mission" }])[0] as { src?: string; alt?: string } | undefined;
  const photo = shot?.src ? { src: shot.src, alt: shot.alt || mission.name } : fallbackPhoto(mission.name, "mission");
  const reward = rewardText(mission.rewards);
  const moneyPill = reward && /\$/.test(reward) ? (reward.length <= 48 ? reward : reward.match(/\$[\d,]+/)?.[0]) : undefined;
  const rewardBadge = reward && !moneyPill && reward.length <= 48 ? reward : undefined;
  const link = (item: { slug: string; name: string } | undefined) =>
    item ? { href: `/missions/${item.slug}`, label: item.name } : undefined;

  return (
    <PageShell>
      {isIndexableMissionSlug(mission.slug) ? (
        <>
          <JsonLd
            data={missionJsonLd({
              name: mission.name,
              path: `/missions/${mission.slug}`,
              description: missionLead(mission),
              image: photo.src,
            })}
          />
          <JsonLd
            data={breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Missions", path: "/missions" },
              { name: mission.name, path: `/missions/${mission.slug}` },
            ])}
          />
        </>
      ) : null}
      <SimpleDetail
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Missions", href: "/missions" },
          { label: mission.name },
        ]}
        eyebrow={chapterEyebrow(mission)}
        title={mission.name}
        image={photo.src}
        imageAlt={photo.alt}
        visual={<MissionPlate mission={mission} />}
        compactVisual
        summary={missionLead(mission)}
        price={moneyPill}
        badge={rewardBadge}
        trackId={`mission:${mission.slug}`}
        tip={missionTip(mission)}
        facts={[
          { label: "Chapter", value: mission.chapter ? `${mission.chapter}${mission.chapterName ? ` · ${mission.chapterName}` : ""}` : "" },
          { label: "Given by", value: mission.giver ?? "" },
          { label: "Location", value: missionArea(mission) },
          { label: "Unlocks", value: missionUnlock(mission) },
          { label: "Reward", value: reward },
        ]}
        mapPin={mission.mapPinId}
        nav={{ prev: link(neighbors.prev), next: link(neighbors.next) }}
        links={[
          ...(guide ? [guide] : []),
          ...(mission.characterSlug ? [{ href: `/characters/${mission.characterSlug}`, label: mission.character ?? "Character" }] : []),
          ...(mission.regionSlug ? [{ href: `/locations/${mission.regionSlug}`, label: mission.region }] : []),
          ...(mission.edition ? [{ href: "/guides/editions-price-and-pc", label: "Editions" }] : []),
          ...(mission.type === "side" ? [{ href: "/trophies/strangers-freaks", label: "Strangers & Freaks" }, { href: "/missions#strangers", label: "All side missions" }] : []),
        ]}
      >
        {missionDepth[mission.slug] ? (
          <div className="mt-8 max-w-3xl">
            {missionDepth[mission.slug].paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-4 leading-8 text-zinc-200">{paragraph}</p>
            ))}
            <ol className="mt-6 grid gap-3">
              {missionDepth[mission.slug].steps.map((step, index) => (
                <li key={step} className="flex gap-4 rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
                  <span className="font-black text-pink-200">{index + 1}</span>
                  <span className="leading-7 text-zinc-100">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 grid gap-3">
              {missionDepth[mission.slug].faqs.map((item) => (
                <details key={item.question} className="rounded-[20px] border border-white/10 bg-white/[0.03] px-5 py-4">
                  <summary className="cursor-pointer font-black text-white">{item.question}</summary>
                  <p className="mt-3 leading-7 text-zinc-200">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        ) : null}
        {mission.spoiler ? (
          <div className="mt-10">
            <SpoilerReveal {...(mission.type === "side" ? { showLabel: "Show job names", hideLabel: "Hide job names" } : {})}>
              <p>{mission.spoiler}</p>
            </SpoilerReveal>
          </div>
        ) : null}
        <RelatedGuides links={relatedGuidesForMission(mission.type)} />
      </SimpleDetail>
    </PageShell>
  );
}
