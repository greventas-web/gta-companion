export type RelatedGuideLink = {
  href: string;
  label: string;
  line: string;
};

const VEHICLE_GUIDES: RelatedGuideLink[] = [
  { href: "/guides/hidden-cars", label: "Hidden and rare cars", line: "Garage codes, one-off spawns, and Randy's list" },
  { href: "/guides/best-cars-to-steal", label: "Best cars to steal", line: "Early rides worth keeping" },
  { href: "/guides/fastest-cars", label: "Fastest cars", line: "Speed ratings from cars we drove" },
  { href: "/guides/safe-codes", label: "Safe and garage codes", line: "Fixed codes that open locked cars" },
  { href: "/map", label: "Interactive map", line: "Pins for cars, garages, and pickups" },
];

const WEAPON_GUIDES: RelatedGuideLink[] = [
  { href: "/guides/unique-weapons", label: "Unique weapons", line: "Named guns, map pins, and how to get them" },
  { href: "/guides/combat-and-weapons", label: "Combat and weapons", line: "Focus, cover, and the guns you carry" },
  { href: "/guides/best-early-guns", label: "Best early guns", line: "Ammu-Nation buys with prices" },
  { href: "/shooting-ranges", label: "Shooting ranges", line: "Courses, golds, and medal notes" },
  { href: "/map", label: "Interactive map", line: "Weapon pickups and Ammu-Nation pins" },
];

const STORY_MISSION_GUIDES: RelatedGuideLink[] = [
  { href: "/guides/story-walkthrough", label: "Story walkthrough", line: "Chapters 1 to 3 in order, no late spoilers" },
  { href: "/guides/chapter-unlocks", label: "Chapter unlocks", line: "What opens in Chapters 1, 2, and 3" },
  { href: "/missions", label: "Missions list", line: "Story jobs and side strands" },
  { href: "/map", label: "Interactive map", line: "Mission starts and nearby pickups" },
];

const SIDE_MISSION_GUIDES: RelatedGuideLink[] = [
  { href: "/guides/strangers-and-freaks", label: "Strangers and Freaks", line: "Which side strands count" },
  { href: "/guides/story-walkthrough", label: "Story walkthrough", line: "How side jobs sit next to the story" },
  { href: "/collectibles", label: "Collectibles", line: "Cards, watches, and other lists" },
  { href: "/map", label: "Interactive map", line: "Side-mission starts and collectible pins" },
];

export function relatedGuidesForVehicle(): RelatedGuideLink[] {
  return VEHICLE_GUIDES;
}

export function relatedGuidesForWeapon(): RelatedGuideLink[] {
  return WEAPON_GUIDES;
}

export function relatedGuidesForMission(type: "story" | "side" | "edition"): RelatedGuideLink[] {
  return type === "side" ? SIDE_MISSION_GUIDES : STORY_MISSION_GUIDES;
}
