import type { LongGuide } from "./types";

export const wantedSystemGuide: LongGuide = {
  slug: "wanted-system",
  path: "/wanted-system",
  title: "GTA 6 Wanted Level: How to Lose the Cops, Heat and Six Stars",
  heading: "Wanted level and how to lose the cops",
  description:
    "How the GTA 6 wanted level works and how to lose the cops: what each star colour means, the red heat area, the icons under your stars, the police scanner, and the escapes that worked in our playthrough. Unofficial.",
  keywords: [
    "GTA 6 wanted level",
    "GTA 6 how to lose cops",
    "GTA 6 how to lose wanted level",
    "GTA 6 heat system",
    "GTA 6 red stars",
    "GTA 6 six stars",
    "GTA 6 heat icons",
    "GTA 6 police scanner",
  ],
  updated: "2026-12-03",
  image: "/images/footage/places/wanted-hamlet-police.webp",
  imageAlt: "Jason driving a red Imponte Phoenix out of the Hamlet Police Department lot with a cruiser behind",
  kind: "activity",
  intro: [
    "Losing the police in GTA 6 is a two-step job. First you break line of sight and get out of the area they are searching. Then you deal with Heat: what the police know about you, shown as small icons under your stars. Skip the second step and the same cops spot you again the moment you drive back in.",
    "We have run from the police a lot in our playthrough, from the first tutorial chase in Hamlet to four-star escapes in Vice City. Here is how the system works and what actually got us away.",
  ],
  facts: [
    { label: "Stars", value: "Up to 6" },
    { label: "Step 1", value: "Break line of sight, leave the search area" },
    { label: "Step 2", value: "Clear the icons under your stars" },
    { label: "Red stars", value: "Chase over, but you are still in the heat area" },
    { label: "Long guns", value: "Can't be hidden. Trunk or locker" },
    { label: "Wasted or Busted", value: "You lose the cash you carry" },
  ],
  sections: [
    {
      id: "how-it-starts",
      heading: "How a wanted level starts",
      paragraphs: [
        "Almost every crime gets reported, but it starts with a witness or a cop seeing it. Stars appear in the top right, and the map shows a red search area around the crime. The police look for a suspect inside that area. If you get out of it without being seen, the stars go.",
        "The stars climb with what you do. Breaking into the Port Gellhorn police impound gave us two stars; fighting out of the Kingpin Bowling robbery ended at three; shooting at police and killing officers pushes it higher. The scale goes to six stars. Laura hit six on a Chapter 3 bank job and still got away, but guides report that at six stars the search can stretch across the whole map, so the usual run-and-hide trick takes far longer.",
      ],
    },
    {
      id: "stars",
      heading: "What the star colours mean",
      paragraphs: [
        "The look of the stars tells you what the police know. Reading them is the fastest way to decide whether to run, hide or change your look.",
      ],
      table: {
        head: ["Stars", "What it means", "What to do"],
        rows: [
          ["Hollow (outline)", "A crime was reported, but the police don't know who did it", "Walk away calmly and leave the area before units arrive"],
          ["White", "Police can see you and know who you are", "Break line of sight: corners, tunnels, off-road, buildings"],
          ["Flashing", "They are losing track of you", "Keep going the same way and stay out of sight"],
          ["Grey", "They lost sight of you but are still searching", "Change clothes or car now, while nobody is watching"],
          ["Red", "The chase is over, but you are still inside the red heat area", "Leave the area, or clear your icons before you go back"],
        ],
      },
    },
    {
      id: "heat-icons",
      heading: "Heat icons: what the police know about you",
      paragraphs: [
        "Under the stars sit icons for each thing the police can recognise. In our Port Gellhorn session, Jason pulled into a gas station in the yellow Pegassi Charred Toros he had just stolen, and the game showed the police actively looking with three icons lit: his vehicle, his appearance and his outfit. Each one is a separate problem to fix.",
      ],
      table: {
        head: ["Icon", "How to clear it"],
        rows: [
          ["Vehicle", "Swap cars, or respray it at a Pay 'n' Spray once the chase is over"],
          ["Outfit", "Change clothes at a store, your safehouse wardrobe, or from outfits saved in your car's trunk"],
          ["Appearance", "Put on or take off a hat or glasses from the item wheel, or get a haircut"],
          ["Visible weapon", "Holster a handgun. Long guns can't be hidden: drop them or put them in a trunk"],
          ["Partner", "Split Jason and Lucia up"],
        ],
      },
      bullets: [
        "A mask works if you wear it during the crime and take it off out of sight. Putting one on after the crime only makes you look suspicious.",
        "Leaving the heat area hides the stars and icons but does not erase them. Come back unchanged and the same icons light up again.",
      ],
    },
    {
      id: "lose-the-cops",
      heading: "How to lose the cops, step by step",
      paragraphs: [
        "This is the order that has worked for us from one star up to four.",
      ],
      steps: [
        "If the stars are hollow, leave before the police arrive. Fleeing the scene early often avoids a chase entirely.",
        "In a car, take corners and turns until the cruisers lose sight of you, then use a straight road or highway to open the gap.",
        "Watch the stars start to flash, keep heading out of the search area, and don't get spotted again.",
        "When the stars turn grey or red, change the things the icons show: car, outfit, hat or glasses.",
        "Stay out of the red area until it clears, or go back only once no icon matches you.",
      ],
      image: {
        src: "/images/footage/places/pay-n-spray-hamlet-garage.webp",
        alt: "The red Imponte Phoenix inside the Pay 'n' Spray in Hamlet",
        caption: "The Hamlet Pay 'n' Spray in Unwanted Attention. A respray clears the vehicle icon once the chase is over.",
        width: 1280,
        height: 720,
      },
    },
    {
      id: "what-worked",
      heading: "Escapes that worked in our playthrough",
      paragraphs: [
        "Tunnels are the best tool we found. After a jewelry store job in Chapter 3 Jason had two to three stars and a damaged van. He drove into a tunnel by VC Port, swapped into a Pfister Comet S2 out of sight, and came out in a car the police had not seen. Minutes later he was texting the crew \"Got the thing.\"",
        "Highway ramps work too. At the end of the Chapter 3 mission Dealer's Choice we had four stars downtown. Switching to a different SUV and cutting up and down the highway ramps broke line of sight often enough for the stars to start flashing.",
        "What doesn't work: running errands while hot. With cops nearby the game blocks you at both of the places you would want to go. Lucia got \"You can't visit Moses while the cops are nearby or in pursuit\" at his garage, and on another night \"You can't enter a Pay 'n' Spray when the cops are nearby\". Lose them first, then sell or respray. And don't sit in one car for long at high stars: at four stars Jason stayed in the same car too long, got shot in it and was Wasted.",
      ],
    },
    {
      id: "scanner",
      heading: "The police scanner",
      paragraphs: [
        "In the Chapter 1 mission Unwanted Attention, Cal installs a cop scanner on Jason's phone. You never have to open it. From then on you hear police dispatch during crimes and chases, including when they call out your car or your clothes. Treat it as an early warning: if dispatch names your car, that car is the first thing to ditch.",
      ],
    },
    {
      id: "profile",
      heading: "Criminal profile and getting caught",
      paragraphs: [
        "Jason and Lucia each have a criminal profile with five tiers: Professional, Hardened, Violent, Psycho and Irredeemable. Cleaner jobs push you toward Professional and cruelty pushes you toward Psycho. You can move between the first four, but Irredeemable is permanent, and it changes how civilians and police treat you.",
        "If it goes wrong anyway, being Wasted or Busted costs the cash you are carrying, while money in the bank stays. Your car may also end up in the police impound; the Scooter Bros app gets it back for a fee. That is why we deposit at an ATM before starting anything that might end in a six-star chase.",
        "The November 30 notes also cover the wanted level itself. Rockstar says levels could be applied with no witnesses, or rise and fall when they should not, and that impound alarms were not sounding when a lot was opened. The November 23 update is the one that fixed a wanted level you could not lose at all. Install both before you judge a chase that will not end or a lot that stays quiet.",
      ],
      image: {
        src: "/images/footage/guides/police-impound-hamlet.webp",
        alt: "Jason in the Hamlet police impound lot, with the Police Impound sign on the wall",
        caption: "The Hamlet police impound, where a lost car ends up.",
        width: 1280,
        height: 720,
      },
    },
  ],
  faqs: [
    {
      question: "How do you lose the cops in GTA 6?",
      answer:
        "Break line of sight, leave the red search area on the map, then change whatever the icons under your stars show: car, outfit, hat or glasses, or a visible gun.",
    },
    {
      question: "What do red stars mean in GTA 6?",
      answer: "The chase has stopped, but you are still inside the heat area the police are watching. Leave it, or clear your icons before you go back.",
    },
    {
      question: "How many wanted stars are there in GTA 6?",
      answer: "Up to six. At the top levels the search area can cover most of the map.",
    },
    {
      question: "Why can you hear police radio in GTA 6?",
      answer: "Cal installs a cop scanner on Jason's phone during Unwanted Attention in Chapter 1. It runs in the background.",
    },
  ],
  related: [
    { href: "/guides/clothing-hair-tattoos#outfits", title: "Change clothes", image: "/images/footage/guides/big-shots-outfit.webp", imageAlt: "Jason buying the Big Shots Tactical Gear outfit", kind: "clothing" },
    { href: "/guides/clothing-hair-tattoos#mask", title: "Get a mask", kind: "clothing" },
    { href: "/guides/clothing-hair-tattoos#hair", title: "Haircut and appearance", kind: "clothing" },
    { href: "/guides/best-cars-to-steal#keeping", title: "Car trackers", kind: "vehicle" },
    { href: "/where-to-find/pay-n-spray", title: "Pay 'n' Spray shops", kind: "mod" },
    { href: "/guides/best-cars-to-steal#impound", title: "Get your car back", kind: "vehicle" },
    { href: "/guides/combat-and-weapons#wasted", title: "Wasted and Busted", kind: "activity" },
    { href: "/guides/jason-and-lucia#criminal-profile", title: "Criminal profile", kind: "activity" },
  ],
  replaces: ["lose-wanted", "police-scanner"],
  sources: [
    { label: "Our PS5 playthrough: Unwanted Attention (Part 2), Dealer's Choice, Yasmani's Jewelry Jobs, Port Gellhorn open-world sessions" },
    { label: "Laura's Chapter 3 run: the six-star bank job" },
    { label: "Polygon, how to lower your wanted and heat level", href: "https://www.polygon.com/gta-6-wanted-level-heat-how-to-lower-grand-theft-auto/" },
    { label: "Tech4Gamers, lose the police and clear heat", href: "https://gta.tech4gamers.com/gta-6/guides/lose-the-police/" },
    { label: "GamesRadar+, wanted levels and heat explained", href: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-wanted-levels-heat/" },
    { label: "Madara GTA6 guide, heat icons", href: "https://gta6-madara.com/en/game-system/heat/" },
    { label: "Leonida Streets, police scanner", href: "https://leonidastreets.com/gta-6-police-radio/" },
    {
      label: "Rockstar Support, Title Update 930.087.001",
      href: "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s",
    },
    {
      label: "Polygon, update 01.002.002",
      href: "https://www.polygon.com/gta-6-update-today-ver-01002002-where-is-ps5-xbox-download-size-patch-notes/",
    },
  ],
};
