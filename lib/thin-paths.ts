/**
 * Single pages with under 100 words of their own text, from a crawl of the
 * live site on Nov 28, 2026 (sitemap plus every internal link, 1,839 URLs).
 * They stay online and linked, but are noindex and out of the sitemap until
 * they get real text. Re-run `node scripts/thin-audit.mjs` after expanding a
 * page and remove it from this list.
 *
 * Detail sections that are thin as a whole (missions, weapons, vehicles, ...)
 * are handled by THIN_SECTIONS in lib/thin-content.ts instead.
 */
export const THIN_PATH_LIST: readonly string[] = [
  // Batch 5 (Nov 28 2026): account pages, the member feed and the gallery of
  // official Rockstar images are not editorial pages.
  "/login",
  "/register",
  "/community",
  "/media",
  // Batch 5: utility pages, database hubs whose detail pages are
  // all noindex, and news recaps that only restate a Rockstar post.
  // /contact and /terms stay indexable so reviewers can find them.
  // Dec 3, 2026: /news and the posts that now render a full article
  // (launch day, the map, launch eve, the festival, the extended look)
  // are no longer listed here.
  "/partners",
  "/app",
  // Dec 3, 2026: /updates is a short changelog of shipped work, not a status stub.
  "/launch",
  "/characters",
  "/businesses",
  "/clothing",
  "/animals",
  "/activities",
  "/news/gta-vi-the-album",
  "/news/gta-vi-original-score-justice",
  "/news/gta-vi-pre-orders",
  "/brands",
  "/collectibles/cocaine-flamingos",
  "/collectibles/race-challenges",
  "/girlypop",
  "/gta-6-apps",
  "/how-long-is-gta-6",
  "/manufacturers",
  "/map-locations",
  "/news/goodtime-state-vice-city-collection",
  "/news/gta-vi-edition-vehicles",
  "/news/gta-vi-launch-date",
  "/news/gta-vi-launch-gallery",
  "/news/gta-vi-launch-trailer",
  "/news/gta-vi-preload-begins-november-10",
  "/news/gta-vi-preload-now",
  "/news/gta-vi-radio-stations",
  "/news/gta-vi-rockstar-store-collection",
  "/news/official-screenshots",
  "/news/rockstar-releases-trailer-2",
  "/news/rockstar-website-update",
  "/phone",
  "/where-to-find/car-washes",
  "/where-to-find/clubs",
  "/where-to-find/electronics-stores",
  "/where-to-find/gun-stores",
  "/where-to-find/gyms",
  "/where-to-find/liquor-stores",
  "/where-to-find/melee-and-explosives",
  "/where-to-find/mod-shops",
  "/where-to-find/pay-n-spray",
  "/where-to-find/payday-loans",
  // Dec 16, 2026: indexed pages under about 400 words. News recaps and list
  // hubs stay online. They are noindex until each one is a full guide.
  "/news/gta-vi-the-festival",
  "/news/key-lento-and-port-gellhorn-standout-cars",
  "/news/gta-vi-out-now",
  "/news/gta-vi-launch-eve-events",
  "/news/north-vice-city-standout-cars",
  "/news/gta-vi-players-voice-final-round-and-blimp",
  "/news/gta-companion-interactive-map-live",
  "/news/gta-vi-extended-look",
  "/news/gta-vi-national-library-of-france-archive",
  "/where-to-find/footwear-stores",
  "/where-to-find/hair-salons",
  "/where-to-find/fast-food",
  "/collectibles/video-games",
  "/collectibles/pool-opponents",
  "/collectibles/book-swaps",
  "/collectibles/golf-courses",
  "/collectibles/unique-playlists",
  "/collectibles/stunt-jumps",
];
