import type { LongGuide } from "./types";

export const fastestCarsGuide: LongGuide = {
  slug: "fastest-cars",
  path: "/fastest-cars",
  title: "Fastest Cars in GTA 6: Speed Ratings and the Cars We Drove",
  heading: "Fastest cars in GTA 6",
  description:
    "The fastest cars in GTA 6 by the game's own Speed rating, led by the Truffade Thrax (8.7) and Progen Emerus (8.3), plus how the fast cars we actually drove held up in chases. No made-up top speeds. Unofficial.",
  keywords: [
    "GTA 6 fastest cars",
    "GTA 6 fastest car",
    "GTA 6 Truffade Thrax",
    "GTA 6 Progen Emerus",
    "GTA 6 Comet S2",
    "GTA 6 fastest supercar",
    "GTA 6 car speed stats",
    "GTA 6 Carbonizzare",
  ],
  updated: "2026-11-28",
  image: "/images/official/vehicles/grotti-cheetah-1995-01-2560.webp",
  imageAlt: "A Grotti Cheetah parked at Pegassi South Tower. Image: Rockstar Games",
  kind: "vehicle",
  intro: [
    "GTA 6 doesn't show a top speed in mph or km/h anywhere. What it does show is a Speed rating out of 10 for every vehicle, on the vehicle cards under Progress > Vehicles, next to Acceleration, handling and Strength. Every \"fastest car\" list you will find, this one included, is built on that rating.",
    "So this page does two things. First it lists the top of the Speed ratings, using only numbers that at least two published lists agree on. Then it covers the fast cars we have actually driven in our own playthrough, and how they did when it mattered. We have not run timed speed tests yet, and we say so wherever it matters.",
  ],
  facts: [
    { label: "Fastest regular car", value: "Truffade Thrax, Speed 8.7" },
    { label: "Runner-up", value: "Progen Emerus, Speed 8.3" },
    { label: "Fastest muscle car", value: "Bravado Gauntlet Hellfire, Speed 7.8" },
    { label: "Fastest sports car", value: "Pfister Comet S2, Speed 7.7" },
    { label: "Real top speeds", value: "Not shown in the game; we have not timed any yet" },
  ],
  sections: [
    {
      id: "ratings",
      heading: "The top of the Speed ratings",
      paragraphs: [
        "These are stock cars with no upgrades fitted. The Truffade Thrax leads the regular cars at 8.7, ahead of the Progen Emerus at 8.3 and the Pegassi Vitello at 8.2. Earlier lists, ours included, called the Emerus the fastest; that was before the Thrax was added to the published data. Some lists also include one-off \"Standout\" versions of cars with their own, higher numbers; we leave those out because each exists only once.",
      ],
      table: {
        caption: "Stock Speed ratings out of 10, where published lists agree",
        head: ["Car", "Class", "Speed"],
        rows: [
          ["Truffade Thrax", "Supercar", "8.7"],
          ["Progen Emerus", "Supercar", "8.3"],
          ["Pegassi Vitello", "Supercar", "8.2"],
          ["Piccia Furia", "Supercar", "7.8"],
          ["Bravado Gauntlet Hellfire", "Muscle car", "7.8"],
          ["Pfister Comet S2", "Sports car", "7.7"],
          ["Pegassi Tempesta", "Supercar", "7.6"],
          ["Granforma Zorrusso", "Supercar", "7.5"],
          ["Invetero Coquette D10", "Sports car", "7.0"],
        ],
      },
      unconfirmed:
        "Two guides report a timed top speed of about 171 mph (275 km/h) for the Thrax, but other lists say no car has been timed yet. We haven't timed it ourselves, so treat that number as unconfirmed. How much a performance upgrade at a mod shop raises the Speed rating is also not known yet.",
    },
    {
      id: "getting-them",
      heading: "Getting the top cars",
      paragraphs: [
        "Most of the top cars are not lying around early. The Emerus is a cheat car you unlock by finishing every vehicle challenge, and using a cheat turns off saving for that session. The Vitello, Furia, Gauntlet Hellfire and Tempesta are on Randy's wish list, which opens in Chapter 3. You steal the Zorrusso for Randy in the story mission Steal The Zorrusso For Randy, which is also where you get the key cloner you need for keyless high-end cars.",
        "The Thrax is the hardest. Published guides say it is the last car Randy asks for, once every other car on his list is delivered. We have not got that far, so we can't confirm it from our own game yet.",
      ],
    },
    {
      id: "comet-s2",
      heading: "Pfister Comet S2: the one we would steal first",
      paragraphs: [
        "The Comet S2 is the fastest sports car by rating (7.7) and the fast car we have the best story with. On the second of Yasmani's jewelry jobs Jason left the store with two to three stars, lost his van to engine damage, switched to a second van and drove into the tunnel by VC Port. Inside the tunnel he swapped into a Comet S2 and was soon texting the crew \"Got the thing.\" The speed helped, but the swap did the real work: the police were looking for a van.",
        "It is also common. Laura carjacked one on the street in Chapter 3 along with a Coquette D10, so you don't need a wish list or a cheat to get into one of the quickest cars in the game.",
      ],
    },
    {
      id: "carbonizzare",
      heading: "Grotti Carbonizzare",
      paragraphs: [
        "Jason's red Carbonizzare is a lot of car to look at, but its stock Speed rating is a middling 6.3, the same as the Vapid Dominator GT. One list puts its Acceleration at 7.1, so it gets going quicker than it tops out. It is also one of the 20 cars on Randy's wish list. We drove ours across Vice Beach to a construction site, which is where the picture below comes from; on that drive it was a pleasure to look at, but nothing in the numbers says it will outrun a supercar.",
      ],
      image: {
        src: "/images/footage/vehicles/grotti-carbonizzare.webp",
        alt: "Jason's red Grotti Carbonizzare from the rear, parked on a dusty construction site",
        caption: "Jason's Carbonizzare. Stock Speed 6.3, so looks over pace.",
        width: 800,
        height: 500,
      },
    },
    {
      id: "toros",
      heading: "Pegassi Toros and Charred Toros",
      paragraphs: [
        "The Toros is an SUV, and at 6.0 it is the fastest regular SUV by rating. When Jason carjacked a yellow one, the game told us straight away: \"This vehicle is wanted by Randy.\" Two minutes later he clipped the barrier at an I-404 off-ramp at full speed, rode the guardrail on two wheels and went off the overpass. The Toros landed on its roof, flipped back onto its wheels, and Jason climbed out with \"Well, that was a lot.\" A tall SUV at speed is not a forgiving thing on a highway split.",
        "The yellow and black Charred Toros is a one-off version. One list rates it 6.8, which would make it the fastest SUV in the game, but we have only seen that number in one place. Jason jacked one parked outside the La Perle Trap House and found out that a car this loud gets remembered: at a gas station the police were actively looking for us with the vehicle, our appearance and our outfit all known. Later we took a Toros to Whisler Motorsport in Port Gellhorn for the full treatment: hot pink paint, pink interior, new wheels and neon underglow.",
      ],
      image: {
        src: "/images/footage/mod-shops/whisler-motorsport.webp",
        alt: "A blue Pegassi SUV in the bay at Whisler Motorsport in Port Gellhorn",
        caption: "Whisler Motorsport in Port Gellhorn, where we built our pink Toros.",
        width: 1600,
        height: 900,
      },
    },
    {
      id: "schafter",
      heading: "Benefactor Schafter V12",
      paragraphs: [
        "On paper the Schafter V12 is nothing special: Speed 6.0. In practice it got Lucia through Steal The Car For Raul, where you steal one and the wanted level swings between three and five stars on the way to Leonida Auto World. We got it there. Laura drove one in her game too, in a separate job where it was the car for a hostage chase. Nobody picks it for the rating, but it held up both times.",
      ],
      image: {
        src: "/images/footage/vehicles/benefactor-schafter-v12.webp",
        alt: "A dark Benefactor Schafter V12 four-door parked on a street",
        caption: "The Schafter V12 we took for Raul. Rated 6.0, steady in a long chase.",
        width: 1280,
        height: 720,
      },
    },
    {
      id: "others",
      heading: "Other fast cars we have driven",
      paragraphs: [
        "A few more cars came through our garage. We don't have agreed Speed ratings for all of them, so we only list what we saw.",
      ],
      bullets: [
        "Invetero Coquette D10: Speed 7.0. Laura carjacked one in Vice City in Chapter 3.",
        "Imponte Phoenix: the red muscle car in the Hamlet police impound in the Chapter 1 mission Unwanted Attention.",
        "Übermacht Apoc: Jason stole one in Chapter 3 to shake the police after a jewelry job. Its card showed a sell value of $1,360 and a registration price of $6,000.",
      ],
    },
    {
      id: "chases",
      heading: "Does speed help you lose the cops?",
      paragraphs: [
        "Less than you would think. In every chase we escaped, the thing that worked was breaking line of sight and changing cars, not top speed. The game tracks your vehicle as part of what the police know about you, so the fastest car in the game is still a marked car once they have seen it. Use a fast car to get out of the search area, then swap or respray it. Our wanted level guide covers that part in detail.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the fastest car in GTA 6?",
      answer:
        "By the game's own Speed rating, the Truffade Thrax is the fastest regular car at 8.7 out of 10, followed by the Progen Emerus at 8.3 and the Pegassi Vitello at 8.2.",
    },
    {
      question: "Does GTA 6 show top speeds in mph?",
      answer: "No. Each vehicle has a Speed rating out of 10 on its card under Progress > Vehicles. Any mph number you see comes from players timing cars, not from the game.",
    },
    {
      question: "What is the fastest sports car in GTA 6?",
      answer: "The Pfister Comet S2, at 7.7 out of 10. It is also one you can find on the street, without a wish list or a cheat.",
    },
  ],
  related: [
    { href: "/vehicles", title: "All vehicles", image: "/images/footage/vehicles/imponte-phoenix.webp", imageAlt: "The red Imponte Phoenix in the Hamlet police impound", kind: "vehicle" },
    { href: "/guides/hidden-cars#randy", title: "Randy's wish list", kind: "vehicle" },
    { href: "/guides/make-money-fast#chapter-3-cars-banks", title: "Sell cars to Randy", kind: "money" },
    { href: "/where-to-find/mod-shops", title: "Mod shops", kind: "vehicle" },
    { href: "/cheats#vehicles", title: "Vehicle cheats", kind: "vehicle" },
    { href: "/vehicles/progen-emerus", title: "Progen Emerus", kind: "vehicle" },
    { href: "/vehicles/truffade-thrax", title: "Truffade Thrax", kind: "vehicle" },
    { href: "/wanted-system", title: "Wanted level and losing the cops", kind: "mission" },
  ],
  replaces: [],
  sources: [
    { label: "Our PS5 playthrough: Yasmani's Jewelry Jobs, Steal The Car For Raul, La Perle Trap House, Whisler Motorsport, Carbonizzare drive, Toros overpass crash" },
    { label: "Laura's Chapter 3 run: Comet S2, Coquette D10 and Apoc carjacks, Schafter V12 chase" },
    { label: "AllThingsHow, fastest cars by Speed rating", href: "https://allthings.how/gta-6-fastest-cars/" },
    { label: "Leonipedia, fastest cars", href: "https://leonipedia.com/guides/fastest-cars/" },
    { label: "GTABoss, fastest cars", href: "https://www.gtaboss.gg/gta-6/fastest-cars" },
    { label: "Beebom, fastest cars", href: "https://beebom.com/gta-6-fastest-cars/" },
  ],
};
