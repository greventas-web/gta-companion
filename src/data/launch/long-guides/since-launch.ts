import type { LongGuide } from "./types";

/**
 * Post-launch status as of December 3, 2026, with an early-December
 * section added December 6, the December 8 update section added December 8,
 * and a December 9 section added December 10 (Al Jazeera/Reuters, The National,
 * Anadolu and Rudaw on the Iraq ban; Kotaku, IGN and The Verge on the online report)
 * (Rockstar Support, VICE and GTA Playbook on the update; Rockstar and The Game Awards posts on X,
 * GamesRadar+, Polygon and Game Rant on the BnF archive).
 * Facts are from pages read that day: Take-Two's November 20 release,
 * the PlayStation Blog post of November 23, Polygon and VICE on the
 * November 23 patch, Rockstar Support's Title Update 930.087.001 notes,
 * VICE's November 30 report, and the Metacritic page.
 */
export const sinceLaunchGuide: LongGuide = {
  slug: "since-launch",
  path: "/guides/since-launch",
  title: "GTA 6 Since Launch: Sales, Patches, and What Is Still Unannounced",
  heading: "Three weeks after launch",
  description:
    "What is confirmed about GTA 6 since November 19, 2026: Take-Two's day-one sales, Sony's PlayStation figures, the three patches, and the PC and online dates Rockstar has not given. Unofficial.",
  keywords: [
    "GTA 6 patch notes",
    "GTA 6 update",
    "GTA 6 sales",
    "GTA 6 Title Update 930.087.001",
    "GTA 6 update 1.003",
    "GTA 6 online",
    "GTA 6 PC release",
    "GTA 6 Metacritic",
  ],
  updated: "2026-12-10",
  image: "/images/footage/locations/hamlet.webp",
  imageAlt: "The Hamlet Police Department building behind a chain-link fence, with a red car in front",
  kind: "guide",
  intro: [
    "Grand Theft Auto VI came out on November 19, 2026 for PlayStation 5 and Xbox Series X|S. Three weeks in, Rockstar has shipped three bug-fix updates and has not announced a new mission, a new mode, a PC version, or an online mode.",
    "This page is the status as of December 3, 2026, with the first week of December added on December 6 and the December 8 update added on December 8. Figures are attributed to the company that published them. Where a number comes from a dataminer rather than Rockstar, it is marked. Nothing here describes how the story ends.",
  ],
  facts: [
    { label: "Out since", value: "November 19, 2026" },
    { label: "Day-one sales", value: "$3.79 billion, Take-Two estimate" },
    { label: "Latest update", value: "December 8, 2026" },
    { label: "PS5 version reported", value: "1.003.001" },
    { label: "New modes in the notes", value: "None" },
    { label: "PC and online", value: "No date from Rockstar" },
  ],
  sections: [
    {
      id: "sales",
      heading: "What Take-Two said about day one",
      paragraphs: [
        "On November 20, 2026, Take-Two said Grand Theft Auto VI day-one retail sales reached $3.79 billion. The footnote says that figure is a company estimate through the end of November 19, worldwide. Take-Two called it a record for entertainment across any medium and the biggest entertainment launch in history. That is the company's claim, printed in its own release.",
        "The same release says the game sold 32.5 million units before release, which Take-Two called a record across all platforms, and that it had a score of 99 on Metacritic. Sam Houser, president and founder of Rockstar Games, said the studio was humbled by the response from players. The game is sold on the PlayStation Store, the Microsoft Store, the Rockstar Games Store, and other retailers. Take-Two also restated the ESRB rating: M for Mature.",
        "In the same release, Take-Two says Grand Theft Auto V has sold-in nearly 235 million units. That is a lifetime figure for the previous game, not a GTA 6 number, and it is the comparison the company chose to print.",
      ],
    },
    {
      id: "playstation",
      heading: "What Sony reported for the opening weekend",
      paragraphs: [
        "On November 23, PlayStation Blog said Grand Theft Auto VI was the biggest game launch in PlayStation history, across three decades and five console generations. The post, by Sony content communications manager Tim Turi, gives figures from Sony Interactive Entertainment's own data for November 19 through November 22, 2026.",
        "More than 39 million unique players had started the game on PlayStation 5 in that window. Together they logged 683 million hours, which Sony averages to 17.4 hours per player. Sony says the game set a record for the highest number of concurrent players of any game on PlayStation, ahead of earlier records for multiplayer, free-to-play, and single-player titles. Sony did not publish the peak number itself.",
        "Sony also says the launch day brought the largest number of newly connected PS5 consoles on a single day since the console launched, outside end-of-year holidays, and that Grand Theft Auto VI was the first game played on 70 percent of new PS5 consoles since the game came out. The post mentions two limited-edition DualSense controllers inspired by Vice City, and it refers to Grand Theft Auto VI: The Festival in Miami as an event that had already taken place that weekend. It does not list a set or a ticket count.",
        "Do not add the 32.5 million and the 39 million together. Take-Two's 32.5 million is units sold before release, on every platform, through the end of November 19. Sony's 39 million is unique PlayStation 5 players from November 19 through November 22. One copy can be played by more than one account, and Xbox is not in Sony's count. Microsoft had not published a matching Xbox figure in the posts we read.",
      ],
    },
    {
      id: "critics",
      heading: "The critic score, checked on December 3",
      paragraphs: [
        "Take-Two's November 20 release already cited a 99 on Metacritic. We opened the Metacritic page for Grand Theft Auto VI again on December 3, 2026. It still showed a Metascore of 99, labeled universal acclaim, from 157 critic reviews, with every one of those reviews counted as positive. The platforms listed were PlayStation 5 and Xbox Series X, and the release date listed was November 19, 2026.",
        "The same page showed a user score of 6.0 from 121,059 ratings, which Metacritic labeled mixed or average. User totals move every day, so treat 6.0 and 121,059 as the numbers on the page that afternoon, not as a permanent score. We are not reprinting individual user reviews.",
      ],
    },
    {
      id: "patch-one",
      heading: "The first patch, November 23",
      paragraphs: [
        "An update landed the same day as Sony's post. The version on PlayStation 5 is 01.002.002. The Xbox Series X|S version is reported as 1.0.2.2. The download is reported at 603.8 MB on PS5 and 1.6 GB on Xbox, and that it rolled out in stages through November 23 rather than to every console at once.",
        "Rockstar's notes list seven fixes. The game was crashing. Weather could sit unchanged for a long time. Autosave was not saving properly. Phone calls were failing to trigger, including calls that move the story on or unlock a mission. Players could get stuck with a wanted level they could not lose. The deadlift bar in the gym could not be used. Partners were not handing over bags that players needed in order to sell them to a fence.",
        "Two limits in the notes are still unclear. Rockstar did not name the characters or missions whose calls had failed, and the notes do not say whether a missed call arrives on its own after you install the update and load the save. If a story call is what you are waiting on, install the update before you assume the mission is gone.",
      ],
    },
    {
      id: "patch-two",
      heading: "Title Update 930.087.001, November 30",
      paragraphs: [
        "Rockstar Support published GTAVI Title Update 930.087.001 Notes for PlayStation 5 and Xbox Series X|S, last updated November 30, 2026. PlayStation is reported to show the same update as version 1.003.000. The support article itself uses the 930.087.001 title and does not print a download size.",
        "The download is reported at 1.178 GB on PS5 and 2.34 GB on Xbox Series X|S, and that the PS5 copy rolled out in three waves, reaching everyone by 8 a.m. PT / 11 a.m. ET on November 30. Those size and wave times are attributed to a dataminer, not to a line in Rockstar's notes. Treat those figures as reported, not as an official file size.",
        "The notes are fixes. They do not add a mission, a vehicle, a radio station, or a mode. The headline group says Rockstar fixed a significant number of issues across all chapters that were blocking progress, optional missions that could get stuck, and story missions that were not available. One mission can show up twice and then refuse to finish. Rockstar's notes call that mission Fully Catered, and they say rebooting the game after the update clears it. VICE's report of the same note used the name Catering Truck. Use Fully Catered when you are matching the support article.",
        "Other progress fixes named in the notes: after the Chapter 3 mission Missing Tourists, some players could not switch characters, and that is fixed. The map blip for It's a Date could disappear. Jason could lose the bag that holds Lucia's clothes. The notes name the missions only as the place the bug showed up. They do not describe what those missions ask you to do, and neither do we.",
        "The same headline list covers weather that stayed stuck or changed very quickly, a Chapter 2 clock that stopped, black screens, a significant number of crashes, audio that was missing or out of sync, and an 'unable to autosave' warning that appeared when it should not. On Xbox Series X and Series S, the frame rate could be wrong after you resumed the game. Players could get stuck in a first-person view after using the phone. That is a bug fix, not a new camera mode. GPS could call a turn too early, send you to the wrong place, or hide the direction line on the minimap. Some Ultimate Edition stock was missing from in-game stores and businesses. Some tiles on the in-game store menu did not draw. The reduced-vehicle-damage setting could still wreck cars in a way that did not match the setting. Interest on BuckMe balances could be blocked. Collision and map-boundary problems are in the list as well.",
      ],
    },
    {
      id: "in-play",
      heading: "What the November 30 notes change while you play",
      paragraphs: [
        "A few lines change what you do on the map. Rockstar fixed impound lots whose alarms did not sound when you opened them. Stealing a car back was already a wanted-level job. After this update the alarm is supposed to sound as well. Scooter Bros retrieval is not mentioned, so that fee is unchanged by the notes. Wanted levels could be applied with no witness, or rise and fall when they should not, and breaking alarms and CCTV was not working.",
        "Stores and activities were in the same pass. Clerks could be missing, a robbed store could stay closed too long or never close, Pay 'n' Sprays could be unavailable, some weapons could not be bought, and owned clothes could vanish from the wardrobe. Stunt jumps could fail to count, which blocked the reward for finishing all of them. You could run out of oxygen in scuba gear, fall off the boat while fishing, or get bad aim in pool and mini-golf. One mission left the player with unlimited Zombix. The notes name the fix and do not say what Zombix is, so this page does not invent a description.",
        "Partners could block or force a character swap, skip combat, or refuse cover. NPCs could freeze, ignore a robbery, or leave a bar empty. Players could get stuck in stores and elevators, lose the phone, or see every mission blip wiped off the map. Vehicles could fall through the ground or pop in at the wrong detail. The support article is the full set. This page is the part that changes a plan: install the update, reboot if Fully Catered is doubled, and do not treat a silent impound alarm as a feature.",
      ],
    },
    {
      id: "december",
      heading: "Early December: an archive, an album and a Game Awards slot",
      paragraphs: [
        "There was no third patch in the first week of December. As of December 6, 2026, Rockstar Support had posted nothing newer than the November 30 notes. That changed on December 8, covered below.",
        "On December 3, Rockstar handed France's national library, the Bibliothèque nationale de France, a copy of the game plus sketches, working versions and other development material that had never been shown in public. Researchers can use the digital archive from early 2027. The same day, Rockstar added Vice City Manatees gear, the I Heart VC Collection and the Baddie Tee to its online store.",
        "On December 4, Rockstar reposted two music announcements. The Game Awards will stage a one-night live performance of the music of Grand Theft Auto VI on Thursday, December 10 at 7:30 p.m. ET, which is 02:30 on Friday in Vilnius. CircoLoco Records will release Vice City Dreamin', an album of tracks from its in-game radio station, in March 2027. GTA VI also moved on to Round 2 of the fan-voted Players' Voice award.",
      ],
    },
    {
      id: "december-8-update",
      heading: "December 8: a third update for story blockers and autosaves",
      image: {
        src: "/images/house/news-drive.webp",
        alt: "A palm-lined ocean drive at night, in the site's house art style",
        caption: "House art, not a new screenshot. The December 8 download is a bug fix. It does not add a place, a car or a mode.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        "On December 8, 2026 Rockstar Support posted that a new Title Update was available for PlayStation 5 and Xbox Series X|S. PS5 shows it as 1.003.001 and Xbox as 1.0.3.1. VICE and GTA Playbook put the download at about 600 MB on PS5 and about 1.8 GB on Xbox. Rockstar keeps one running notes article headed Title Update 930.087.001, with a section per date, so GamesRadar+ uses that title for this build too.",
        "The update unblocks three story missions that could stop your progress, including Fully Catered, which could appear twice in the list and crash the game on completion. It also improves autosave reliability, fixes a heat haze effect, stops character models merging or disappearing, and fixes getting stuck in Joey's Mod Shop. Wanted Levels being applied incorrectly and visual pop-in are fixed as well. Nothing in the notes adds a mission, a mode or a PC date.",
        "On December 7, Rockstar said GTA VI reached the final round of the fan-voted Players' Voice award at The Game Awards, with voting open until Wednesday, December 9 at 9 p.m. ET. The show is on Thursday, December 10 at 7:30 p.m. ET.",
      ],
    },
    {
      id: "december-9",
      heading: "December 9: a ban in Iraq and an online mode report",
      paragraphs: [
        "On December 9, 2026 Iraq's Communications and Media Commission banned Grand Theft Auto VI, citing violence and content it says goes against public morals. Businesses that keep selling or distributing the game face fines of 30 million Iraqi dinars, about $20,000, per violation, according to Al Jazeera and Reuters, The National, Anadolu Agency and Rudaw.",
        "The same day Kotaku reported, citing unnamed sources, that a GTA 6 online mode is still in development and likely won't arrive until summer 2027 or later, possibly as a beta. Rockstar did not reply to Kotaku and has not announced an online mode, so treat it as a report, not a date.",
        "There was no new update after December 8. As of the morning of December 10 in Europe, Rockstar Support's newest post was still the December 8 Title Update.",
      ],
    },
    {
      id: "not-announced",
      heading: "What Rockstar has not announced",
      paragraphs: [
        "As of December 10, 2026, the official posts we read still describe a single-player game on PlayStation 5 and Xbox Series X|S. None of the three patch notes adds co-op or an online mode, and none names a PC date. Reports and analyst comments that point at 2027, including Kotaku's December 9 report of summer 2027 or later for an online mode, are not a Rockstar date. A date that circulated on social video for an online launch on December 3 did not come with a Rockstar announcement, and nothing launched that day.",
        "If you are stuck on a story call, install the November 23 update and load again, knowing Rockstar has not said the missing call will place itself. If Fully Catered is on the map twice, install the December 8 update. The November 30 notes only printed a restart workaround. If Ultimate Edition items are missing from a store, the same update is the one that lists that fix.",
      ],
      unconfirmed:
        "No PC release date and no GTA 6 online date have been announced by Rockstar or Take-Two. Download sizes for the November 30 update are from a dataminer, not from Rockstar's notes. Sony has not published the concurrent-player peak, and we did not find an Xbox player-count post to set beside Sony's.",
    },
  ],
  faqs: [
    {
      question: "What is the latest GTA 6 update?",
      answer:
        "The December 8, 2026 update for PlayStation 5 and Xbox Series X|S, shown as 1.003.001 on PS5 and 1.0.3.1 on Xbox, in the same Rockstar Support notes article as the November 30 update (headed Title Update 930.087.001). The notes are bug fixes.",
    },
    {
      question: "Did the November 30 or December 8 update add missions or online play?",
      answer: "No. The published notes for both are fixes. They do not add a mission, a vehicle, or an online mode.",
    },
    {
      question: "How many copies did GTA 6 sell?",
      answer:
        "Take-Two said 32.5 million units sold before release, and $3.79 billion in day-one retail sales, from company estimates through the end of November 19, 2026. Sony's 39 million is a different count: unique PS5 players from November 19 through November 22.",
    },
    {
      question: "Is GTA 6 on PC?",
      answer: "Not as of December 10, 2026. Rockstar has not announced a PC version or a date.",
    },
    {
      question: "Why do some sites say Catering Truck?",
      answer:
        "Rockstar's support notes name the mission that can appear twice as Fully Catered. A November 30 report called it Catering Truck. The reboot step is the same either way: install the update, then close the game and open it again.",
    },
  ],
  related: [
    { href: "/news/gta-vi-online-mode-report-summer-2027", title: "Online mode report", kind: "news" },
    { href: "/news/gta-vi-banned-in-iraq", title: "Iraq bans GTA VI", kind: "news" },
    { href: "/news/gta-vi-update-1-003-001", title: "December 8 update", kind: "news" },
    { href: "/news/gta-vi-players-voice-final-round-and-blimp", title: "Players' Voice final round", kind: "news" },
    { href: "/news/gta-vi-title-update-930", title: "November 30 patch notes", kind: "news" },
    { href: "/news/gta-vi-national-library-of-france-archive", title: "GTA VI archive in France", kind: "news" },
    { href: "/news/gta-vi-game-awards-music-and-new-album", title: "Game Awards music slot", kind: "news" },
    { href: "/news/gta-vi-day-one-sales", title: "Day-one sales", kind: "news" },
    { href: "/news/gta-vi-playstation-launch-figures", title: "PlayStation launch figures", kind: "news" },
    { href: "/guides/editions-price-and-pc", title: "Editions, price, and PC", kind: "guide" },
    { href: "/guides/best-cars-to-steal#impound", title: "Impounded cars", kind: "vehicle" },
    { href: "/wanted-system", title: "Wanted level", kind: "activity" },
  ],
  replaces: [],
  sources: [
    { label: "Al Jazeera with Reuters, Iraq bans GTA VI (Dec 10, 2026)", href: "https://www.aljazeera.com/news/2026/12/10/iraq-bans-grand-theft-auto-vi" },
    { label: "The National, Iraq bans GTA 6 (Dec 9, 2026)", href: "https://www.thenationalnews.com/news/mena/2026/12/09/iraq-bans-gta-6-and-threatens-30-million-dinar-fines-for-sellers/" },
    { label: "Kotaku, GTA 6 online mode report (Dec 9, 2026)", href: "https://kotaku.com/sources-grand-theft-auto-6s-multiplayer-mode-might-not-arrive-until-summer-2027-or-later-2001006683" },
    { label: "Rockstar Support on X, new Title Update (Dec 8, 2026)", href: "https://x.com/RockstarSupport/status/2130346176981402105" },
    { label: "VICE, update 1.003.001 (Dec 8, 2026)", href: "https://www.vice.com/en/article/gta-6-update-1-003-001-patch-notes/" },
    { label: "GTA Playbook, update 1.003.001 (Dec 8, 2026)", href: "https://gtaplaybook.com/news/gta-6-update-1-003-001-patch-notes/" },
    { label: "Rockstar Games on X, Players' Voice final round (Dec 7, 2026)", href: "https://x.com/RockstarGames/status/2130034971037364673" },
    { label: "Rockstar Games on X, Rockstar Store additions (Dec 3, 2026)", href: "https://x.com/RockstarGames/status/2128539837795828059" },
    { label: "The Game Awards on X, The Music of GTA VI (Dec 4, 2026)", href: "https://x.com/thegameawards/status/2128855367950147999" },
    { label: "CircoLoco Records on X, Vice City Dreamin' (Dec 4, 2026)", href: "https://x.com/CircolocoRecs/status/2128866921428726064" },
    { label: "Polygon, GTA 6 preserved at the BnF (Dec 5, 2026)", href: "https://www.polygon.com/gta-6-national-library-of-france-archive/" },
    {
      label: "GamesRadar+, National Library of France archive (Dec 4, 2026)",
      href: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-development-archives-will-be-preserved-at-the-national-library-of-france-alongside-historic-artifacts-from-the-most-famous-artists-of-all-time/",
    },
    {
      label: "Take-Two, day-one retail sales (Nov 20, 2026)",
      href: "https://taketwointeractivesoftwareinc.gcs-web.com/news-releases/news-release-details/grand-theft-auto-vi-shatters-entertainment-box-office-records/",
    },
    {
      label: "PlayStation Blog (Nov 23, 2026)",
      href: "https://blog.playstation.com/2026/11/23/thank-you-for-making-grand-theft-auto-vi-the-biggest-launch-in-playstation-history/",
    },
    {
      label: "Metacritic, Grand Theft Auto VI",
      href: "https://www.metacritic.com/game/grand-theft-auto-vi/",
    },
    {
      label: "Polygon, update 01.002.002",
      href: "https://www.polygon.com/gta-6-update-today-ver-01002002-where-is-ps5-xbox-download-size-patch-notes/",
    },
    {
      label: "VICE, November 23 phone-call fix",
      href: "https://www.vice.com/en/article/gta-6-patch-notes-update-phone-call-fix/",
    },
    {
      label: "Rockstar Support, Title Update 930.087.001",
      href: "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s",
    },
    {
      label: "VICE, update 1.003.000",
      href: "https://www.vice.com/en/article/gta-6-update-1-003-000-patch-notes/",
    },
    {
      label: "Rockstar Games, out now",
      href: "https://www.rockstargames.com/VI/out-now",
    },
  ],
};
