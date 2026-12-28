import { NewsArticle } from "@/types/news";
import { albumSingles, albumSource, albumSummary, radioNewswire, scoreSource, scoreSummary } from "@/data/music";
import {
  goodtimeLine,
  goodtimeSource,
  launchGallerySource,
  preloadNowSource,
  preloadWindowSource,
  storeSource,
} from "@/data/merch";
import {
  characterSwitching,
  edgeViaVice,
  gameplaySystems,
  ignBigInterview,
  ignStepForward,
  relationshipSystem,
  switchingSources,
} from "@/src/data/gameplay/confirmed";

const keyArtAlt =
  "Official Grand Theft Auto VI key art: a collage around the VI logo, with Lucia, Jason, a flamingo, an alligator, and Vice City scenes.";

export const news: NewsArticle[] = [
  {
    id: 40,
    slug: "gta-vi-this-week-december-28",
    title: "This week in GTA 6: hidden vignette setting, Nexus Modathon, no new patch",
    image: "/images/official/media/screenshots-places-leonida-keys-leonida-keys-02.webp",
    imageAlt: "A sunny Leonida Keys street with a scooter, a bus, and an iguana. Image: Rockstar Games",
    summary:
      "Week of December 21–28, 2026: still no fourth GTA 6 patch, a hidden Reduce Vignetting setting in the files, Nexus Mods teasing a Modathon for an official PC version Rockstar has not announced, Take-Two's SixM trademark filings, and the VODKA fan port coming down.",
    date: "2026-12-28",
    category: "News",
    paragraphs: [
      "No new GTA 6 title update landed this week. As of December 28, 2026, Rockstar Support still ends with the December 8 notes. Consoles show that build as 1.003.001 on PS5 and 1.0.3.1 on Xbox Series X|S. Open Patch notes from this article for every title update since launch.",
      "On December 26, dataminer Tex2 posted that a recent patch added a Reduce Vignetting option. The in-file description says it softens camera vignetting. The setting is hidden from the menu. Tex2 said Rockstar can switch it on from its servers. VICE and Dexerto both reported the find. Rockstar has not announced the option, and it does not turn the dark edges off today.",
      "Nexus Mods posted on December 27 that a GTA 6 Modathon is coming for the official PC release. The platform already opened a GTA 6 hub on December 16 and said Vortex support is planned once that PC version exists. Nexus itself says there is no PC date. Rockstar has not announced a PC version, a window, or system requirements.",
      "Take-Two filed to trademark SixM in the UK on December 21 and in the US on December 23. Inven Global and Notebookcheck read the applications as covering multiplayer mod software, dedicated servers, and user-created content. Neither filing names Grand Theft Auto VI, FiveM, or Rockstar. Treat any FiveM-successor reading as speculation.",
      "On December 22, GitHub processed a Take-Two DMCA notice against VODKA, an unofficial PC port built around leaked console files, and a network of 2,441 repositories. On December 24 the developer said the project was discontinued. Those ports are not a Rockstar PC release. PC is still unannounced.",
      "On December 21, VICE reported that Tex2 rejected a GTA 6 Online datamine that claimed crossplay, Shark Cards, and gold bars. Tex2 said the cross-network strings are Xbox development-kit references and that the leaked files do not confirm those features. Rockstar still has not announced an online mode.",
      "Snow clips kept circulating over Christmas. Mashable's December 21 piece matches what this site already reported: retail copies do not snow, and the viral footage comes from unfinished snow assets enabled by mods. Rockstar has not announced a holiday weather patch. A December 27 garage how-to from TheGamer covers existing storage, not a new title update, so it is not treated as news here.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive, Nexus Mods, or the outlets named above.",
    ],
    points: [
      "Latest patch is still 1.003.001 on PS5 and 1.0.3.1 on Xbox, from December 8. No fourth update as of December 28.",
      "A hidden Reduce Vignetting setting is in the files. It is not in the menu, and Rockstar has not announced it.",
      "Nexus Mods teased a Modathon and planned Vortex support for an official PC version. Rockstar has not announced PC.",
      "Take-Two filed SixM trademarks on December 21 (UK) and December 23 (US). The filings name no game.",
      "Take-Two's December 22 DMCA notice took VODKA off GitHub. The developer discontinued the unofficial port on December 24.",
      "A GTA 6 Online crossplay and Shark Card datamine was disputed on December 21. Online still has no Rockstar date.",
      "Christmas snow clips are mods. Retail Leonida still has no official snowfall.",
    ],
    sources: [
      {
        label: "Rockstar Support, Title Update 930.087.001 notes (last updated December 8, 2026)",
        href: "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s",
      },
      {
        label: "VICE, hidden Reduce Vignetting option (December 26, 2026)",
        href: "https://www.vice.com/en/article/rockstar-quietly-adds-gta-6-vignette-option-but-theres-a-catch/",
      },
      {
        label: "Dexerto, hidden Reduce Vignetting setting (December 26, 2026)",
        href: "https://www.dexerto.com/gta/gta-6-patch-add-long-requested-vignette-setting-but-its-hidden-from-players-3439303/",
      },
      {
        label: "Nexus Mods, Next Stop, Vice City (December 16, 2026)",
        href: "https://www.nexusmods.com/gta6/news/15696",
      },
      {
        label: "GTA BOOM, Nexus Mods Modathon teaser (December 27, 2026)",
        href: "https://www.gtaboom.com/nexus-mods-teases-a-gta-6-modathon-for-a-pc-version-rockstar-hasnt-announced-11ec",
      },
      {
        label: "Inven Global, Take-Two SixM trademark filings (December 25, 2026)",
        href: "https://www.invenglobal.com/articles/30481/dedicated-video-game-servers-take-twos-sixm-trademark-filings-cover-modding-and-server-hosting",
      },
      {
        label: "Notebookcheck, Take-Two SixM trademark (December 25, 2026)",
        href: "https://www.notebookcheck.net/Take-Two-files-SixM-trademark-as-GTA-6-Online-PC-mod-with-same-name-releases.1488529.0.html",
      },
      {
        label: "GitHub, Take-Two DMCA notice (December 22, 2026)",
        href: "https://github.com/github/dmca/blob/master/2026/12/2026-12-22-take-two.md",
      },
      {
        label: "Inven Global, VODKA removed from GitHub (December 22, 2026)",
        href: "https://www.invenglobal.com/articles/30359/vodkas-unofficial-gta-vi-pc-port-disappears-from-github-after-take-two-dmca-notice",
      },
      {
        label: "VideoCardz, VODKA discontinued (December 24, 2026)",
        href: "https://videocardz.com/newz/vodka-one-of-the-largest-unofficial-gta-vi-pc-projects-discontinued-following-take-two-takedown",
      },
      {
        label: "VICE, GTA 6 Online leak disputed (December 21, 2026)",
        href: "https://www.vice.com/en/article/gta-6-online-leaks-debunked-rockstar-insider/",
      },
      {
        label: "Mashable, GTA 6 has snow, but there's a catch (December 21, 2026)",
        href: "https://me.mashable.com/games/79428/gta-6-has-snow-but-theres-a-catch",
      },
    ],
  },
  {
    id: 39,
    slug: "gta-vi-christmas-update-snow-key-lento-house",
    title: "Is there a GTA 6 Christmas update? Snow files and the Key Lento Christmas House",
    image: "/images/footage/locations/key-lento.webp",
    imageAlt: "Key Lento Marina Club from the water, with a seaplane wing in the foreground",
    summary:
      "As of December 23, 2026, Rockstar Games has not announced a Christmas update, festive patch, or live snowfall for Grand Theft Auto VI on PS5 or Xbox Series X|S. Viral snow clips this week use real snow weather assets already in the files, enabled by a modder, while Leonida players can still visit the year-round Christmas House on Sunset Drive in Key Lento.",
    date: "2026-12-23",
    category: "Holiday",
    paragraphs: [
      "As of December 23, 2026, Rockstar Games has not announced a Christmas update, festive patch, or live snowfall for Grand Theft Auto VI on PS5 or Xbox Series X|S. GTA VI's latest patch remains Update 1.003.001 from December 8, 2026. Rockstar's official December holiday events are running in GTA Online, from December 17 to January 6, with Los Santos snow and a free Maibatsu MonstroCiti, and in Red Dead Online since December 1.",
      "Snow is already in the GTA VI files. On December 5, a modder activated unused native snow weather in GTA VI, showing light flurries, snow-covered palm trees and rooftops, Jason's footprints, and tire tracks. Dataminers also found powder snow textures, ground deformation systems, and Christmas radio show references, widely believed to be built for future GTA 6 Online holiday events. The viral snow clips circulating this week use those assets. They are not a live Leonida weather patch.",
      "You can visit the Key Lento Christmas House right now. It sits on Sunset Drive in central Key Lento, on the bay side, a short drive from Jason's house. The red-and-white stilt house stays decorated year-round with a rooftop sleigh and reindeer, lights up after sunset, features the Rudolph Tao holiday boat and a pettable Festive Poodle, and counts as one of the 35 WAiNK Curiosities for 100% completion.",
      "Players are also watching December 25 because of an earlier radio change. Around US Thanksgiving, Leonida radio station WKTT began airing an unannounced holiday ad for Uncle Jack's Liquor without a title update, which showed that Rockstar can trigger seasonal radio content without a patch.",
      "The step-by-step visit is on the Christmas House and snow guide. Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games or Take-Two Interactive.",
    ],
    points: [
      "No official GTA VI snow patch yet. Latest build: Update 1.003.001 on December 8, 2026.",
      "GTA Online holiday events run December 17 to January 6, with Los Santos snow and a free Maibatsu MonstroCiti. Red Dead Online events have run since December 1.",
      "On December 5 a modder turned on unused native snow weather already in the GTA VI files.",
      "The Key Lento Christmas House on Sunset Drive is decorated year-round and counts as a WAiNK Curiosity.",
    ],
    sources: [
      { label: "GTA Bites, GTA 6 Christmas update and snow", href: "https://www.gtabites.com/news/gta-6-christmas-update-snow" },
      { label: "GTABoom, will GTA 6 get a Christmas update", href: "https://www.gtaboom.com/will-gta-6-get-a-christmas-update-heres-whats-in-leonida-right-now-9b5b" },
    ],
  },
  {
    id: 38,
    slug: "justice-gta-vi-score-billboard-no-1",
    title: "Justice's GTA VI Original Score debuts at No. 1 on Billboard Top Dance Albums",
    image: "/images/official/news/the-album.webp",
    imageAlt:
      "Official album art: Jason and Lucia leaning on a vehicle, with palm trees and the Vice City skyline at sunset.",
    summary:
      "French electronic duo Justice (Gaspard Augé and Xavier de Rosnay) debuted at No. 1 on Billboard's Top Dance Albums chart, dated December 26, with Grand Theft Auto VI: Original Score, continuing GTA VI's run across the music charts.",
    date: "2026-12-22",
    category: "Music",
    paragraphs: [
      "French electronic duo Justice, Gaspard Augé and Xavier de Rosnay, debuted at No. 1 on Billboard's Top Dance Albums chart dated December 26 with Grand Theft Auto VI: Original Score. Billboard reported the chart on December 22, 2026.",
      "The album earned 41,000 US equivalent album units in its December 11 to 17 tracking week, according to Luminate, plus three top-10 debuts on Hot Dance/Electronic Songs. Justice is credited as lead act across all 51 tracks, with guest appearances from The Weeknd, Djo, and Michael McDonald.",
      "This is Justice's fourth No. 1 on Top Dance Albums. It makes them only the fifth act ever to top the chart in the 2000s, 2010s, and 2020s, joining Daft Punk, Lady Gaga, Madonna, and Pet Shop Boys.",
      "The score chart follows Grand Theft Auto VI: The Album becoming the first video game soundtrack in history to top the Billboard 200.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive, Billboard, Justice, or Luminate.",
    ],
    points: [
      "41,000 US equivalent album units in the December 11 to 17 tracking week, per Luminate.",
      "51 tracks, with Justice credited as lead act, featuring The Weeknd, Djo, and Michael McDonald.",
      "Fourth No. 1 on Top Dance Albums for Justice, and a three-decade chart feat.",
      "Follows The Album becoming the first video game soundtrack to top the Billboard 200.",
    ],
    sources: [
      {
        label: "Billboard, Justice GTA 6 score No. 1 on Top Dance Albums",
        href: "https://www.billboard.com/music/chart-beat/justice-grand-theft-auto-6-score-number-1-top-dance-albums-1236411933/",
      },
      {
        label: "Billboard, Justice GTA VI score with The Weeknd and Djo",
        href: "https://www.billboard.com/music/music-news/justice-grand-theft-auto-vi-score-the-weeknd-djo-1236402521/",
      },
    ],
  },
  {
    id: 37,
    slug: "xbox-network-outage-gta-vi-offline-play",
    title: "Dec 22 Xbox Network outage blocked digital GTA VI copies: how to set up offline play",
    image: "/images/official/media/screenshots-places-vice-city-vice-city-22.webp",
    imageAlt: "A Vice City gas station at dusk, with the skyline behind it. Image: Rockstar Games",
    summary:
      "A global Xbox Network sign-in and license-verification outage on Tuesday, December 22 temporarily prevented digital Xbox Series X|S owners from launching Grand Theft Auto VI, while physical disc owners and PlayStation 5 players were unaffected.",
    date: "2026-12-22",
    category: "Support",
    paragraphs: [
      "A global Xbox Network sign-in and license-verification outage on Tuesday, December 22, 2026 temporarily prevented digital Xbox Series X|S owners from launching Grand Theft Auto VI. Physical disc owners and PlayStation 5 players were unaffected.",
      "The disruption originated in Xbox Network authentication and digital ownership checks. It was not a Rockstar server issue. Xbox Series X retail disc players, verified via optical disc, and all PS5 players continued playing Leonida Story Mode normally.",
      "To prevent a holiday lockout, while you are online go to Settings, then General, then Personalization, then My home Xbox, and enable Make this my home Xbox. If Xbox Live hiccups during Christmas week, toggle Settings, then General, then Network settings, then Go offline, launch GTA VI Story Mode locally, then reconnect later to sync cloud saves and achievements.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive, Microsoft, or Xbox.",
    ],
    points: [
      "The December 22 outage was Xbox Network authentication, not Rockstar's backend.",
      "Xbox Series X retail disc players and all PS5 players were unaffected.",
      "Set Make this my home Xbox while online, then use Go offline if Xbox Live fails during Christmas week.",
    ],
    sources: [
      {
        label: "EsportPort, GTA 6 news December 23, 2026: Xbox outage and Justice score",
        href: "https://esportport.com/gta-6-news-dec-23-2026-xbox-outage-justice-score-no-1-lucia-travis-scott-video/",
      },
    ],
  },
  {
    id: 36,
    slug: "rockstar-sideshow-gta-vi-sixth-scale-figures",
    title: "Rockstar teams up with Sideshow for official GTA VI sixth-scale collectible figures",
    image: "/images/official/media/screenshots-people-lucia-caminos-lucia-caminos-01.webp",
    imageAlt: "Lucia Caminos. Image: Rockstar Games",
    summary:
      "Rockstar Games has partnered with high-end collectibles maker Sideshow for an officially licensed line of Grand Theft Auto VI sixth-scale figures, with an RSVP notification list now live.",
    date: "2026-12-17",
    category: "Collectibles",
    paragraphs: [
      "Rockstar Games has partnered with Sideshow for an officially licensed line of Grand Theft Auto VI sixth-scale figures. An RSVP notification list is live via Sideshow and the IGN Store for release alerts and pre-order windows.",
      "The official character roster, pricing, and shipping dates are still under wraps. Jason Duval and Lucia Caminos figures are widely expected to headline the collection.",
      "This is the first major official GTA VI character figure collaboration beyond Rockstar's own physical soundtrack editions and the Macca the Crocodile figurine.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive, Sideshow, or IGN.",
    ],
    points: [
      "RSVP list open now via Sideshow and the IGN Store.",
      "Sixth-scale line: roster, pricing, and shipping dates are not published yet.",
      "First major official GTA VI character figure collaboration beyond soundtrack editions and Macca the Crocodile.",
    ],
    sources: [
      {
        label: "IGN, Rockstar teams up with Sideshow for GTA 6 collectibles",
        href: "https://www.ign.com/articles/rockstar-teams-up-with-sideshow-for-gta-6-collectibles-rsvp-list-now-open",
      },
      {
        label: "GTABoom, Sideshow official GTA 6 sixth-scale figures",
        href: "https://www.gtaboom.com/sideshow-is-making-official-gta-6-sixth-scale-figures-with-rockstar-games-dafe",
      },
    ],
  },
  {
    id: 35,
    slug: "gta-vi-game-awards-2026-eight-wins",
    title: "GTA VI sweeps The Game Awards 2026 with 8 wins, most-crowned game in TGA history",
    image: "/images/official/news/announcement.webp",
    imageAlt: keyArtAlt,
    summary:
      "Grand Theft Auto VI dominated The Game Awards 2026, winning Game of the Year, Player's Voice, and six additional categories, bringing its lifetime TGA tally to 10 trophies, the most in the show's history.",
    date: "2026-12-11",
    category: "Awards",
    paragraphs: [
      "Grand Theft Auto VI dominated The Game Awards 2026, winning Game of the Year, Player's Voice, and six additional categories. Combined with its two prior Most Anticipated Game awards, GTA VI now holds 10 total Game Awards trophies, the most in the show's history.",
      "The eight TGA 2026 wins are Game of the Year, Best Game Direction, Best Narrative, Best Score & Music, Best Audio Design, Best Action/Adventure Game, Player's Voice (100% fan-voted), and Best Performance for Manni L. Perez as Lucia Caminos.",
      "NoPixel V for Grand Theft Auto Online also took home Best User Creation, a Rockstar-adjacent win on the same night.",
      "This note follows the December 7 report that GTA VI had reached the final round of Players' Voice. Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive, or The Game Awards.",
    ],
    points: [
      "Game of the Year, Best Game Direction, Best Narrative, Best Score & Music.",
      "Best Audio Design, Best Action/Adventure Game, Player's Voice, Best Performance (Manni L. Perez).",
      "10 lifetime TGA trophies, including two prior Most Anticipated Game awards.",
      "NoPixel V for Grand Theft Auto Online won Best User Creation.",
    ],
    sources: [
      { label: "Eurogamer, The Game Awards 2026 GTA 6 award winners", href: "https://www.eurogamer.net/the-game-awards-2026-gta-6-award-winners" },
      {
        label: "VGC, The Game Awards 2026 complete list of winners",
        href: "https://www.videogameschronicle.com/news/the-game-awards-2026-complete-list-of-winners-as-gta-6-wins-game-of-the-year-and-7-more-awards/",
      },
    ],
  },
  {
    id: 34,
    slug: "gta-6-online-summer-2027-report",
    title: "Report: GTA 6 Online won't launch until Summer 2027 at the earliest",
    image: "/images/official/media/screenshots-places-leonida-keys-leonida-keys-01.webp",
    imageAlt: "Leonida Keys shoreline. Image: Rockstar Games",
    summary:
      "Unlike GTA V Online, which launched two weeks after story mode, and Red Dead Online, one month post-launch, Rockstar's next multiplayer mode is reportedly still at least six months away.",
    date: "2026-12-09",
    category: "Online",
    paragraphs: [
      "A Kotaku report corroborated by Eurogamer and GameSpot cites sources close to development saying GTA 6 Online will not arrive before Summer 2027, with a beta test period reportedly under consideration. That is a report, not a Rockstar announcement. Rockstar has still not given an official online date.",
      "The same sources point to the scale and complexity of Leonida's open world, plus the single-player campaign giving players months of Story Mode content while multiplayer is polished. GTA V Online launched two weeks after story mode. Red Dead Online launched one month after launch.",
      "Rockstar historically reserves snow and festive events for Online modes. A Summer 2027 multiplayer launch would point to Christmas 2027 as the first likely official snowfall in Leonida.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive, Kotaku, Eurogamer, or GameSpot.",
    ],
    points: [
      "Summer 2027 earliest target, according to sources cited by Kotaku, Eurogamer, and GameSpot.",
      "A beta test period is reportedly under consideration.",
      "Rockstar has not announced an official GTA 6 Online date.",
      "If Online is the home of festive snow, Christmas 2027 is the first likely official Leonida snowfall.",
    ],
    sources: [
      { label: "Eurogamer, GTA 6 Online Summer 2027", href: "https://www.eurogamer.net/gta-6-online-summer-2027" },
      {
        label: "GameSpot, GTA 6 Online might not be here for a while",
        href: "https://www.gamespot.com/articles/gta-6-online-might-not-be-here-for-a-while-report-says/",
      },
    ],
  },
  {
    id: 33,
    slug: "gta-vi-iran-sales-ban",
    title: "Iran bans GTA VI sales in shops and online",
    image: "/images/official/news/announcement.webp",
    imageAlt:
      "Official Grand Theft Auto VI key art: a collage around the VI logo, with Lucia, Jason, a flamingo, an alligator, and Vice City scenes.",
    summary:
      "On December 20, 2026 Iran banned the sale and distribution of Grand Theft Auto VI in shops and on websites. The country's gaming regulator cited violence, nudity, sexual content, drug use and other adult themes. Rockstar has not published a reply in the reports we read.",
    date: "2026-12-20",
    category: "News",
    paragraphs: [
      "Iran has banned the sale and distribution of Grand Theft Auto VI. Reza Ahmadi, deputy director of the National Foundation for Computer Games, said the ban covers retail stores and websites. BBC, CNN, Newsweek and UPI all reported the decision on December 20, 2026.",
      "Ahmadi said the game includes intense and realistic violence, adult humor and language, nudity, sexual content, drug and alcohol use, \"unconventional relationships\" and portrayals of criminal activity, and that those themes make it unsuitable for children and teenagers. The BBC and Newsweek say the order came from Iran's Committee for Determining Instances of Criminal Content. CNN and UPI date Ahmadi's announcement to Sunday. The BBC says the regulator reported the ban on Saturday.",
      "The same reports say many people in Iran had already bought copies after the November 19 launch. AFP, cited by the BBC and Newsweek, put a typical price at about $100. The regulator said it would work to limit disruption to gaming businesses. Iraq banned the game on December 9, citing public morals. CNN and the BBC also report that Jordan's telecom regulator is moving toward a ban, and they describe that Jordan step as still in progress.",
      "The ban covers sales in Iran. The PlayStation 5 and Xbox Series X|S release is unchanged, and Rockstar has still not given a PC date. The BBC and Newsweek said they had asked Rockstar for comment. Neither article printed a reply. Day-one sales figures already on this site stay Take-Two's $3.79 billion estimate.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive, or the governments and news outlets named above.",
    ],
    sources: [
      { label: "BBC, Iran bans sale of GTA 6 (December 20, 2026)", href: "https://www.bbc.com/news/articles/ckddd77d0769o" },
      { label: "Newsweek, Iran bans GTA 6 sales (December 20, 2026)", href: "https://www.newsweek.com/iran-ban-gta-6-sales-12843759" },
      { label: "CNN en Español, Iran bans GTA 6 (December 20, 2026)", href: "https://cnnespanol.cnn.com/2026/12/20/mundo/gta-6-iran-prohibe-videojuego-trax" },
      { label: "UPI, Iran bans Grand Theft Auto (December 20, 2026)", href: "https://www.upi.com/Top_News/World-News/2026/12/20/iran-grand-theft-auto-ban/5501797781050/" },
    ],
  },
  {
    id: 32,
    slug: "gta-vi-this-week-scores-and-mackie",
    title: "GTA 6 this week: critic scores and Anthony Mackie",
    image: "/images/official/media/screenshots-people-lucia-caminos-lucia-caminos-01.webp",
    imageAlt: "Lucia Caminos. Image: Rockstar Games",
    summary:
      "On December 18, 2026 Metacritic showed Grand Theft Auto VI at 98 from 161 critic reviews, and OpenCritic showed 98 from 92 Top Critic reviews with 100% recommending. On December 17, Anthony Mackie said he had the game months before launch through his Sony work on Twisted Metal.",
    date: "2026-12-18",
    category: "News",
    paragraphs: [
      "Two items from this week were not yet on this site. GTA 6 DB's December 18, 2026 check of the review aggregators put Metacritic at 98 from 161 critic reviews. The same check put OpenCritic at 98 from 92 Top Critic reviews, with 100% recommending.",
      "Those figures are a later snapshot than the Metacritic 99 we recorded on December 3, 2026, when the page showed 157 critic reviews. Review counts move as more outlets file, so treat 98 from 161 and OpenCritic's 98 from 92 as the numbers reported for December 18, not as a permanent score.",
      "On December 17, 2026 Rockstar Report wrote that Anthony Mackie said he had Grand Theft Auto VI months before launch. He tied that early copy to his work with Sony on Twisted Metal. The report is Mackie's account of how he got the game. It is not a Rockstar announcement of a public preview program.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive, Metacritic, OpenCritic or Anthony Mackie.",
    ],
    sources: [
      { label: "GTA 6 DB, what's new (December 18, 2026)", href: "https://gta6db.io/whats-new" },
      { label: "Rockstar Report, news (December 17, 2026)", href: "https://rockstarreport.com/news" },
      {
        label: "Rockstar Report, Anthony Mackie (December 17, 2026)",
        href: "https://rockstarreport.com/news/anthony-mackie-played-gta-6-months-early",
      },
    ],
  },
  {
    id: 31,
    slug: "gta-vi-biggest-us-launch",
    title: "GTA 6 becomes the biggest US game launch ever",
    image: "/images/official/media/screenshots-places-vice-city-vice-city-22.webp",
    imageAlt: "A Vice City gas station at dusk, with the skyline behind it. Image: Rockstar Games",
    summary:
      "Rockstar Report says GTA 6 had the biggest US video game launch ever measured by dollar sales, and that it is the top-selling PS5 and Xbox Series game to date. The same news page also notes a sub-22-hour Any% speedrun and a Standard Edition Transgressor spawn that is not the Ultimate reward.",
    date: "2026-12-18",
    category: "Official News",
    paragraphs: [
      "On December 18, 2026, Rockstar Report reported that Grand Theft Auto VI had the biggest US video game launch ever, measured by dollar sales. The same write-up says the game is already the top-selling PS5 and Xbox Series title to date.",
      "The US record is Circana's November market report, as Rockstar Report describes it. Ten days of tracked sales after the November 19 launch were enough for the PlayStation 5 and Xbox Series dollar-sales marks. Circana's public report ranks games by dollar sales. It does not print a GTA 6 unit total or a US dollar figure for the game, so this note does not add one.",
      "Two community notes from the same Rockstar Report news page sit beside that sales story. They are player and leaderboard items, not Rockstar announcements.",
      "Speedrun.com lists EBen as the GTA 6 Any% world-record holder with a verified PS5 run of 21 hours, 38 minutes and 6 seconds. Rockstar Report's December 16 note is the source for that time. Any% is a finish-as-fast-as-the-rules-allow category, not a normal playthrough length.",
      "A spawn trick lets Standard Edition players get a '67 Transgressor by reloading a Crosstown save. Rockstar Report says that car is not the custom Axanthic Transgressor from the Ultimate-only Wyman quest. The spawned car is the ordinary model. The Axanthic reward stays tied to that Ultimate Edition quest.",
      "There is still no Rockstar-announced patch before Christmas. The latest build remains 1.003.001 on PS5 and 1.0.3.1 on Xbox, from December 8, 2026. Our patch notes tracker lists that build, and the next expected update still has no date.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive, Circana or Rockstar Report.",
    ],
    points: [
      "US launch: biggest ever by dollar sales, per Circana via Rockstar Report (Dec 18, 2026).",
      "Also the top-selling PS5 and Xbox Series game to date, measured in dollars.",
      "Any% world record: EBen, verified PS5 run, 21:38:06 on speedrun.com.",
      "Crosstown reload spawn: a '67 Transgressor for Standard Edition. Not the Ultimate Axanthic Transgressor from Wyman.",
      "No Rockstar-announced patch before Christmas. Latest build: 1.003.001 on PS5, 1.0.3.1 on Xbox, from December 8, 2026.",
    ],
    sources: [
      { label: "Rockstar Report, news (Dec 18, 2026)", href: "https://rockstarreport.com/news" },
      {
        label: "Rockstar Report, biggest US launch in dollar sales (Dec 18, 2026)",
        href: "https://rockstarreport.com/news/gta-6-biggest-us-launch-sales-record",
      },
      {
        label: "Rockstar Report, Any% world record under 22 hours (Dec 16, 2026)",
        href: "https://rockstarreport.com/news/gta-6-any-speedrun-world-record-under-22-hours",
      },
      {
        label: "Rockstar Report, spawn trick and the Ultimate Transgressor (Dec 17, 2026)",
        href: "https://rockstarreport.com/news/gta-6-spawn-trick-ultimate-transgressor",
      },
    ],
  },
  {
    id: 30,
    slug: "gta-vi-update-1-003-001",
    title: "Update 1.003.001 fixes story blockers and autosaves",
    image: "/images/official/news/launch-gallery.webp",
    imageAlt:
      "Jason and Lucia in a convertible at night, neon on the windshield. Official Launch Gallery artwork.",
    summary:
      "On December 8, 2026 Rockstar released a third update for Grand Theft Auto VI on PS5 and Xbox Series X|S: 1.003.001 on PS5 and 1.0.3.1 on Xbox. It fixes three story missions that could block progress, autosaves, heat haze and getting stuck in Joey's Mod Shop. It adds no new content.",
    date: "2026-12-08",
    category: "Updates",
    paragraphs: [
      "Rockstar Support posted on December 8, 2026 that a new Title Update was available for Grand Theft Auto VI on PlayStation 5 and Xbox Series X|S. The PS5 build is reported as 1.003.001 and the Xbox build as 1.0.3.1. It is a small download: about 600 MB on PS5 and about 1.8 GB on Xbox, according to VICE and GTA Playbook. Digital Trends reports 612 MB on PS5.",
      "The headline fix is for story progress. The notes list three missions that could stop you from continuing, and one of them is Fully Catered, which could show up twice in your mission list and crash the game when you finished it. The November 30 update added a restart workaround for that mission. This one targets the duplicate entry and the crash itself. Two other story missions get their own fixes, and we are not describing what they ask you to do.",
      "There is also a list of general fixes. Rockstar says autosave reliability is improved, a heat haze visual problem is corrected, and the bugs that made character models merge or disappear are fixed. You should no longer get stuck inside Joey's Mod Shop, and you should no longer clip through the map while using the in-game phone.",
      "The notes also cover Wanted Levels being applied incorrectly, wrong links on Store page tiles, visual pop-in when objects switched between levels of detail, and text problems across supported languages.",
      "Nothing in the notes adds a mission, a vehicle, a mode or a PC date. VICE says it was unclear whether the update would arrive in staggered waves, so if you do not see it yet, check for an update again later. On PS5, highlight the game, press Options and choose Information to see your version number.",
      "On naming: Rockstar's support site keeps one running notes article, headed Title Update 930.087.001, with a section for each date. GamesRadar+ uses that title for the December 8 build, while VICE, Digital Trends and GTA Playbook use the 1.003.001 build number. They are the same update.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games or Take-Two Interactive.",
    ],
    sources: [
      { label: "Rockstar Support on X (Dec 8, 2026)", href: "https://x.com/RockstarSupport/status/2130346176981402105" },
      { label: "VICE, update 1.003.001 (Dec 8)", href: "https://www.vice.com/en/article/gta-6-update-1-003-001-patch-notes/" },
      { label: "GTA Playbook, update 1.003.001 (Dec 8)", href: "https://gtaplaybook.com/news/gta-6-update-1-003-001-patch-notes/" },
      { label: "Digital Trends, third GTA 6 update (Dec 8)", href: "https://www.digitaltrends.com/gaming/rockstar-rolls-out-third-gta-6-update-to-smooth-out-story-progress-and-various-bugs/" },
      { label: "GamesRadar+, all GTA 6 patch notes", href: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-update-patch-notes/" },
    ],
  },
  {
    id: 29,
    slug: "gta-vi-players-voice-final-round-and-blimp",
    title: "GTA VI is in the final round of Players' Voice",
    image: "/images/official/news/announcement.webp",
    imageAlt: keyArtAlt,
    summary:
      "On December 7, 2026 Rockstar said Grand Theft Auto VI reached the final round of The Game Awards' Players' Voice award, with voting open until Wednesday, December 9 at 9 p.m. ET. Rockstar also posted a photo of the Vice City Blimp.",
    date: "2026-12-07",
    category: "Official News",
    paragraphs: [
      "On December 7, 2026 Rockstar Games said Grand Theft Auto VI had advanced to the final round of The Game Awards' Players' Voice award, and thanked fans for the support. Rockstar calls it a 100% community voted award. Voting in the final round closes on Wednesday, December 9 at 9 p.m. ET.",
      "Geoff Keighley announced the final five the same day. They are Grand Theft Auto VI, Pragmata, Resident Evil Requiem, The Legend of Zelda: Ocarina of Time and Wuthering Waves, according to Insider Gaming. The first two rounds let you pick several games. The last one only lets you vote for your single favorite.",
      "The Game Awards is live on Thursday, December 10 at 7:30 p.m. ET, and Insider Gaming says it can be watched on YouTube, Twitch, Kick and, for the first time, Disney+. The show also has the one-night live performance of the music of Grand Theft Auto VI that we covered on December 4.",
      "Earlier on December 7, Rockstar posted a photo of the Vice City Blimp with the line \"high above Leonida\" and thanked Goodyear's blimp account for the ride. It is a real-world promotion post. It does not announce anything new for the game.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive or The Game Awards.",
    ],
    sources: [
      { label: "Rockstar Games on X, Players' Voice final round (Dec 7, 2026)", href: "https://x.com/RockstarGames/status/2130034971037364673" },
      { label: "Rockstar Games on X, the Vice City Blimp (Dec 7, 2026)", href: "https://x.com/RockstarGames/status/2129953340712731110" },
      { label: "Insider Gaming, final five Players' Voice nominees (Dec 7)", href: "https://insider-gaming.com/final-5-players-voice-nominees-for-the-game-awards-announced/" },
    ],
  },
  {
    id: 28,
    slug: "gta-vi-game-awards-music-and-new-album",
    title: "GTA VI music is coming to The Game Awards",
    image: "/images/official/news/the-album.webp",
    imageAlt:
      "Official album art: Jason and Lucia leaning on a vehicle, with palm trees and the Vice City skyline at sunset.",
    summary:
      "The Game Awards will host a one-night live performance of the music of Grand Theft Auto VI on December 10, 2026. Rockstar also shared a CircoLoco Records album due in March and new GTA VI gear at the Rockstar Store.",
    date: "2026-12-04",
    category: "Official News",
    paragraphs: [
      "The Game Awards announced \"The Music of Grand Theft Auto VI\", a special live performance for one night only at this year's show, and Rockstar Games reposted it on December 4, 2026. The show streams on Thursday, December 10 at 7:30 p.m. ET, 4:30 p.m. PT. In Europe that is 00:30 GMT, or 02:30 in Vilnius, in the early hours of Friday, December 11. The post does not say which tracks or artists will be on stage.",
      "The same week, Rockstar said GTA VI had moved on to Round 2 of the Players' Voice award, the fan-voted category at The Game Awards. Round 2 voting ran until Saturday, December 6 at 9 p.m. ET.",
      "CircoLoco Records announced Vice City Dreamin', an album of tracks from the CircoLoco Records Radio station in the game, due in March 2027. Rockstar reposted that announcement too. CircoLoco says the album includes the official debut of \"Addicted\" by Larry Latenight.",
      "On December 3, Rockstar added new items to the Grand Theft Auto VI Collection at the Rockstar Store, naming Vice City Manatees gear, the I Heart VC Collection and the Baddie Tee among them. There is still no new title update: the latest notes from Rockstar Support are Title Update 930.087.001 from November 30.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive or The Game Awards.",
    ],
    sources: [
      { label: "The Game Awards on X (Dec 4, 2026)", href: "https://x.com/thegameawards/status/2128855367950147999" },
      { label: "Rockstar Games on X, repost (Dec 4, 2026)", href: "https://x.com/RockstarGames/status/2128900008770511026" },
      { label: "Rockstar Games on X, Players' Voice Round 2 (Dec 3, 2026)", href: "https://x.com/RockstarGames/status/2128591922537132456" },
      { label: "CircoLoco Records on X (Dec 4, 2026)", href: "https://x.com/CircolocoRecs/status/2128866921428726064" },
      { label: "Polygon, Vice City Dreamin' (Dec 4, 2026)", href: "https://www.polygon.com/gta-6-new-album-vice-city-dreaming/" },
      { label: "Rockstar Games on X, Rockstar Store (Dec 3, 2026)", href: "https://x.com/RockstarGames/status/2128539837795828059" },
    ],
  },
  {
    id: 27,
    slug: "gta-vi-national-library-of-france-archive",
    title: "Rockstar gives a GTA VI archive to France's national library",
    image: "/images/official/news/announcement.webp",
    imageAlt: keyArtAlt,
    summary:
      "On December 3, 2026 Rockstar handed the Bibliothèque nationale de France a copy of GTA VI along with sketches, working versions and other development material never shown in public. Researchers can use the digital archive from early 2027.",
    date: "2026-12-03",
    category: "Official News",
    paragraphs: [
      "Rockstar Games has given the Bibliothèque nationale de France, the country's national library in Paris, a copy of Grand Theft Auto VI and a set of internal development material. The handover took place at an event in Paris on Thursday, December 3, 2026, as first reported by the French paper Le Parisien.",
      "The material includes sketches, intermediate stages and working versions of the game that had not been shown outside the studio. The library plans a digital archive that researchers can consult from early 2027. It is not a public download, and the reports do not say how much of it will be in English.",
      "The library's director general, Philippe Lonné, described it as the first time a studio of Rockstar's size had handed over not just the game but traces of how it was designed, and said video games have become one of the major cultural forms of our time. Rockstar's vice president of technology, Alex Hadjadj, said the team was proud to see its work kept alongside manuscripts by Victor Hugo, Marcel Proust and Colette.",
      "Games are not new to the library. Under French law, game publishers and distributors based in France have had to deposit their games there since 1992. What is different here is the development material, which goes well beyond a copy of the finished game.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games, Take-Two Interactive or the Bibliothèque nationale de France.",
    ],
    sources: [
      {
        label: "GamesRadar+, National Library of France archive (Dec 4, 2026)",
        href: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-development-archives-will-be-preserved-at-the-national-library-of-france-alongside-historic-artifacts-from-the-most-famous-artists-of-all-time/",
      },
      { label: "Polygon, GTA 6 preserved at the BnF (Dec 5, 2026)", href: "https://www.polygon.com/gta-6-national-library-of-france-archive/" },
      { label: "Game Rant, GTA 6 at the BnF (Dec 4, 2026)", href: "https://gamerant.com/gta-6-national-library-france-bnf-rockstar-games/" },
    ],
  },
  {
    id: 26,
    slug: "key-lento-and-port-gellhorn-standout-cars",
    title: "43 more standout cars mapped",
    image: "/images/official/media/screenshots-places-vice-city-vice-city-07.webp",
    imageAlt: "Vice City in daylight. Image: Rockstar Games",
    summary:
      "A November survey lists 12 standout vehicles in Key Lento (Nov 25) and 31 around Port Gellhorn (Nov 30). Scan them with WAiNK. Some spots are not always spawned.",
    date: "2026-11-30",
    category: "Guides",
    paragraphs: [
      "A Key Lento survey, published November 25, 2026, lists 12 standout vehicles and says the map holds 280 standouts in total. That 280 is the survey's count. The Spiderweb Coquette sits in a party-house garage in north Key Lento. The keypad code on the wall photo is 092319.",
      "The Port Gellhorn survey, published November 30, lists 31 more, including Draper Island, Wild Hog Point, Gellhorn Raceway and a sliver of Frogswater. The Applesauce Bobcat garage at Red Apple Orchard uses 360782, taken from a barn magazine: issue 36, July 1982. Three Scoop-crate cars need the cut-off tool from Meet the Heders.",
      "Both articles say some cars are not always there. The full tables are on the Key Lento and Port Gellhorn standout guides.",
      "Unofficial fan note. GTA Companion is not affiliated with Rockstar Games.",
    ],
    sources: [
      {
        label: "Polygon, Key Lento standouts (Nov 25, 2026)",
        href: "https://www.polygon.com/gta-6-standout-vehicles-key-lento-locations-list-grand-theft-auto/",
      },
      {
        label: "Polygon, Port Gellhorn standouts (Nov 30, 2026)",
        href: "https://www.polygon.com/gta-6-standout-vehicles-port-gellhorn-locations-list-grand-theft-auto/",
      },
    ],
  },
  {
    id: 25,
    slug: "north-vice-city-standout-cars",
    title: "21 standout cars mapped in north Vice City",
    image: "/images/official/vehicles/vapid-dominator-buggy-02-2560.webp",
    imageAlt: "A Vapid Dominator buggy. Image: Rockstar Games",
    summary:
      "A December 2, 2026 survey lists 21 standout cars north of Vice City's east-west highway. Some spots are not permanent. Scan them with WAiNK.",
    date: "2026-12-02",
    category: "Guides",
    paragraphs: [
      "A location survey published on December 2, 2026 covers the part of Vice City above the highway that runs east to west: Rockridge, Crosstown, Balsero, La Perle, Bayside, Stockyard and the Decor District. The count is 21 standout cars. You log one by scanning it with the WAiNK app.",
      "The same article says the team checked the spots and still found that some cars are not always there. Two of them, the Kinetic Dominator at Synergy Plaza and the Pop Art Cypher at Panos Plaza, only showed up at night on the visits in that survey. The Venturas BLVD Elegy is described as a GTA+ car that you own when you open a Crosstown garage, not a car parked on a curb.",
      "A few of the named spots are easy to use on a first drive through La Perle. The Charred Toros is outside a San4San house next to the fire station. The Blood Fever Sovereign is in that station's rear garage on Del Rio Blvd. The DIY Chavos is outside Tyrone's apartment block by I-97.",
      "Our north Vice City cars guide paraphrases the full table, and it adds the Randy payouts printed on December 1 for cars that at least two other guides place in the same spot. Those dollar figures are what Randy pays for a car in good condition, not a dealer price.",
      "Unofficial fan note. GTA Companion is not affiliated with Rockstar Games or Take-Two.",
    ],
    sources: [
      {
        label: "Polygon, north Vice City standout vehicles (Dec 2, 2026)",
        href: "https://www.polygon.com/gta-6-standout-vehicles-vice-city-north-locations-list-grand-theft-auto/",
      },
      {
        label: "WastedKit, rare car locations (Dec 1, 2026)",
        href: "https://wastedkit.com/tools/car-finder/",
      },
    ],
  },
  {
    id: 24,
    slug: "gta-vi-title-update-930",
    title: "Title Update 930.087.001 fixes progress blockers",
    image: "/images/official/news/launch-gallery.webp",
    imageAlt:
      "Jason and Lucia in a convertible at night, neon on the windshield. Official Launch Gallery artwork.",
    summary:
      "On November 30, 2026 Rockstar Support published Title Update 930.087.001 for PlayStation 5 and Xbox Series X|S. The notes are bug fixes, including story blockers, stuck weather, and impound alarms that were not sounding. The PS5 version is reported as 1.003.000.",
    date: "2026-11-30",
    category: "Updates",
    paragraphs: [
      "Rockstar Support posted GTAVI Title Update 930.087.001 Notes for PlayStation 5 and Xbox Series X|S, last updated November 30, 2026. The PlayStation copy is reported as version 1.003.000. The support article uses the 930.087.001 title and does not list a download size. The download is reported at 1.178 GB on PS5 and 2.34 GB on Xbox Series X|S, and says the PS5 update reached players in three waves, finished by 8 a.m. PT / 11 a.m. ET that day. VICE credits those size and timing details to dataminer Tex2, so they are not a Rockstar figure.",
      "The notes do not add a mission, a vehicle, or a mode. They open with progress. Rockstar says it fixed a significant number of issues across all chapters that were blocking progress, optional missions that could get stuck, and story missions that were not showing up. One mission can appear twice and then refuse to complete. The support notes call it Fully Catered, and they say rebooting the game after you install the update clears that case. VICE's write-up of the same note called the mission Catering Truck. The name in Rockstar's article is Fully Catered.",
      "The notes also name three other story snags without describing the jobs. After the Chapter 3 mission Missing Tourists, some players could not switch characters. The map blip for It's a Date could vanish. Jason could lose the bag that holds Lucia's clothes. We are not describing what those missions ask you to do.",
      "Weather could stay stuck or change very quickly. In Chapter 2 the time of day could stop advancing. Players could sit on a black screen, the game could crash, and audio could drop out or fall out of sync. An 'unable to autosave' warning could appear when a save was still possible. On Xbox Series X and Series S, the frame rate could be wrong after you resumed the game. Using the in-game phone could leave you stuck in a first-person view. That line is a bug fix. It is not a new first-person mode.",
      "GPS could announce a turn too early, point at the wrong destination, or hide the direction line on the minimap. Some Ultimate Edition items were missing from in-game stores and businesses, and some tiles on the store menu did not draw. The reduced-vehicle-damage setting could still produce damage that did not match the setting. Interest payments on BuckMe balances could be blocked. Collision and map edges had their own fixes.",
      "For day-to-day play, a few lines are worth knowing. Impound-lot alarms were not sounding when you opened a lot, and that is fixed, so a silent break-in was a bug. Wanted levels could be applied with no witness, or rise and fall when they should not. A robbed store could stay shut too long or not close at all. Pay 'n' Sprays could be unavailable, some weapons could not be bought, and clothes could disappear from the wardrobe. Stunt jumps could fail to count, which blocked the reward for completing all of them. You could run out of oxygen in scuba gear, fall off the boat while fishing, or find pool and mini-golf aiming broken. Partners could block a character swap, skip combat, or refuse cover. The full list, including graphics, traffic, and phone-camera bugs, is on the support page.",
      "Nothing in these notes is a PC date or an online mode. A longer plain-language read of both patches, the sales figures, and what is still unannounced is in our since-launch guide.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games or Take-Two Interactive.",
    ],
    sources: [
      {
        label: "Rockstar Support, Title Update 930.087.001",
        href: "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s",
      },
      {
        label: "VICE, update 1.003.000 (Nov 30)",
        href: "https://www.vice.com/en/article/gta-6-update-1-003-000-patch-notes/",
      },
    ],
  },
  {
    id: 23,
    slug: "gta-vi-playstation-launch-figures",
    title: "Sony: 39 million PS5 players in four days",
    image: "/images/official/gta-vi-the-festival.webp",
    imageAlt:
      "Official key art for Grand Theft Auto VI: The Festival, presented by Rockstar Games and PlayStation.",
    summary:
      "PlayStation Blog says more than 39 million unique PS5 players started Grand Theft Auto VI between November 19 and November 22, 2026, logging 683 million hours. Sony did not publish the concurrent peak.",
    date: "2026-11-23",
    category: "Official News",
    paragraphs: [
      "On November 23, 2026, PlayStation Blog said Grand Theft Auto VI was the biggest game launch in PlayStation history, across three decades and five console generations. The post is by Tim Turi, content communications manager at Sony Interactive Entertainment. Every figure in it is Sony's internal data for November 19 through November 22, 2026.",
      "More than 39 million unique players had started Jason and Lucia's story on PlayStation 5. Across PS5 they logged 683 million hours, which Sony averages to 17.4 hours each. The game set a record for the highest number of concurrent players of any game on PlayStation, passing earlier records in multiplayer, free-to-play, and single-player. Sony did not print the peak itself, so any specific concurrent number you see elsewhere is not from this post.",
      "Sony also says that single day saw the most newly connected PS5 consoles since the hardware launched, leaving out end-of-year holidays, and that Grand Theft Auto VI was the first game played on 70 percent of new PS5 consoles after the game's launch. The post mentions two limited-edition DualSense controllers inspired by Vice City. It does not give prices, color names, or how many were made.",
      "The same post refers to Grand Theft Auto VI: The Festival in Miami as a live event from that weekend, which lines up with the November 21 date Rockstar had announced. Sony does not recap the lineup or the crowd.",
      "These PlayStation numbers are not the same as Take-Two's sales release from November 20. Take-Two said 32.5 million units sold before release, on every platform, through the end of November 19, and $3.79 billion in day-one retail sales on the company's own estimate. Sony's 39 million counts unique PS5 players over four days. One household can put more than one player on one copy, and Xbox players are not in Sony's total. Adding the two figures double-counts. Microsoft had not posted a matching Xbox player count in the articles we read.",
      "Unofficial fan note. The figures above are Sony's and Take-Two's. GTA Companion is not affiliated with Sony, Rockstar Games, or Take-Two Interactive.",
    ],
    sources: [
      {
        label: "PlayStation Blog (Nov 23, 2026)",
        href: "https://blog.playstation.com/2026/11/23/thank-you-for-making-grand-theft-auto-vi-the-biggest-launch-in-playstation-history/",
      },
      {
        label: "Take-Two, day-one retail sales (Nov 20, 2026)",
        href: "https://taketwointeractivesoftwareinc.gcs-web.com/news-releases/news-release-details/grand-theft-auto-vi-shatters-entertainment-box-office-records/",
      },
    ],
  },
  {
    id: 22,
    slug: "gta-vi-update-01-002-002",
    title: "First post-launch update, version 01.002.002",
    image: "/images/official/news/preload-now.webp",
    imageAlt: "Official artwork of Jason and Lucia on a balcony, with the November 19, 2026 date.",
    summary:
      "On November 23, 2026 Rockstar's first post-launch update reached PlayStation 5 as version 01.002.002. The notes list seven fixes, including story phone calls, autosave, weather, and a wanted level that would not clear.",
    date: "2026-11-23",
    category: "Updates",
    paragraphs: [
      "Four days after launch, Grand Theft Auto VI received its first post-release update. It is version 01.002.002, and the download is reported at 603.8 MB on PlayStation 5 and 1.6 GB on Xbox. The Xbox Series X|S version is reported as 1.0.2.2. The patch rolled out in stages through November 23, so a console that did not offer it in the morning could still receive it later that day.",
      "Rockstar's notes list seven items. The game was crashing. Weather could go a long time without changing. Autosave was not saving correctly. Phone calls were not triggering, including calls that advance the story or unlock mission content. Players could be unable to lose a wanted level. The deadlift bar in the gym could not be used. Partners were not handing over bags so players could sell them to a fence. The update did not add missions or a mode.",
      "The phone-call bug matters, because a call that never arrives can leave the next mission locked. Rockstar did not name the characters or missions involved. The notes also do not say whether a call you already missed will fire on its own once the update is installed. If you are waiting on a story call, install the update and load the save again, and treat a still-silent phone as something the notes do not promise to repair by themselves.",
      "A second, much larger update followed on November 30. That one is Title Update 930.087.001. The November 23 patch is the smaller of the two, and it is the one that covers the deadlift bar, the fence bags, and the story calls.",
      "Unofficial fan note. GTA Companion is not affiliated with Rockstar Games or Take-Two Interactive.",
    ],
    sources: [
      {
        label: "Polygon, update 01.002.002 (Nov 23)",
        href: "https://www.polygon.com/gta-6-update-today-ver-01002002-where-is-ps5-xbox-download-size-patch-notes/",
      },
      {
        label: "VICE, phone-call fix (Nov 23)",
        href: "https://www.vice.com/en/article/gta-6-patch-notes-update-phone-call-fix/",
      },
    ],
  },
  {
    id: 21,
    slug: "gta-vi-day-one-sales",
    title: "Take-Two: $3.79 billion on day one",
    image: "/images/official/media/artwork-official-cover-art-official-cover-art-landscape.webp",
    imageAlt: "The official Grand Theft Auto VI cover art.",
    summary:
      "Take-Two says Grand Theft Auto VI day-one retail sales reached $3.79 billion, from company estimates through the end of November 19, 2026, and that 32.5 million units sold before release.",
    date: "2026-11-20",
    category: "Official News",
    paragraphs: [
      "On November 20, 2026, Take-Two Interactive said Grand Theft Auto VI day-one retail sales reached $3.79 billion. The release calls that a record for entertainment across any medium and the biggest entertainment launch in history. The asterisk is specific: the number is a company estimate through the end of November 19, worldwide, not an audited third-party total.",
      "Take-Two also says the game sold 32.5 million units before release, which it calls a record across all platforms, and that it launched with a score of 99 on Metacritic. We checked Metacritic again on December 3, 2026. The page still showed 99, from 157 critic reviews, all of them counted positive. The user score on that same visit was 6.0 from 121,059 ratings, which Metacritic labeled mixed. User totals change, so the 6.0 is the figure on the page that day.",
      "Sam Houser, president and founder of Rockstar Games, said it was with immense gratitude that the studio entered a new chapter, and that the team was humbled by the response from players. The release points buyers to the PlayStation Store, the Microsoft Store, the Rockstar Games Store, and other retailers. It repeats the ESRB rating, M for Mature.",
      "In the company background of the same release, Take-Two says Grand Theft Auto V has sold-in nearly 235 million units. That line is about the 2013 game, not about GTA 6's first day. It is the comparison Take-Two chose to print next to the new record.",
      "PlayStation published its own opening-weekend figures three days later: more than 39 million unique PS5 players and 683 million hours from November 19 through November 22. That count is players on one platform over four days. It is not a second sales total, and it should not be added to the 32.5 million.",
      "Unofficial fan note. The dollar and unit figures are Take-Two's. GTA Companion is not affiliated with Rockstar Games or Take-Two Interactive.",
    ],
    sources: [
      {
        label: "Take-Two news release (Nov 20, 2026)",
        href: "https://taketwointeractivesoftwareinc.gcs-web.com/news-releases/news-release-details/grand-theft-auto-vi-shatters-entertainment-box-office-records/",
      },
      {
        label: "Metacritic, Grand Theft Auto VI (checked Dec 3, 2026)",
        href: "https://www.metacritic.com/game/grand-theft-auto-vi/",
      },
      {
        label: "PlayStation Blog (Nov 23, 2026)",
        href: "https://blog.playstation.com/2026/11/23/thank-you-for-making-grand-theft-auto-vi-the-biggest-launch-in-playstation-history/",
      },
    ],
  },
  {
    id: 20,
    slug: "gta-vi-out-now",
    title: "Grand Theft Auto VI is out now",
    image: "/images/official/news/launch-trailer.webp",
    imageAlt: "Official Grand Theft Auto VI launch trailer art (Rockstar Games)",
    summary:
      "Rockstar Games released Grand Theft Auto VI worldwide on November 19, 2026 for PlayStation 5 and Xbox Series X|S. Grand Theft Auto VI: The Album, with 34 original tracks, arrived on streaming services at midnight.",
    date: "2026-11-19",
    category: "Official News",
    paragraphs: [
      "Grand Theft Auto VI is now available worldwide for PlayStation 5 and Xbox Series X|S. Rockstar Games marked the day with a Grand Theft Auto VI: Out Now post on its website.",
      "In the launch announcement, Rockstar founder Sam Houser said the game \"represents everything we have been working towards since we first started making games.\" Rockstar and Take-Two call it the highest rated game in history.",
      "Grand Theft Auto VI: The Album, the official soundtrack from Atlantic Records with 34 original tracks, arrived at midnight on the major music streaming services, with vinyl and CD at gtavi-thealbum.com.",
      "The game is sold at the PlayStation Store, Microsoft Store, the Rockstar Games Store and other retailers. It is rated M for Mature by the ESRB.",
      "Unofficial fan note. Grand Theft Auto VI is by Rockstar Games. GTA Companion is not affiliated with Rockstar Games or Take-Two Interactive.",
    ],
    sources: [
      { label: "Rockstar Games: Grand Theft Auto VI Out Now", href: "https://www.rockstargames.com/VI/out-now" },
      {
        label: "Take-Two Interactive news release (Nov 19)",
        href: "https://taketwointeractivesoftwareinc.gcs-web.com/news-releases/news-release-details/rockstar-games-announces-grand-theft-auto-vi-now-available/",
      },
    ],
  },
  {
    id: 19,
    slug: "gta-companion-interactive-map-live",
    title: "The GTA Companion interactive map is live",
    image: "/images/official/locations/leonida-keys.webp",
    imageAlt: "The Leonida Keys and the Vice City skyline, official Rockstar still",
    summary:
      "GTA Companion now has an interactive community map of Leonida. It opens with 35 confirmed pins from official Rockstar material, and players can suggest new locations for review.",
    date: "2026-11-17",
    category: "Site Update",
    sourceName: "GTA Companion",
    status: "Site update",
    paragraphs: [
      "The interactive map is live at gta-companion.com/map. It is a pan-and-zoom map of Leonida built on the gtadb.org base map. It opens with 35 confirmed pins, and each one comes from official Rockstar Games material: places across Vice City, the Leonida Keys, Grassrivers, Mount Kalaga and more, plus confirmed stores, businesses, activities, a car dealer, a safehouse and a mission.",
      "Use the category filters to show only what you want, search for a place by name, and open a pin to read about it. Pins that match a GTA Companion database page link straight to it, and database pages have a View on map button that takes you back to the right spot.",
      "To suggest a location, open the map panel (on phones, tap Search and layers), choose Suggest a location, tap the map to drop a pin, then add a category, a title and a short description. A source link is optional but helps. Choose Submit for review. Every suggestion is reviewed before it appears on the map.",
      "After Grand Theft Auto VI launches on Thursday, November 19, we will fill the map with confirmed in-game locations, including the stores, weapons, activities, businesses, vehicles, missions and collectibles in the database.",
      "Map tiles and landmarks are by gtadb.org and all contributors, used under CC BY 4.0. Unofficial fan site. Grand Theft Auto VI is by Rockstar Games. Not affiliated with Rockstar Games or Take-Two Interactive.",
    ],
    sources: [
      {
        label: "GTA Companion map",
        href: "https://www.gta-companion.com/map",
      },
      {
        label: "gtadb.org and all contributors",
        href: "https://gtadb.org",
      },
      {
        label: "CC BY 4.0 license",
        href: "https://creativecommons.org/licenses/by/4.0/",
      },
      {
        label: "Rockstar Games: Only in Leonida, Vice City",
        href: "https://www.rockstargames.com/VI/only-in-leonida/vice-city",
      },
      {
        label: "Rockstar Games: Grand Theft Auto VI",
        href: "https://www.rockstargames.com/VI",
      },
    ],
  },
  {
    id: 18,
    slug: "gta-vi-launch-eve-events",
    title: "A Night in Vice City and the YouTube launch livestream",
    image: "/images/official/media/screenshots-places-vice-city-vice-city-08.webp",
    imageAlt: "Vice City at night, with the waterfront and a lit Ferris wheel, official Rockstar still",
    summary:
      "The Miami Heat host the Bucks on November 18 in an official Rockstar Games collaboration, and YouTube runs a 24-hour Grand Theft Auto VI launch livestream with a pre-show the same night.",
    date: "2026-11-17",
    category: "Official News",
    paragraphs: [
      "A Night in Vice City is the Miami Heat versus Milwaukee Bucks game on Wednesday, November 18, 2026, at Kaseya Center. It is an official Rockstar Games collaboration, on ESPN at 7 PM ET / 6 PM CT / 4 PM PT. Confirmed details are a one-night Vice City court, a custom Vice City Cactus Jack Edition uniform in limited quantities at the arena, and special game-night programming.",
      "YouTube and Rockstar Games are partnering on a 24-hour Grand Theft Auto VI launch livestream. The pre-show, hosted by RDCWorld, starts at 11 PM ET / 10 PM CT / 8 PM PT on Wednesday, November 18. The 24-hour stream starts at 12 AM ET on Thursday, November 19 (11 PM CT / 9 PM PT on Wednesday, November 18) on YouTube, with live gameplay, creator podcasts, and on-the-ground coverage from Miami.",
      "Unofficial fan note. Rockstar Games is credited for the collaboration and the partnership.",
    ],
    sources: [
      {
        label: "ESPN Press Room (Nov 17)",
        href: "https://espnpressroom.com/press-release/espn-nba-full-court-press-celtics-and-jayson-tatum-visit-nuggets-and-nikola-jokic-wednesday/",
      },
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
      {
        label: "YouTube Blog (Nov 12)",
        href: "https://blog.youtube/news-and-events/youtube-rockstar-games-gta-vi-launch/",
      },
      {
        label: "YouTube",
        href: "https://www.youtube.com/youtube",
      },
      {
        label: "Rockstar Games on X (livestream)",
        href: "https://x.com/RockstarGames/status/2120907315352367600",
      },
    ],
  },
  {
    id: 17,
    slug: "gta-vi-the-festival",
    title: "Grand Theft Auto VI: The Festival",
    image: "/images/official/gta-vi-the-festival.webp",
    imageAlt:
      "Official key art: Rockstar Games and PlayStation present Grand Theft Auto VI: The Festival on November 21, 2026 at Mana Wynwood, Miami.",
    summary:
      "Rockstar Games announced Grand Theft Auto VI: The Festival, a live event on November 21, 2026 at Mana Wynwood in Miami, presented in partnership with PlayStation. The pre-sale lottery has closed.",
    date: "2026-11-09",
    category: "Official News",
    paragraphs: [
      "Rockstar Games announced Grand Theft Auto VI: The Festival, a special live event on November 21 at Mana Wynwood in Miami to celebrate the launch. It is presented in partnership with PlayStation and produced by the creators of III Points, with two stages of nonstop music and artists from the game and the official soundtrack: Cactus Jack presents Travis Scott, Don Toliver, Kodak Black, and Sofaygo; Cardi B; Ca7riel & Paco Amoroso; Justice (DJ set); Metro Boomin; Nick León B2B DJ Python; Prospa B2B Skream; Rauw & Friends; Suero; Tainy; and The Dare B2B Fcukers (DJ set). The pre-sale lottery closed at 4 p.m. ET on November 10. Tickets are limited to two per pre-sale code. They are non-transferable, and attendance is 17+.",
      "Unofficial fan note. Images: Rockstar Games.",
    ],
    sources: [
      {
        label: "Rockstar Newswire",
        href: "https://www.rockstargames.com/newswire/article/o39o87a435a25a/grand-theft-auto-vi-the-festival",
      },
      {
        label: "Rockstar Games",
        href: "https://www.rockstargames.com/VI/gtavi-thefestival",
      },
    ],
  },
  {
    id: 16,
    slug: "gta-vi-preload-now",
    title: "Pre-Load Grand Theft Auto VI Now",
    image: "/images/official/news/preload-now.webp",
    imageAlt:
      "Official artwork of Jason and Lucia on a balcony, with the Grand Theft Auto logo and the date November 19, 2026.",
    summary:
      "Pre-loading is available for digital pre-orders. A code-in-box copy can be activated and pre-loaded as soon as the code arrives.",
    date: "2026-11-10",
    category: "Official News",
    paragraphs: [
      "Rockstar says pre-loading is now available for everyone who has pre-ordered Grand Theft Auto VI digitally. Players who pre-ordered the code-in-box version can activate their code and begin pre-loading as soon as it is received.",
      "The same post points to a new video featuring \"Blood in Your Eyes\" by Tove Lo, from Grand Theft Auto VI: The Album.",
    ],
    sources: [preloadNowSource],
  },
  {
    id: 15,
    slug: "gta-vi-launch-gallery",
    title: "Rockstar Opens the Launch Gallery",
    image: "/images/official/news/launch-gallery.webp",
    imageAlt:
      "Jason and Lucia in a convertible at night, neon on the windshield, each holding a handgun. Official Launch Gallery artwork.",
    summary:
      "Rockstar published new screenshots of Vice City and beyond on the official Grand Theft Auto VI site.",
    date: "2026-11-05",
    category: "Screenshots",
    paragraphs: [
      "The November 5 Newswire says the Launch Gallery is a collection of new screenshots on the official site, at rockstargames.com/VI/launch-gallery.",
    ],
    sources: [launchGallerySource],
  },
  {
    id: 14,
    slug: "gta-vi-preload-begins-november-10",
    title: "Pre-Load Begins on November 10",
    image: "/images/official/news/preload-november-10.webp",
    imageAlt:
      "Vice City in the daytime, with boats, a beach resort, a highway, and the skyline. Official Rockstar artwork.",
    summary:
      "Digital pre-load starts November 10. PlayStation 5 begins at midnight local time. Xbox Series X|S begins at 12 a.m. GMT. The file needs up to 212 GB.",
    date: "2026-11-03",
    category: "Official News",
    paragraphs: [
      "On PlayStation 5, digital pre-loading begins Tuesday, November 10 at midnight local time. On Xbox Series X|S, pre-loading begins globally on Tuesday, November 10 at 12 a.m. GMT. Code-in-box versions should be available from retailers beginning November 12.",
      "Rockstar says the pre-load file will require up to 212 GB depending on the device.",
    ],
    sources: [preloadWindowSource],
  },
  {
    id: 13,
    slug: "gta-vi-original-score-justice",
    title: "Original Score by Justice",
    image: "/images/official/news/original-score-justice.webp",
    imageAlt:
      "Official artwork: the VI logo under the words Original Score by Justice.",
    summary: scoreSummary,
    date: "2026-10-29",
    category: "Music",
    paragraphs: [
      "Rockstar calls it an adaptive score, tuned to how the player moves through Vice City and Leonida. \"Flower in a Hurricane\" features Tame Impala, SZA, and King Gizzard & The Lizard Wizard, and is the piece from the launch trailer. \"Pusher,\" featuring Gesaffelstein, is the new single.",
    ],
    sources: [scoreSource],
  },
  {
    id: 12,
    slug: "gta-vi-rockstar-store-collection",
    title: "GTA VI Collection at the Rockstar Store",
    image: "/images/official/news/rockstar-store.webp",
    imageAlt:
      "Official photo of Grand Theft Auto VI apparel and collectibles, including shirts, hats, totes, and stickers.",
    summary:
      "Rockstar opened the Grand Theft Auto VI Collection at the Rockstar Store: apparel and collectibles inspired by the game.",
    date: "2026-10-08",
    category: "Official News",
    paragraphs: [
      "The October 8 Newswire presents Goodtime State tees, stretch-fitted caps, a chrome keychain, a Vice City money clip, a Vice City Zippo lighter, canvas totes, and vinyl stickers. They are sold at the Rockstar Store, separate from the game.",
    ],
    sources: [storeSource],
  },
  {
    id: 11,
    slug: "gta-vi-radio-stations",
    title: "Rockstar Names Six Radio Stations",
    image: "/images/official/news/radio-stations.webp",
    imageAlt:
      "Vehicles on a Leonida highway with the Vice City skyline behind them. Official Rockstar artwork for the radio stations post.",
    summary:
      "Rockstar named Cocoteo FM, Back Country Radio, AfroBank FM, The Chamber 106.6, Flash FM, and Dirty South Classics, plus on-demand podcasts.",
    date: "2026-10-08",
    category: "Music",
    paragraphs: [
      "The October 8 Newswire says radio and podcasts can be heard in vehicles and on foot, through headphones or earbuds connected to the characters' phones. The six stations are the first look published that day.",
    ],
    sources: [radioNewswire],
  },
  {
    id: 10,
    slug: "goodtime-state-vice-city-collection",
    title: "The Goodtime State Collector's Box",
    image: "/images/official/news/goodtime-state-box.webp",
    imageAlt:
      "Official artwork for The Goodtime State – Vice City Collection, including Macca the Gator, a flamingo, and Chunkee the Manatee.",
    summary: goodtimeLine,
    date: "2026-09-24",
    category: "Official News",
    paragraphs: [
      "Rockstar lists a 6-inch Macca the Gator figure with a stash compartment, matte black GTAVI Oakley Frogskins, a New Era 9FORTY hat, a Macca magnetic mirror, a Vice City swizzle spoon, a Vice City razor blade keychain, a Leonida Keys crossbody bag, a Chunkee the Manatee shot glass, a Leonida Keys enamel pin set, stickers, and a double-sided Leonida poster. The post says the game is sold separately.",
    ],
    sources: [goodtimeSource],
  },
  {
    id: 9,
    slug: "gta-vi-the-album",
    title: "Grand Theft Auto VI: The Album",
    image: "/images/official/news/the-album.webp",
    imageAlt:
      "Official album art: Jason and Lucia leaning on a vehicle, with palm trees and the Vice City skyline at sunset.",
    summary: albumSummary,
    date: "2026-09-17",
    category: "Music",
    paragraphs: [
      `The first six singles are ${albumSingles.join("; ")}.`,
    ],
    sources: [albumSource],
  },
  {
    id: 8,
    slug: "gta-vi-edition-vehicles",
    title: "Rockstar Names the Edition Vehicles",
    image: "/images/official/editions/ultimate_edition_grotti_cheetah_01.webp",
    imageAlt: "The '95 Grotti Cheetah from the Ultimate Edition (official Rockstar image)",
    summary:
      "The Ultimate Edition names the '95 Grotti Cheetah, Vapid Ganado, Dinka Enduro, Crest Kayak, Shitzu Squalo, and '67 Vapid Dominator Buggy. The Vintage Vice City Pack adds the '55 Vapid Stanier.",
    date: "2026-06-25",
    category: "Official News",
  },
  {
    id: 7,
    slug: "gta-vi-pre-orders",
    title: "Rockstar Opens GTA VI Pre-Orders",
    image: "/images/official/news/announcement.webp",
    imageAlt: keyArtAlt,
    summary:
      "On June 24, 2026, Take-Two announced pre-orders opening June 25 at midnight local time. Standard is $79.99 and the Ultimate Edition is $99.99 (US). Pre-load was first set for November 12; on November 3 Rockstar moved it to November 10.",
    date: "2026-06-24",
    category: "Official News",
    sourceName: "Take-Two Interactive",
    sources: [
      {
        label: "Take-Two",
        href: "https://taketwointeractivesoftwareinc.gcs-web.com/news-releases/news-release-details/rockstar-games-announces-pre-orders-grand-theft-auto-vi/",
      },
      {
        label: "Rockstar Support",
        href: "https://support.rockstargames.com/articles/7nPqOA2uCbpEQHXx7KVrYd/grand-theft-auto-vi-pre-load-faq",
      },
    ],
  },
  {
    id: 6,
    slug: "gta-vi-launch-date",
    title: "GTA VI Launches November 19, 2026",
    image: "/images/official/news/launch-date-november-19.webp",
    imageAlt: "The Grand Theft Auto VI logo from Rockstar's launch date announcement.",
    summary:
      "The launch trailer (Oct 15, 2026) restates the November 19, 2026 release on PS5 and Xbox Series X|S, set by Rockstar on November 6, 2025.",
    date: "2025-11-06",
    category: "Official News",
    sources: [
      {
        label: "Rockstar Newswire",
        href: "https://www.rockstargames.com/newswire/article/ak3ak31a49a221/grand-theft-auto-vi-is-now-set-to-launch-november-19-2026",
      },
      {
        label: "Launch trailer",
        href: "https://www.rockstargames.com/VI/launch-trailer",
      },
    ],
  },
  {
    id: 5,
    slug: "gta-vi-launch-trailer",
    title: "Rockstar Releases the GTA VI Launch Trailer",
    image: "/images/official/news/launch-trailer.webp",
    imageAlt: keyArtAlt,
    summary:
      "The launch trailer debuts 'Flower in a Hurricane' by Justice (composers of the original score) feat. Tame Impala, SZA, and King Gizzard & The Lizard Wizard.",
    date: "2026-10-15",
    category: "Official News",
  },
  {
    id: 4,
    slug: "gta-vi-extended-look",
    title: "Rockstar Releases an Extended Look at GTA VI",
    image: "/images/official/videos/tJbzMqJGH4k.webp",
    imageAlt: "The official thumbnail of Grand Theft Auto VI: An Extended Look.",
    summary:
      "A 26-minute extended look, captured on PlayStation 5, shows more of Jason, Lucia, Vice City, and Leonida.",
    date: "2026-08-27",
    category: "Official News",
    paragraphs: [characterSwitching, relationshipSystem],
    points: [...gameplaySystems],
    sources: [
      ...switchingSources,
      ignBigInterview,
      ignStepForward,
      edgeViaVice,
    ],
  },
  {
    id: 1,
    slug: "rockstar-releases-trailer-2",
    title: "Rockstar Releases GTA VI Trailer 2",
    image: "/images/official/videos/VQRLujxTm3c.webp",
    imageAlt: "The official thumbnail of Grand Theft Auto VI Trailer 2.",
    summary:
      "Rockstar Games has officially released the second Grand Theft Auto VI trailer showcasing Leonida, Jason, Lucia and new gameplay.",
    date: "2025-05-06",
    category: "Official News",
  },
  {
    id: 2,
    slug: "official-screenshots",
    title: "New Official Screenshots Released",
    image: "/images/official/media/screenshots-places-vice-city-vice-city-01.webp",
    imageAlt: "Vice City in official Rockstar screenshot 01.",
    summary:
      "Rockstar Games published a large collection of official GTA VI screenshots showcasing characters, vehicles, locations and life across Leonida.",
    date: "2025-05-06",
    category: "Screenshots",
  },
  {
    id: 3,
    slug: "rockstar-website-update",
    title: "Rockstar Updates GTA VI Website",
    image: "/images/official/media/screenshots-people-jason-and-lucia-jason-and-lucia-01.webp",
    imageAlt: "Jason and Lucia in official Rockstar screenshot 01.",
    summary:
      "The official GTA VI website has been expanded with dedicated pages covering characters, locations, businesses and additional official information.",
    date: "2025-05-06",
    category: "Official Website",
  },
].sort(
  (a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
);