/**
 * Copy for /updates.
 *
 * Changelog rows are the bigger things that actually shipped, taken from git.
 * One short title, one date, one or two sentences. Group them. Do not log
 * single-page fixes or daily batches.
 *
 * Do not use the word "free". Do not spoil anything past Chapter 3.
 * Do not change the platform facts or the Pro price.
 */

export type SiteUpdate = {
  /** YYYY-MM-DD */
  date: string;
  title: string;
  /** One or two sentences. */
  body: string;
  /** Set when the card should open a page. */
  href?: string;
};

export type UpdateGroup = {
  id: string;
  title: string;
  entries: readonly SiteUpdate[];
};

/**
 * Newest group first. Within a day, the order is the order the work landed.
 */
export const updateGroups: readonly UpdateGroup[] = [
  {
    id: "december-31-unique-weapons-map",
    title: "December 31",
    entries: [
      {
        date: "2026-12-31",
        title: "Safe codes, best cars, and money routes",
        href: "/guides/safe-codes",
        body: "Safe codes now has one-click Copy buttons and map pins, a best-cars hub ranks Super, Sports, Muscle, Off-Road and rare cars with catalog photos and stat bars, and the money guide links bank jobs, treasures, dives and collectibles.",
      },
      {
        date: "2026-12-31",
        title: "Dive sites, hoops, bank jobs, and progress backup",
        href: "/collectibles/underwater-discoveries",
        body: "New collectible lists cover all 33 underwater discoveries, Kenton's 7 treasure sets, 100 basketball hoops, Wyman's 15 classic-car wrecks, the 14 small bank jobs, and meteorite fragments, each tied to the Leonida map. The map and the 100% checklist can now export and import progress on this device.",
      },
      {
        date: "2026-12-31",
        title: "Unique weapons guide and map pins",
        href: "/guides/unique-weapons",
        body: "A dedicated unique-weapons guide now lists the named guns through Chapter 3, with catalog photos and exact map pins. The Key Lento SM-69 has its own pin, named weapon and standout pins show the catalog still, and map search ranks exact names first.",
      },
      {
        date: "2026-12-31",
        title: "Hidden cars, safe codes, secrets, and checklist links",
        href: "/guides/hidden-cars",
        body: "Hidden-car, safe-code, and easter-egg pages now open the matching map pins. Guide tables turn those links into real map jumps, Cocaine Flamingos is a full collectible page, and each 100% checklist row opens the guide or map layer for that task.",
      },
    ],
  },
  {
    id: "december-29-scoop-watches-cards",
    title: "December 29",
    entries: [
      {
        date: "2026-12-29",
        title: "Pickup weapons, scoop pins, and watch counts",
        href: "/weapons",
        body: "Melee tools, throwables, the flare gun, stun gun, and speargun now list where to pick them up. Cuban Hermes, Obsidian Sovereign, and Chrome Street Blazer pages open the exact SCOOP pin, leftover register-cost Unknown labels are gone, luxury-watch copy now says all 34, and related guide cards use the catalog photo.",
      },
      {
        date: "2026-12-29",
        title: "SCOOP containers, watches, and cards",
        href: "/guides/scoop-containers",
        body: "A SCOOP containers guide now covers the Cut-Off Tool, the vehicle boxes, and named loot. Six missing container vehicles have pages, luxury watches list all 34 confirmed finds, the Belpoint yacht code is on the safe-codes page, and notable cards include gold cards and cards in safes, with exact map pins.",
      },
    ],
  },
  {
    id: "december-28-weekly",
    title: "December 28",
    entries: [
      {
        date: "2026-12-28",
        title: "Catalog pages, tiers, and compare",
        href: "/compare",
        body: "Fifty-four weapon and vehicle pages now clear the index bar, leftover TBA and Unknown labels are cleaned up, and the site adds a Weapon Tier List plus a side-by-side Compare tool. Map links now open the exact pin, with a copy-link action on each popup.",
      },
      {
        date: "2026-12-28",
        title: "This week in GTA 6",
        href: "/news/gta-vi-this-week-december-28",
        body: "The weekly roundup covers the hidden vignette setting, Nexus Mods' PC Modathon teaser, Take-Two's SixM filings, and the fact that the December 8 patch is still the latest.",
      },
      {
        date: "2026-12-28",
        title: "Patch notes tracker page",
        href: "/patch-notes",
        body: "A dedicated tracker now lists every GTA 6 title update since launch, newest first, with PS5 and Xbox versions, download sizes, and the key fixes.",
      },
    ],
  },
  {
    id: "december-24-catalog-expansion",
    title: "December 24",
    entries: [
      {
        date: "2026-12-24",
        title: "Catalog, stats, map, and photos",
        href: "/vehicles",
        body: "December 24 shipped modern stat bars, verified stat backfill, about 146 new vehicles and 33 weapons, a full-screen Leonida map with larger category icons, a brighter weapons cover, and catalog photos kept fully in frame.",
      },
      {
        date: "2026-12-24",
        title: "96 more confirmed vehicles",
        href: "/vehicles",
        body: "The vehicle list now includes 96 more confirmed GTA 6 vehicles, including 68 rare, hidden, and Standout cars, bringing the database to 231 vehicles.",
      },
      {
        date: "2026-12-24",
        title: "50 new vehicles and 33 new weapons",
        href: "/vehicles",
        body: "The catalog now includes 50 more GTA 6 vehicles and 33 more weapons, each with a custom showroom or armory still and the modern stat bars on the detail page.",
      },
    ],
  },
  {
    id: "december-23-christmas",
    title: "December 23",
    entries: [
      {
        date: "2026-12-23",
        title: "Full-viewport Leonida atlas",
        href: "/map",
        body: "The interactive map is now a full-viewport Leonida atlas, with category filters and key points.",
      },
      {
        date: "2026-12-23",
        title: "Showroom cars and armory guns",
        href: "/vehicles",
        body: "All 85 confirmed vehicles now use coastal showroom renders. All 65 weapons use cohesive armory photos on a card catalog, with full stats on each detail page.",
      },
      {
        date: "2026-12-23",
        title: "Photos on every catalog card",
        href: "/locations",
        body: "Locations, challenges, properties, and the other catalog hubs now show a photo on every card, including upgraded garage and interior shots. Blank cards are gone site-wide.",
      },
      {
        date: "2026-12-23",
        title: "Banners, homepage, and search data",
        href: "/",
        body: "Index pages now use scenic hero banners, homepage badges were cleaned up, and the old trailer strips are gone. Structured data for search was fixed as well.",
      },
      {
        date: "2026-12-23",
        title: "Christmas House and snow status",
        href: "/news/gta-vi-christmas-update-snow-key-lento-house",
        body: "No official snow patch is live in Leonida. Unused snow weather is already in the files, and the year-round Christmas House on Sunset Drive in Key Lento is open now.",
      },
    ],
  },
  {
    id: "december-22-score-and-xbox",
    title: "December 22",
    entries: [
      {
        date: "2026-12-22",
        title: "Justice score hits Billboard",
        href: "/news/justice-gta-vi-score-billboard-no-1",
        body: "The 51-track Original Score by Justice debuted at No. 1 on Billboard Top Dance Albums with 41,000 US equivalent album units.",
      },
      {
        date: "2026-12-22",
        title: "Xbox outage and offline play",
        href: "/news/xbox-network-outage-gta-vi-offline-play",
        body: "A December 22 Xbox Network outage blocked digital GTA VI copies. Disc owners and PS5 players were unaffected, and Home Xbox plus Go offline keep Story Mode playable.",
      },
    ],
  },
  {
    id: "december-20-patch-notes",
    title: "December 20",
    entries: [
      {
        date: "2026-12-20",
        title: "Patch notes tracker",
        href: "/patch-notes",
        body: "A patch notes and known-bugs page now lists the 8 December update, the 30 November fix patch, and the mission checks to run if a job will not finish.",
      },
    ],
  },
  {
    id: "december-17-sideshow",
    title: "December 17",
    entries: [
      {
        date: "2026-12-17",
        title: "Sideshow sixth-scale figures",
        href: "/news/rockstar-sideshow-gta-vi-sixth-scale-figures",
        body: "Rockstar partnered with Sideshow for official GTA VI sixth-scale figures. The RSVP list is live, and roster, pricing, and shipping dates are not published yet.",
      },
    ],
  },
  {
    id: "december-17-more-guides",
    title: "December 17",
    entries: [
      {
        date: "2026-12-17",
        title: "Ten more long guides",
        href: "/guides",
        body: "The guide index now sorts every long guide by category and has a search box. New pages cover ranges, stunts, WAiNK, hideouts, chapter unlocks, drones, stick-ups, fences, strangers, and trophies.",
      },
    ],
  },
  {
    id: "december-17",
    title: "December 17",
    entries: [
      {
        date: "2026-12-17",
        title: "Nine new activity guides",
        href: "/guides",
        body: "New guides cover fishing, hunting, races, skills, diving, animals, sports, health, and collectible cards. Each one links to the map, the checklist, and the older pages it builds on.",
      },
    ],
  },
  {
    id: "december-16",
    title: "December 16",
    entries: [
      {
        date: "2026-12-16",
        title: "Full-screen Leonida map",
        href: "/map",
        body: "The Leonida map fills the screen, with a layer list you can hide, search, and a found count saved on this device. A pin opens a card with its name, a photo, and a link to its guide.",
      },
      {
        date: "2026-12-16",
        title: "Real photos on the cards",
        href: "/",
        body: "Homepage, hub and guide cards use real in-game photos instead of the painted sunset set. Official stills are credited to Rockstar Games.",
      },
      {
        date: "2026-12-16",
        title: "100% completion checklist",
        href: "/checklist",
        body: "A checklist of the 100% tasks saves what you have finished on this device, separate from the marks on the map.",
      },
    ],
  },
  {
    id: "december-15",
    title: "December 15",
    entries: [
      {
        date: "2026-12-15",
        title: "Ocean-drive homepage hero",
        href: "/",
        body: "On December 15 the homepage hero went back to the ocean-drive picture, and Start here and Browse picked up gameplay stills where we had a clean photo.",
      },
    ],
  },
  {
    id: "december-11-game-awards",
    title: "December 11",
    entries: [
      {
        date: "2026-12-11",
        title: "Game Awards eight-win sweep",
        href: "/news/gta-vi-game-awards-2026-eight-wins",
        body: "GTA VI won Game of the Year, Player's Voice, Best Performance for Manni L. Perez, and five more categories, reaching 10 lifetime Game Awards trophies.",
      },
    ],
  },
  {
    id: "december-9",
    title: "December 9",
    entries: [
      {
        date: "2026-12-09",
        title: "Online Summer 2027 report",
        href: "/news/gta-6-online-summer-2027-report",
        body: "Sources cited by Kotaku, Eurogamer, and GameSpot say GTA 6 Online will not arrive before Summer 2027. Rockstar has not announced an official online date.",
      },
      {
        date: "2026-12-09",
        title: "Collectible and activity pins",
        href: "/map",
        body: "The Leonida map now has the collectible and activity pins it was missing. New layers cover SCOOP containers, hidden packages, yellow lockboxes, messages in a bottle, weapon finds, classic car parts, Kitty Litter labs, banks, payday loans, book swaps, playlist posters, towable ATMs and easter eggs.",
      },
    ],
  },
  {
    id: "december-8",
    title: "December 8",
    entries: [
      {
        date: "2026-12-08",
        title: "Five new collectible guides",
        href: "/collectibles",
        body: "All 40 knife flights, the 25 base jumps, the 202 under-the-bridge stunts, the 40 gang operations and the nine Snapmatic animals.",
      },
      {
        date: "2026-12-08",
        title: "Two vehicle finds from our own gameplay",
        href: "/vehicles/canis-gunrunner-kamacho",
        body: "The Canis Gunrunner Kamacho at the Leonida Carrier warehouse in Balsero and the Nagasaki Hung Carbon RS hanging in a tree east of Ambrosia, each with our Short and footage stills.",
      },
      {
        date: "2026-12-08",
        title: "Update 1.003.001 and Players' Voice",
        href: "/news",
        body: "News on Rockstar's December 8 update and the final Players' Voice round, plus a December 8 section in the Since launch guide.",
      },
    ],
  },
  {
    id: "december-6",
    title: "December 6",
    entries: [
      {
        date: "2026-12-06",
        title: "1010 Murals, Peewees billboards and Kitty Litter labs",
        href: "/collectibles",
        body: "Three new collectible guides: the five 1010 Murals and the Cheetah garage, the four Peewees billboards with the puzzle answer, and Tyrone's Kitty Litter labs.",
      },
      {
        date: "2026-12-06",
        title: "Early-December news",
        href: "/news",
        body: "The GTA VI archive at France's national library, the Game Awards music slot, and an early-December section in the Since launch guide.",
      },
    ],
  },
  {
    id: "december-3",
    title: "December 3",
    entries: [
      {
        date: "2026-12-03",
        title: "Post-launch news",
        href: "/news",
        body: "Day-one sales, PlayStation 5 player figures, and both patches, plus the Since launch guide.",
      },
      {
        date: "2026-12-03",
        title: "One design for the site",
        href: "/",
        body: "Hubs, news, and start here share the ocean-drive cards. Intros are a short lead, with the rest of the facts lower on the page.",
      },
      {
        date: "2026-12-03",
        title: "Standout cars and weapon notes",
        href: "/vehicles",
        body: "43 car pages, and guides for Key Lento, north Vice City, and Port Gellhorn. Weapon pages say how the early guns unlock.",
      },
      {
        date: "2026-12-03",
        title: "Detail pages, menus, and mobile",
        href: "/guides",
        body: "Detail pages use the same heroes, short leads, and fact chips as the hubs. The menus and the mobile layout match.",
      },
    ],
  },
  {
    id: "earlier",
    title: "Earlier",
    entries: [
      {
        date: "2026-12-01",
        title: "Map pins and checklists",
        href: "/map",
        body: "Pins got types and icons, a checklist, and a photo when the place has a still. Missing markers were put back on Leonida.",
      },
      {
        date: "2026-11-28",
        title: "Long guides",
        href: "/guides",
        body: "Four batches of full guides. The short guide pages were folded into them.",
      },
      {
        date: "2026-11-17",
        title: "Leonida map",
        href: "/map",
        body: "The interactive Leonida map went live.",
      },
    ],
  },
];

export type ComingSoonItem = {
  id: string;
  title: string;
  /** Short status, such as Live or Planned. */
  status: string;
  body: string;
  /** Optional price line, already formatted. */
  price?: string;
  /** Set when the card should open a page. */
  href?: string;
};

/**
 * Platform features. Community is live for signed-in members.
 * Pro and the star seal are still planned.
 * Price is the announced one-time amount in the site's euro pricing.
 */
export const comingSoon: readonly ComingSoonItem[] = [
  {
    id: "community",
    title: "Community",
    status: "Live",
    href: "/community",
    body: "Signed-in members only. Post tips, screenshots, and updates. Posts go through moderation.",
  },
  {
    id: "pro",
    title: "GTA Companion Pro",
    status: "Planned",
    price: "€4.99, one time",
    body: "No ads, cloud sync, and progress tracking.",
  },
  {
    id: "badge",
    title: "Pro star seal",
    status: "Planned",
    body: "Pro members get a star seal beside their name.",
  },
];

const updateCopy = JSON.stringify({ updateGroups, comingSoon });

if (/\bfree\b/i.test(updateCopy)) {
  throw new Error("Updates copy must not use the word free.");
}

const entries = updateGroups.flatMap((group) => group.entries);

for (const entry of entries) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) {
    throw new Error(`Bad update date: ${entry.date}`);
  }
  if (entry.href && !entry.href.startsWith("/")) {
    throw new Error(`Update link must stay on the site: ${entry.href}`);
  }
  const words = entry.title.trim().split(/\s+/).length;
  if (words < 2 || words > 8) {
    throw new Error(`Update title should be one short line: ${entry.title}`);
  }
  const sentences = entry.body.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`Update body should be one or two sentences: ${entry.title}`);
  }
}

const dates = entries.map((entry) => entry.date);
if (dates.some((date, index) => index > 0 && date > dates[index - 1])) {
  throw new Error("Updates must be newest first.");
}

export function formatUpdateDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
