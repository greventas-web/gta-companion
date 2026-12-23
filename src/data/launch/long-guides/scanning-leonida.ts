import type { LongGuide } from "./types";

export const scanningLeonidaGuide: LongGuide = {
  slug: "scanning-leonida",
  path: "/guides/scanning-leonida",
  title: "GTA 6 WAiNK: Scanning Cars, Landmarks, and Magazines",
  heading: "Scanning Leonida: cars, landmarks, and magazines",
  description:
    "What the GTA 6 WAiNK camera does: car scans, the 100 landmark locations, style magazines, and the 200 vehicles the checklist wants. Unofficial.",
  keywords: ["GTA 6 WAiNK", "GTA 6 scan car", "GTA 6 WAiNK locations"],
  updated: "2026-12-17",
  image: "/images/official/media/screenshots-people-jason-duval-jason-duval-02.webp",
  imageAlt: "Jason Duval. Image: Rockstar Games",
  kind: "guide",
  intro: [
    "WAiNK is the camera on the phone, and it is three different lists that people treat as one. A car scan tells you whether a vehicle is worth stealing. A location scan ticks a landmark, a sculpture, a curiosity, or a No Flusher tag. A magazine scan unlocks a look at the salon. Mixing them up is how a finished car log still leaves the location trophy empty.",
    "Hold Up on the D-pad to open the camera straight away. Press Up to open the phone, and Circle or B to put it away. The world does not pause while the phone is out. Guides disagree on whether the app is there from the first minute or arrives during Unwanted Attention, when Cal has Jason scan the Phoenix, so we place it as early Chapter 1.",
    "The [phone guide](/guides/phone-and-apps) is the rest of the apps. This page is only the camera. The [100% guide](/guides/100-percent-completion) is where the three scan rows sit next to cards and flamingos.",
  ],
  facts: [
    { label: "Open the camera", value: "Hold D-pad Up" },
    { label: "Locations", value: "100 for the trophy and the checklist" },
    { label: "Cars", value: "200 base models" },
    { label: "Magazines", value: "Discovered Styles, a separate list" },
  ],
  sections: [
    {
      id: "cars",
      heading: "Scanning a car",
      paragraphs: [
        "Point the camera at a car and press R1 or RB. The scan shows the make and model, whether it is locked, alarmed, or keyless, the tracker (none, standard, or advanced), roughly what it would sell for, and what registering it would cost. That is the fastest way to decide if the car is worth the trouble. Moses will not take anything with a tracker. Mod shops will not touch a tracked car until it is registered.",
        "The checklist wants 200 base models scanned, out of a larger catalog. You do not need every paint. Scan a new shape when you see it, including cars you do not plan to keep. The [best cars to steal guide](/guides/best-cars-to-steal) is the break-in half: hotwire, slim jim, carjack, and the key cloner. The scan is the decision before any of those. A locked, advanced-tracker car in Chapter 1 is a note, not a project.",
      ],
      table: {
        caption: "What a car scan shows",
        head: ["Line", "Why it matters"],
        rows: [
          ["Make and model", "Whether you have scanned this base model"],
          ["Locked, alarmed, or keyless", "Which tool opens it"],
          ["Tracker: none, standard, advanced", "Moses refuses a tracker"],
          ["Sell value", "A rough price, not a promise"],
          ["Registration cost", "What a mod shop needs before it will work"],
        ],
      },
    },
    {
      id: "places",
      heading: "The 100 locations",
      paragraphs: [
        "The 100 WAiNK locations are landmarks, sculptures, curiosities, and No Flusher tags. They are tracked under Progress, then Collections. One hundred of them is both a trophy and the checklist row. There is no partial the way card sets have a partial. Hold the camera on the object until it scans. Walking past is not enough.",
        "Style magazines also show a WAiNK prompt, and those do not write this list. They unlock hairstyles and, for Lucia, makeup, under Discovered Styles. That row is 70 of 79 on the checklist, and the [clothing guide](/guides/clothing-hair-tattoos) is the salon half. Scan the magazine, then go to a salon if you want the look. Do not expect the magazine to move the landmark counter.",
      ],
    },
    {
      id: "tags",
      heading: "No Flusher tags and other prompts",
      paragraphs: [
        "No Flusher tags are part of the location set, and one of them starts a quest. The Final Flush begins on a #NOFLUSHERS poster in the men's room on Corsair Key. Scan it, reply TRUTH, and see Dr. Merle's quests through for a permanent stamina boost. The steps after the poster are on the [permanent stat upgrades guide](/guides/permanent-stat-upgrades) and the Easter eggs page. The scan itself is the same camera.",
        "Our map has a WAiNK layer for the spots we have placed. A community pin can sit a few metres off. If the camera will not lock, look at the object the in-game prompt names, not only at our pin. Anything we cannot place stays off the map.",
      ],
    },
    {
      id: "order",
      heading: "A scanning habit",
      paragraphs: [
        "Every time you steal or even sit in a new model, scan it before you sell it. Two hundred models is a long list, and the cars you drive for the story will not fill it alone. Parked rows in Vice City and the standout cars in the [hidden cars guide](/guides/hidden-cars) are the efficient passes. You still scan the ordinary sedans. Base model means the shape, not the special garage find.",
        "For locations, scan what you walk past indoors and the odd objects outdoors. Do not save them for a single tour unless you enjoy backtracking. One hundred is small next to the stunt list, and it is easy to finish if the camera comes out whenever a prompt appears. The [collectible cards guide](/guides/collectible-cards) is the shelf hunt that often shares those rooms. Scan the room, then check the shelf.",
      ],
      unconfirmed:
        "Not confirmed: the exact minute WAiNK is installed, and a published list of all 100 location names on this page. The car-scan fields, the 100-location trophy, the 200-model row, and the magazine split are the checked parts.",
    },
    {
      id: "not",
      heading: "What a scan is not",
      paragraphs: [
        "Studying an animal uses binoculars and the focus menu, not WAiNK. The [animals guide](/guides/studying-animals) is that log, 100 of 255. Hunting photos for Bret are a different camera moment too. Pointing WAiNK at a deer does not sell the deer and does not study it.",
        "Snapmatic, if you are thinking of the old photo app, is a separate phone item on the [phone hub](/phone). WAiNK is the scanner. Do not spend a session posting pictures and call the location list done. Progress, Collections, is the scoreboard for the 100.",
      ],
      steps: [
        "Hold D-pad Up to open the camera.",
        "Scan every new car with R1 or RB before you decide to keep it.",
        "Scan landmarks, sculptures, curiosities, and No Flusher tags until the location list reads 100.",
        "Scan style magazines for Discovered Styles, and treat that as a different row.",
        "Check Progress, Collections, before you hunt a spot you may already have.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do you open WAiNK?",
      answer: "Hold Up on the D-pad to open the scanner. Press Up to open the phone first if you want the rest of the apps. Circle or B puts it away. The game does not pause.",
    },
    {
      question: "What does a car scan show?",
      answer: "The make, whether it is locked, alarmed, or keyless, the tracker type, a rough sell value, and the cost to register it.",
    },
    {
      question: "How many WAiNK locations are there?",
      answer: "100, and the checklist and the location trophy both want all of them. They are landmarks, sculptures, curiosities, and No Flusher tags.",
    },
    {
      question: "Do magazines count as locations?",
      answer: "No. Magazine scans unlock looks under Discovered Styles. The location list is separate. The checklist wants 70 of 79 styles and 100 locations.",
    },
    {
      question: "How many cars do you need to scan?",
      answer: "200 base models for the checklist. Paint jobs do not add another model.",
    },
  ],
  related: [
    { href: "/guides/phone-and-apps", title: "Phone and apps", line: "The rest of the phone", image: "/images/footage/phone/phone-home.webp", imageAlt: "The GTA 6 phone home screen", kind: "phone" },
    { href: "/collectibles/waink-locations", title: "WAiNK locations", line: "The location catalog", image: "/images/official/media/screenshots-places-grassrivers-grassrivers-01.webp", imageAlt: "The Grassrivers. Image: Rockstar Games", kind: "collectible" },
    { href: "/guides/best-cars-to-steal", title: "Cars to steal", line: "What to do after the scan", image: "/images/official/vehicles/grotti-cheetah-1995-01-2560.webp", imageAlt: "A Grotti Cheetah. Image: Rockstar Games", kind: "vehicle" },
    { href: "/guides/clothing-hair-tattoos", title: "Styles", line: "What a magazine scan unlocks", image: "/images/footage/guides/big-shots-outfit.webp", imageAlt: "An outfit from our gameplay", kind: "clothing" },
    { href: "/guides/100-percent-completion", title: "100% completion", line: "Where the three rows sit", image: "/images/official/frames/flamingo.webp", imageAlt: "Flamingos over a wetland. Image: Rockstar Games", kind: "collectible" },
  ],
  replaces: [],
  sources: [
    { label: "Our phone guide: camera controls, car-scan fields, and the early Chapter 1 timing" },
    { label: "Our 100% guide: 100 locations, 200 base models, magazines as Discovered Styles" },
  ],
};
