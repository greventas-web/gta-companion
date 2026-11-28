import type { Mission } from "@/types/mission";

import { missions } from "./index";

/**
 * Our own gameplay stills of mission givers. No official Rockstar art:
 * givers without a still of ours get a designed monogram instead.
 */
const PORTRAITS: { test: RegExp; src: string; alt: string; position: string }[] = [
  { test: /^moses\b/i, src: "/images/footage/characters/moses-watkins.webp", alt: "Moses Watkins", position: "object-[41%_30%]" },
  { test: /^kenton\b/i, src: "/images/footage/characters/kenton-rees.webp", alt: "Kenton Rees", position: "object-[50%_30%]" },
];

/**
 * Unlocks already stated on the site's own guides. Nothing new.
 * buck-me → bank account (guides/bank-account-atm)
 * down-to-earth → Focus (guides/focus)
 * dealers-choice → street races (guides/street-races)
 * credit-check → bank jobs (guides/bank-jobs)
 * just-a-scratch → Coastal Auto Care stays on the map (guides/just-a-scratch)
 */
const UNLOCKS: Record<string, string> = {
  "buck-me": "Bank account",
  "down-to-earth": "Focus",
  "dealers-choice": "Street races",
  "credit-check": "Bank jobs",
  "just-a-scratch": "Coastal Auto Care",
};

/** Timing notes already in the public mission summary. */
const TIPS: Record<string, string> = {
  "strangers-shirley": "These jobs are gone after Chapter 1.",
  "strangers-yago": "One race is time-limited and can be missed.",
  "strangers-kirk": "Some parts only start at night.",
  "strangers-bret": "The first job is for Jason only.",
  "strangers-andy": "This strand is for Lucia only.",
};

const MISSABLE = new Set(["strangers-shirley", "strangers-yago"]);

export function giverPortrait(giver?: string) {
  if (!giver) return undefined;
  return PORTRAITS.find((portrait) => portrait.test.test(giver));
}

/** Initials for the designed giver badge, e.g. "Dre'Quan" -> "D", "Boobie Ike" -> "BI". */
export function giverInitials(giver?: string) {
  if (!giver) return "";
  const name = giver.split(/[,(]/)[0].trim();
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.replace(/[^A-Za-z]/g, "").charAt(0).toUpperCase())
    .join("");
}

export function missionUnlock(mission: Mission) {
  return UNLOCKS[mission.slug] ?? "";
}

export function missionTip(mission: Mission) {
  return TIPS[mission.slug] ?? "";
}

export function missionTags(mission: Mission) {
  const tags: string[] = [];
  if (MISSABLE.has(mission.slug)) tags.push("Missable");
  const unlock = UNLOCKS[mission.slug];
  if (unlock) tags.push(`Unlocks ${unlock}`);
  if (mission.edition) tags.push(mission.edition);
  return tags;
}

export function missionArea(mission: Mission) {
  const parts = [mission.place, mission.startArea].filter((part): part is string => Boolean(part));
  if (mission.region && mission.region !== "Leonida" && !parts.includes(mission.region)) parts.push(mission.region);
  return parts.join(", ");
}

/**
 * What you do, from lines already published on the site.
 * Chapter, giver and place stay in the fact table.
 */
const ACTIONS: Record<string, string> = {
  "gone-fishing": "You pick up binoculars and a flashlight.",
  "gear-up": "Jason picks his first long gun at Chuck's Tackle & Shot in Key Lento.",
  "just-a-scratch": "Drive Jason's Vapid Ganado to Coastal Auto Care in Key Lento and get the truck repaired.",
  "unwanted-attention": "The red Phoenix is often on a tow truck at the Hamlet impound. Repair and respray it, then take it to Brian.",
  pipework: "Fix the sink at Mandy's house, a short drive from Jason's place.",
  "lab-fees": "The gift-shop lab door is 0420, and Brian's lockup is 7700. The pay lands in the mailbox at Jason's house.",
};

/** 1–2 spoiler-safe sentences. Facts that the table already lists stay out. */
export function missionLead(mission: Mission) {
  if (ACTIONS[mission.slug]) return ACTIONS[mission.slug];
  const generic = /^Chapter \d+/i.test(mission.summary) && /mission \d+/i.test(mission.summary);
  if (!generic) return mission.summary;
  return "You can play some missions a little out of order.";
}

export function rewardText(rewards?: string) {
  return (rewards ?? "").replace(/\.\s*$/, "").trim();
}

export function missionNeighbors(mission: Mission) {
  const pool =
    mission.type === "story"
      ? missions
          .filter((item) => item.type === "story")
          .sort((a, b) => (a.chapter ?? 0) - (b.chapter ?? 0) || (a.order ?? 0) - (b.order ?? 0))
      : mission.type === "side"
        ? missions.filter((item) => item.type === "side")
        : [];
  const index = pool.findIndex((item) => item.slug === mission.slug);
  if (index < 0) return {};
  return {
    prev: index > 0 ? pool[index - 1] : undefined,
    next: index < pool.length - 1 ? pool[index + 1] : undefined,
  };
}

export function chapterEyebrow(mission: Mission) {
  if (mission.type === "edition") return mission.edition ? `Edition · ${mission.edition}` : "Edition";
  if (mission.type === "side") return mission.chapter ? `Side · Chapter ${mission.chapter}` : "Side mission";
  if (mission.chapter && mission.chapterName) return `Chapter ${mission.chapter} · ${mission.chapterName}`;
  if (mission.chapter) return `Chapter ${mission.chapter}`;
  return "Story";
}
