export type TimelineSource = {
  label: string;
  href: string;
};

export type TimelineEvent = {
  date: string;
  title: string;
  description: string;
  sourceLabel: string;
  sourceHref: string;
  /** On-site article for this event, when we have one. */
  href?: string;
  moreSources?: TimelineSource[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export const timeline: TimelineEvent[] = [
  {
    date: "December 4, 2023",
    title: "Trailer 1",
    description:
      "Rockstar publishes the first Grand Theft Auto VI trailer, showing Lucia, her partner (named as Jason Duval in May 2025), Vice City, and the state of Leonida, with a 2025 window that was later changed.",
    sourceLabel: "Launch trailer",
    sourceHref: "https://www.rockstargames.com/VI/launch-trailer",
    moreSources: [
      {
        label: "GamesRadar",
        href: "https://www.gamesradar.com/games/grand-theft-auto/gta-6s-lucia-and-jason-get-full-names-and-backstories-as-trailer-2-drops-and-rockstar-shares-loads-more-details-about-its-protagonists/",
      },
    ],
    image: {
      src: "/images/official/videos/QdBZY2fkU-0.webp",
      alt: "The official thumbnail of Grand Theft Auto VI Trailer 1.",
      width: 1280,
      height: 720,
    },
  },
  {
    date: "May 2, 2025",
    title: "Release moves to May 26, 2026",
    description:
      "Rockstar moves the release from 2025 to May 26, 2026.",
    sourceLabel: "Rockstar Games",
    sourceHref: "https://www.rockstargames.com/VI",
  },
  {
    date: "May 6, 2025",
    title: "Trailer 2 and the first screenshot drop",
    description:
      "Trailer 2 arrives with the official synopsis and a large set of screenshots and character profiles on the Grand Theft Auto VI site.",
    sourceLabel: "Rockstar Games",
    sourceHref: "https://www.rockstargames.com/VI",
    image: {
      src: "/images/official/videos/VQRLujxTm3c.webp",
      alt: "The official thumbnail of Grand Theft Auto VI Trailer 2.",
      width: 1280,
      height: 720,
    },
  },
  {
    date: "November 6, 2025",
    title: "Release moves to November 19, 2026",
    description:
      "Rockstar sets the PlayStation 5 and Xbox Series X|S release for November 19, 2026. A PC date is not part of that announcement.",
    sourceLabel: "Rockstar Newswire",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/ak3ak31a49a221/grand-theft-auto-vi-is-now-set-to-launch-november-19-2026",
    image: {
      src: "/images/official/news/launch-date-november-19.webp",
      alt: "The Grand Theft Auto VI logo from Rockstar's launch date announcement.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "June 24, 2026",
    title: "Pre-orders announced",
    description:
      "Rockstar and Take-Two announce Standard and Ultimate Edition pre-orders, the Vintage Vice City Pack, and a later pre-load window.",
    sourceLabel: "Rockstar Games",
    sourceHref: "https://www.rockstargames.com/VI",
    image: {
      src: "/images/official/news/announcement.webp",
      alt: "Official Grand Theft Auto VI key art.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "August 27, 2026",
    title: "An Extended Look",
    description:
      "Rockstar releases a long in-game look at Grand Theft Auto VI.",
    sourceLabel: "Rockstar Games",
    sourceHref: "https://www.rockstargames.com/VI",
    image: {
      src: "/images/official/videos/tJbzMqJGH4k.webp",
      alt: "The official thumbnail of Grand Theft Auto VI: An Extended Look.",
      width: 1280,
      height: 720,
    },
  },
  {
    date: "September 17, 2026",
    title: "The Album announced",
    description:
      "Rockstar announces Grand Theft Auto VI: The Album, the official soundtrack made with Atlantic Records, launching November 19 alongside the game. It has 34 original tracks, with vinyl and CD editions. The first six singles are Yung Lean, \"That's It\" (feat. Future & Metro Boomin); Travis Scott, \"RHYNO\" (prod. by Guy-Manuel de Homem-Christo); CA7RIEL & Paco Amoroso, PinkPantheress, Fred again.. & Etienne de Crécy, \"Sexy Magic\"; Morgan Wallen, \"Last Thing You Need\"; Rauw Alejandro, \"Macacoa 2000\"; and Keith Richards, \"Bright Lights, Big City\".",
    sourceLabel: "Rockstar Newswire",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/7599a881942544/announcing-grand-theft-auto-vi-the-album-coming-november-19",
    image: {
      src: "/images/official/news/the-album.webp",
      alt: "Official artwork for Grand Theft Auto VI: The Album.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "September 24, 2026",
    title: "The Goodtime State Collector's Box",
    description:
      "Rockstar opens pre-orders for The Goodtime State – Vice City Collection, a limited Collector's Box arriving November 19. The game is sold separately. The box includes a 6-inch Macca the Gator figure, GTAVI Oakley Frogskins, a New Era 9FORTY hat, a Chunkee the Manatee shot glass, and a Leonida poster, plus other Macca merchandise.",
    sourceLabel: "Rockstar Newswire",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/9k2a49ook82o57/pre-order-the-goodtime-state-vice-city-collection-now-while-supplies-l",
    image: {
      src: "/images/official/news/goodtime-state-box.webp",
      alt: "Official artwork for The Goodtime State – Vice City Collection.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "October 8, 2026",
    title: "Six radio stations",
    description:
      "Rockstar names Cocoteo FM, Back Country Radio, AfroBank FM, The Chamber 106.6, Flash FM, and Dirty South Classics, and says on-demand podcasts will play in vehicles and on foot.",
    sourceLabel: "Rockstar Newswire",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/o3982oa93a23k4/the-music-of-grand-theft-auto-vi-in-game-radio-stations",
    image: {
      src: "/images/official/news/radio-stations.webp",
      alt: "Official Rockstar image from the radio stations announcement.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "October 8, 2026",
    title: "Rockstar Store collection",
    description:
      "Rockstar opens the Grand Theft Auto VI Collection at the Rockstar Store: apparel and collectibles inspired by the game, including Goodtime State tees, caps, a keychain, a money clip, a Zippo lighter, totes, and stickers.",
    sourceLabel: "Rockstar Newswire",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/759875393o5253/grand-theft-auto-vi-collection-now-at-the-rockstar-store",
    image: {
      src: "/images/official/news/rockstar-store.webp",
      alt: "The Grand Theft Auto VI Collection at the Rockstar Store.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "October 15, 2026",
    title: "Launch trailer",
    description:
      "The launch trailer debuts 'Flower in a Hurricane' by Justice (composers of the original score) feat. Tame Impala, SZA, and King Gizzard & The Lizard Wizard.",
    sourceLabel: "Launch trailer",
    sourceHref: "https://www.rockstargames.com/VI/launch-trailer",
    image: {
      src: "/images/official/videos/rz1B4B2yBZY.webp",
      alt: "The official thumbnail of the Grand Theft Auto VI Launch Trailer.",
      width: 1280,
      height: 720,
    },
  },
  {
    date: "October 29, 2026",
    title: "Original score by Justice",
    description:
      "Rockstar says Justice (Gaspard Augé and Xavier de Rosnay) composed an adaptive original score. The score album has 30 tracks and comes out December 11 on streaming, CD, and vinyl. It includes \"Flower in a Hurricane\" and the single \"Pusher\" (feat. Gesaffelstein).",
    sourceLabel: "Rockstar Newswire",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/39ak8a12395591/grand-theft-auto-vi-original-score-by-justice",
    image: {
      src: "/images/official/news/original-score-justice.webp",
      alt: "Official artwork for the Grand Theft Auto VI original score by Justice.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "November 3, 2026",
    title: "Pre-load date and file size",
    description:
      "Rockstar says digital pre-load starts November 10 and that the file needs up to 212 GB, depending on the device. Code-in-box copies are expected at retailers from November 12.",
    sourceLabel: "Rockstar Newswire (Nov 3)",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/k4ak9okk485712/grand-theft-auto-vi-pre-load-begins-on-november-10",
    image: {
      src: "/images/official/news/preload-november-10.webp",
      alt: "Official Rockstar image from the pre-load announcement.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "November 3, 2026",
    title: "Release time confirmed",
    description:
      "Rockstar Support says Grand Theft Auto VI releases at midnight local time on November 19, 2026, in all regions, on both PlayStation 5 and Xbox Series X|S.",
    sourceLabel: "Rockstar Support",
    sourceHref:
      "https://support.rockstargames.com/articles/29jV3Cv2cCgvwM1XgtMO5o/grand-theft-auto-vi-regional-pre-load-and-release-times-on-playstation-5-and-xbox-series-x-or-s",
  },
  {
    date: "November 5, 2026",
    title: "Launch Gallery",
    description:
      "Rockstar publishes the Launch Gallery, a set of screenshots on the Grand Theft Auto VI site.",
    sourceLabel: "Rockstar Games",
    sourceHref: "https://www.rockstargames.com/VI",
    image: {
      src: "/images/official/news/launch-gallery.webp",
      alt: "Official Rockstar image from the Launch Gallery.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "November 9, 2026",
    title: "The Festival announced",
    description:
      "Rockstar Games announces Grand Theft Auto VI: The Festival, a special live event on November 21 at Mana Wynwood in Miami to celebrate the launch. It is presented in partnership with PlayStation and produced by the creators of III Points, with two stages of nonstop music and artists from the game and the official soundtrack: Cactus Jack presents Travis Scott, Don Toliver, Kodak Black, and Sofaygo; Cardi B; Ca7riel & Paco Amoroso; Justice (DJ set); Metro Boomin; Nick León B2B DJ Python; Prospa B2B Skream; Rauw & Friends; Suero; Tainy; and The Dare B2B Fcukers (DJ set). The pre-sale lottery closed at 4 p.m. ET on November 10. Tickets are limited to two per pre-sale code. They are non-transferable, and attendance is 17+.",
    sourceLabel: "Rockstar Newswire",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/o39o87a435a25a/grand-theft-auto-vi-the-festival",
    moreSources: [
      {
        label: "Rockstar Games",
        href: "https://www.rockstargames.com/VI/gtavi-thefestival",
      },
    ],
    image: {
      src: "/images/official/gta-vi-the-festival.webp",
      alt: "Official key art: Rockstar Games and PlayStation present Grand Theft Auto VI: The Festival on November 21, 2026 at Mana Wynwood, Miami.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "November 10, 2026",
    title: "Pre-load opens",
    description:
      "Rockstar says pre-loading is available for digital pre-orders. PlayStation describes a rolling midnight unlock by country on November 19.",
    sourceLabel: "Rockstar Newswire (Nov 10)",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/89834o94713o21/pre-load-grand-theft-auto-vi-now",
    image: {
      src: "/images/official/news/preload-now.webp",
      alt: "Official Grand Theft Auto VI pre-load artwork.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "November 10, 2026",
    title: "Pre-Load Now video",
    description:
      "Rockstar releases Grand Theft Auto VI: Pre-Load Now, a 0:30 video.",
    sourceLabel: "Rockstar Games",
    sourceHref: "https://www.rockstargames.com/VI/pre-load-now",
    moreSources: [
      {
        label: "YouTube",
        href: "https://www.youtube.com/watch?v=TIPlpDAsfWo",
      },
    ],
    image: {
      src: "/images/official/videos/TIPlpDAsfWo.webp",
      alt: "The official thumbnail of Grand Theft Auto VI: Pre-Load Now.",
      width: 1280,
      height: 720,
    },
  },
  {
    date: "November 13, 2026",
    title: "Macca & Friends teaser",
    description:
      "Rockstar Games released a teaser trailer for Macca & Friends, an animated series inside Grand Theft Auto VI. It follows the adventures of Macca the Gator and his wetland friends across the state of Leonida. The series is reported to air on the in-game Weazel network and is watchable from launch on November 19, 2026. The teaser was a Rockstar-provided exclusive via DiscussingFilm.",
    sourceLabel: "Gematsu",
    sourceHref:
      "https://www.gematsu.com/2026/11/grand-theft-auto-vi-in-game-animated-series-macca-friends-teaser-trailer",
    moreSources: [
      {
        label: "GamingBible",
        href: "https://www.gamingbible.com/news/gta-6-macca-and-friends-explained-rockstar-reveal-933637-20261113",
      },
    ],
  },
  {
    date: "November 18, 2026",
    title: "A Night in Vice City",
    description:
      "The Miami Heat host the Milwaukee Bucks at Kaseya Center in an official Rockstar Games collaboration, on ESPN at 7 PM ET / 6 PM CT / 4 PM PT. Confirmed details are a one-night Vice City court, a custom Vice City Cactus Jack Edition uniform in limited quantities at the arena, and special game-night programming.",
    sourceLabel: "ESPN Press Room (Nov 17)",
    sourceHref:
      "https://espnpressroom.com/press-release/espn-nba-full-court-press-celtics-and-jayson-tatum-visit-nuggets-and-nikola-jokic-wednesday/",
    moreSources: [
      {
        label: "Miami Heat",
        href: "https://www.nba.com/heat/game/0022600260-bucks-vs-heat-miami-fl-11-18-2026",
      },
      {
        label: "Rockstar Games on X",
        href: "https://x.com/RockstarGames/status/2122745929442759040",
      },
      {
        label: "Official video",
        href: "https://www.youtube.com/watch?v=Rj2Jnbt-5p4",
      },
      {
        label: "Rockstar Games on X (uniform)",
        href: "https://x.com/RockstarGames/status/2120881926957637954",
      },
    ],
  },
  {
    date: "November 18, 2026",
    title: "YouTube 24-hour launch livestream",
    description:
      "YouTube and Rockstar Games partner on a 24-hour Grand Theft Auto VI launch livestream. The pre-show, hosted by RDCWorld, starts at 11 PM ET / 10 PM CT / 8 PM PT on Wednesday, November 18. The 24-hour stream starts at 12 AM ET on Thursday, November 19 (11 PM CT / 9 PM PT on Wednesday, November 18), with live gameplay, creator podcasts, and on-the-ground coverage from Miami.",
    sourceLabel: "YouTube Blog (Nov 12)",
    sourceHref:
      "https://blog.youtube/news-and-events/youtube-rockstar-games-gta-vi-launch/",
    moreSources: [
      {
        label: "YouTube",
        href: "https://www.youtube.com/youtube",
      },
      {
        label: "Rockstar Games on X",
        href: "https://x.com/RockstarGames/status/2120907315352367600",
      },
    ],
  },
  {
    date: "November 19, 2026",
    title: "Launch day",
    description:
      "The published release date for PlayStation 5 and Xbox Series X|S. A PC date has not been announced.",
    sourceLabel: "Rockstar Newswire",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/ak3ak31a49a221/grand-theft-auto-vi-is-now-set-to-launch-november-19-2026",
    href: "/news/gta-vi-out-now",
    image: {
      src: "/images/official/media/artwork-official-cover-art-official-cover-art-landscape.webp",
      alt: "The official Grand Theft Auto VI cover art.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "November 20, 2026",
    title: "Day-one sales",
    description:
      "Take-Two says day-one retail sales reached $3.79 billion, from company estimates through the end of November 19, and that 32.5 million units sold before release. The release also cites a Metacritic score of 99.",
    sourceLabel: "Take-Two (Nov 20)",
    sourceHref:
      "https://taketwointeractivesoftwareinc.gcs-web.com/news-releases/news-release-details/grand-theft-auto-vi-shatters-entertainment-box-office-records/",
    href: "/news/gta-vi-day-one-sales",
    moreSources: [
      {
        label: "Metacritic",
        href: "https://www.metacritic.com/game/grand-theft-auto-vi/",
      },
    ],
  },
  {
    date: "November 21, 2026",
    title: "The Festival",
    description:
      "Grand Theft Auto VI: The Festival at Mana Wynwood in Miami, the live event Rockstar Games announced on November 9. The pre-sale lottery has closed.",
    sourceLabel: "Rockstar Newswire",
    sourceHref:
      "https://www.rockstargames.com/newswire/article/o39o87a435a25a/grand-theft-auto-vi-the-festival",
    moreSources: [
      {
        label: "Rockstar Games",
        href: "https://www.rockstargames.com/VI/gtavi-thefestival",
      },
    ],
    image: {
      src: "/images/official/gta-vi-the-festival.webp",
      alt: "Official poster for Grand Theft Auto VI: The Festival.",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "November 23, 2026",
    title: "PlayStation opening-weekend figures",
    description:
      "PlayStation Blog says more than 39 million unique PS5 players started the game from November 19 through November 22, logging 683 million hours (17.4 hours on average). Sony says it set a PlayStation concurrent-player record and does not publish the peak. The same post says the game was the first played on 70 percent of new PS5 consoles.",
    sourceLabel: "PlayStation Blog (Nov 23)",
    sourceHref:
      "https://blog.playstation.com/2026/11/23/thank-you-for-making-grand-theft-auto-vi-the-biggest-launch-in-playstation-history/",
    href: "/news/gta-vi-playstation-launch-figures",
  },
  {
    date: "November 23, 2026",
    title: "Update 01.002.002",
    description:
      "Version 01.002.002 on PS5 fixes crashes, stuck weather, autosave, story phone calls, a wanted level that would not clear, the gym deadlift, and fence bags a partner would not hand over. The download is reported at 603.8 MB on PS5 and 1.6 GB on Xbox. The Xbox version is reported as 1.0.2.2.",
    sourceLabel: "Polygon (Nov 23)",
    sourceHref:
      "https://www.polygon.com/gta-6-update-today-ver-01002002-where-is-ps5-xbox-download-size-patch-notes/",
    href: "/news/gta-vi-update-01-002-002",
    moreSources: [
      {
        label: "VICE",
        href: "https://www.vice.com/en/article/gta-6-patch-notes-update-phone-call-fix/",
      },
    ],
  },
  {
    date: "November 30, 2026",
    title: "Title Update 930.087.001",
    description:
      "Bug-fix notes for PS5 and Xbox Series X|S: progress blockers, Fully Catered if it appears twice, stuck weather, crashes, and impound alarms that were silent. PS5 is reported to show version 1.003.000. No new missions or online mode are in the notes. The December 8 update is a separate card.",
    sourceLabel: "Rockstar Support",
    sourceHref:
      "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s",
    href: "/news/gta-vi-title-update-930",
    moreSources: [
      {
        label: "VICE",
        href: "https://www.vice.com/en/article/gta-6-update-1-003-000-patch-notes/",
      },
    ],
  },
  {
    date: "December 3, 2026",
    title: "A GTA VI archive for France's library",
    description:
      "Rockstar gives the Bibliothèque nationale de France a copy of the game plus sketches and working versions that had not been shown in public. Researchers can use the digital archive from early 2027.",
    sourceLabel: "GamesRadar+ (Dec 4)",
    sourceHref:
      "https://www.gamesradar.com/games/grand-theft-auto/gta-6-development-archives-will-be-preserved-at-the-national-library-of-france-alongside-historic-artifacts-from-the-most-famous-artists-of-all-time/",
    href: "/news/gta-vi-national-library-of-france-archive",
    image: {
      src: "/images/house/news-festival.webp",
      alt: "A waterfront night scene in the site's house art",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "December 4, 2026",
    title: "Game Awards music and a radio album",
    description:
      "The Game Awards will stage a one-night live performance of the music of Grand Theft Auto VI on December 10, and Rockstar reposted the announcement. CircoLoco Records will release Vice City Dreamin', from its in-game station, in March 2027.",
    sourceLabel: "Rockstar Games on X (Dec 4)",
    sourceHref: "https://x.com/RockstarGames/status/2128900008770511026",
    href: "/news/gta-vi-game-awards-music-and-new-album",
    image: {
      src: "/images/house/news-radio.webp",
      alt: "A radio and headphones above a neon bay, in the site's house art",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "December 7, 2026",
    title: "Players' Voice final round",
    description:
      "Rockstar says Grand Theft Auto VI reached the final round of The Game Awards' Players' Voice award. Voting closed on December 9 at 9 p.m. ET. The show is December 10 at 7:30 p.m. ET.",
    sourceLabel: "Rockstar Games on X (Dec 7)",
    sourceHref: "https://x.com/RockstarGames/status/2130034971037364673",
    href: "/news/gta-vi-players-voice-final-round-and-blimp",
    image: {
      src: "/images/house/news-drive.webp",
      alt: "A palm-lined ocean drive at sunset, in the site's house art",
      width: 1600,
      height: 900,
    },
  },
  {
    date: "December 8, 2026",
    title: "Update 1.003.001",
    description:
      "A third update for PS5 and Xbox Series X|S. PS5 shows 1.003.001 and Xbox shows 1.0.3.1. It fixes story blockers, including Fully Catered appearing twice, plus autosaves and getting stuck in Joey's Mod Shop. It adds no new content.",
    sourceLabel: "Rockstar Support on X (Dec 8)",
    sourceHref: "https://x.com/RockstarSupport/status/2130346176981402105",
    href: "/news/gta-vi-update-1-003-001",
    moreSources: [
      {
        label: "VICE, update 1.003.001",
        href: "https://www.vice.com/en/article/gta-6-update-1-003-001-patch-notes/",
      },
    ],
    image: {
      src: "/images/house/news-car.webp",
      alt: "A sports car on a wet ocean drive at sunset, in the site's house art",
      width: 1600,
      height: 900,
    },
  },
];
