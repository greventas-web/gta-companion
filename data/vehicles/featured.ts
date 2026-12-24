import { shotsFor } from "@/lib/vehicles/photos";
import type { Vehicle } from "@/types/vehicle";

/**
 * Vehicles added with a full entry. Facts are only numbers and places that
 * more than one public write-up agrees on, plus what our own footage shows.
 * Conflicts stay in the prose. Competitor sites are not named.
 */

function withShots(vehicle: Vehicle): Vehicle {
  const shots = shotsFor(vehicle.slug);
  return {
    ...vehicle,
    image: shots[0]?.src ?? "",
    imageAlt: shots[0]?.alt,
    gallery: shots.slice(1).map((shot) => shot.src),
  };
}

const marshall = withShots({
  id: 8101,
  slug: "vapid-venomous-marshall",
  name: "Vapid Venomous Marshall",
  manufacturer: "Vapid",
  category: "Off-Road",
  image: "",
  description: "A one-off Vapid Marshall monster truck in the Mudder standout set.",
  firstAppearance: "Grand Theft Auto VI",
  status: "Confirmed",
  gallery: [],
  updated: "December 5, 2026",
  standoutSet: "Mudder",
  era: "2020s",
  seats: 4,
  storage: 6,
  drivetrain: "All-wheel drive",
  gears: "4",
  mass: "5,000 kg",
  realLifeBasis: "Reported likeness: fourth-generation Ford Super Duty",
  roadRating: "344",
  offRoadRating: "600",
  registerCost: "Disputed",
  sellValue: "Disputed",
  stats: { speed: 3.3, acceleration: 4.1, handling: 2.7, offRoadHandling: 7.1, strength: 3 },
  relatedVehicles: ["vapid-ganado", "vapid-dominator-buggy"],
  paragraphs: [
    "The Vapid Venomous Marshall is a one-off monster truck in the Mudder standout set, and the custom version of the Vapid Marshall. It is an off-road truck with four seats and space to store six items. Published stat cards put it in the current 2020s era and list all-wheel drive, four gears and a mass of 5,000 kg. Those same cards agree on the driving bars, each out of 10: speed 3.3, acceleration 4.1, asphalt handling 2.7, off-road handling 7.1 and strength 3.0. They also agree on a road rating of 344 and an off-road rating of 600. The driving numbers match the ordinary Marshall, so the standout is the finish and the parts, not a quicker truck. Write-ups that name a real-world likeness point at a fourth-generation Ford Super Duty. That is a comparison, not a badge printed in the game.",
    "Our footage finds the truck inside a red barn in the Mount Kalaga countryside. The road in passes a Mount Kalaga National Forest sign, and the barn sits in a farmyard. Next to an ordinary sedan the Marshall towers over it, which is the clearest way to judge the size. Map write-ups call the spot Mount Kalaga National Park. They do not agree on the county. Some place the barn in Lummox County, around Moreau, a short walk north of a shack associated with Bret. Others describe Hamlet, or a second truck at a car show on the south side of Boone Speedway. This page keeps the filmed spot as the red barn in Mount Kalaga National Park and does not assign a county the footage does not show. If the barn is empty, the speedway is the other reported place to check. We have not filmed that second spot.",
    "The barn truck is locked, and a slim jim does not open it. You need the key cloner from the Chapter 3 mission Clonin' Keys, Makin' GS. Until that mission you can look at the truck and not drive it. Two people are reported inside the barn. Clone the key, deal with them, and drive the truck out. Lose any wanted level before you try to keep it.",
    "Registration is disputed, so this page does not print a fee as fact. Several vehicle cards list a cost to register of $32,150 and a stolen sell value of $15,150, and they mark the truck as something you can register. Comments on those same cards say it cannot be registered and cannot be stored in a garage. Another registration write-up says the Marshall's tracker type and fee have not been confirmed, and that the scan card on your phone is the number to trust. Scan the truck in your own game. If a register prompt appears, that card is the price. If the game refuses to register it or garage it, the comments are the report that matches your save.",
  ],
  locations: [
    {
      name: "Red barn, Mount Kalaga National Park",
      detail:
        "The truck in our footage is inside the barn. Published maps agree on the park and disagree on the county, so this page does not pick Lummox or Hamlet.",
      href: "/locations/mount-kalaga",
    },
    {
      name: "Boone Speedway, reported",
      detail:
        "A second spot is described at a car show on the south side of Boone Speedway, in the Hamlet area. We have not filmed it. Check it if the barn is empty.",
    },
  ],
  howToGetSteps: [
    "Finish the Chapter 3 mission that gives you the key cloner. The barn truck stays locked until then.",
    "Go to the red barn in Mount Kalaga National Park. The national-forest sign is on the road into that country.",
    "Clone the key. Two people are reported in the barn.",
    "Drive the truck out and lose any wanted level.",
    "Scan it before you spend money. The register fee and the garage rule are disputed, and the in-game scan card is the one that counts.",
  ],
  faqs: [
    {
      question: "Where is the Venomous Marshall in GTA 6?",
      answer:
        "In a red barn in Mount Kalaga National Park. County labels conflict between Lummox County and the Hamlet area. A second spot is reported at Boone Speedway, which we have not filmed.",
    },
    {
      question: "Do you need a key cloner for the Venomous Marshall?",
      answer: "Yes. The barn truck stays locked until the key cloner from the Chapter 3 mission Clonin' Keys, Makin' GS.",
    },
    {
      question: "Can you register the Venomous Marshall?",
      answer:
        "Unconfirmed. Cards list $32,150 to register and $15,150 to sell, and also say it can be registered. Players on those same pages report that it cannot be registered or garaged. Read the scan card in your game.",
    },
    {
      question: "How fast is the Venomous Marshall?",
      answer:
        "Speed 3.3 and acceleration 4.1 out of 10, with off-road handling 7.1. It is built for dirt. No measured top speed in miles per hour is published here.",
    },
  ],
});

const gauntlet = withShots({
  id: 8102,
  slug: "bravado-devils-rope-gauntlet",
  name: "Bravado Devil's Rope Gauntlet",
  manufacturer: "Bravado",
  category: "Muscle",
  image: "",
  description: "A one-off Bravado Gauntlet Hellfire in the Ripped & Shredded standout set.",
  firstAppearance: "Grand Theft Auto VI",
  status: "Confirmed",
  gallery: [],
  updated: "December 5, 2026",
  standoutSet: "Ripped & Shredded",
  era: "2010s",
  seats: 2,
  storage: 2,
  drivetrain: "Rear-wheel drive",
  gears: "8",
  mass: "1,945 kg",
  security: "Listed as deactivated. An alarm is also reported.",
  tracker: "No advanced tracker",
  roadRating: "761",
  offRoadRating: "169",
  registerCost: "$8,500",
  sellValue: "$21,890",
  stats: { speed: 8.3, acceleration: 8.3, handling: 6.4, offRoadHandling: 2.9, strength: 3.5 },
  relatedVehicles: ["bravado-gauntlet-hellfire"],
  paragraphs: [
    "The Bravado Devil's Rope Gauntlet is a one-off muscle car in the Ripped & Shredded standout set. It is a modified Bravado Gauntlet Hellfire with a custom wrap. Cards that list the specification agree on two seats, storage for two, rear-wheel drive, eight gears and a mass of 1,945 kg, and they place the car in the 2010s with a 2017 model year. The driving bars, out of 10, are speed 8.3, acceleration 8.3, asphalt handling 6.4, off-road handling 2.9 and strength 3.5. The same cards give it a road rating of 761 and an off-road rating of 169. It is a road car. The off-road bar is the warning if you take it onto dirt.",
    "The car is parked inside Hog Stars Garage on Acacia Street in Ambrosia. The garage belongs to the Final Chapter, and it is one of the illegal operations, near a Pay 'n' Spray. The official town screenshot shows an Ambrosia County sheriff sign on that main street, so this page calls the town Ambrosia and does not repeat a conflicting county name. Our footage shows the wrapped muscle car on the wet streets around that part of Leonida, and again in the air off a stunt jump. Shots where a character stands in front of the car are not used on this page.",
    "You do not need a cloned key, and the car has no advanced tracker. Published cards list security as deactivated. One walkthrough adds that an alarm can still sound, so deactivated is the label on the card, not a promise of a silent theft. Armed bikers and dogs are reported inside the garage. Walkthroughs describe two ways in: a ladder on the side wall up to an open skylight, or a narrow ground-level door immediately beside that ladder. The car faces the open service bay. Clear the room, get in, and drive out through the bay.",
    "The money figures are the part several write-ups agree on. The cost to register is $8,500 and the sell value is $21,890. Register it if you want the car in a garage. Selling it pays more if you only came for the cash. On this site the Gauntlet Hellfire's in-game speed bar is 7.8. The Devil's Rope card lists 8.3. That is a comparison of two published bars, not a timed top speed.",
  ],
  locations: [
    {
      name: "Hog Stars Garage, Acacia Street, Ambrosia",
      detail:
        "Inside the Final Chapter garage, an illegal operation near a Pay 'n' Spray. The car faces the service bay. Our footage shows the compound exterior and the car on the street after you take it.",
      href: "/locations/ambrosia",
    },
  ],
  howToGetSteps: [
    "Set a waypoint for Hog Stars Garage on Acacia Street in Ambrosia. It sits near a Pay 'n' Spray.",
    "Expect armed bikers and dogs. This is a Final Chapter illegal operation.",
    "Go in by the side ladder and the open skylight, or by the narrow door beside that ladder.",
    "The Devil's Rope Gauntlet is in the workshop, facing the bay. It does not need a cloned key.",
    "Drive out through the bay. Registering costs $8,500. Selling it is listed at $21,890.",
  ],
  faqs: [
    {
      question: "Where is the Devil's Rope Gauntlet?",
      answer:
        "Inside Hog Stars Garage on Acacia Street in Ambrosia. It is a Final Chapter illegal operation near a Pay 'n' Spray.",
    },
    {
      question: "Do you need a key cloner?",
      answer: "No. The car is unlocked and it has no advanced tracker.",
    },
    {
      question: "How much is the Devil's Rope Gauntlet worth?",
      answer: "Cards agree on $8,500 to register and $21,890 to sell.",
    },
    {
      question: "What is it based on?",
      answer:
        "A Bravado Gauntlet Hellfire with a custom wrap, in the Ripped & Shredded set. Its speed bar is listed at 8.3, against 7.8 for the Hellfire on this site.",
    },
  ],
});

const kamacho = withShots({
  id: 8103,
  slug: "canis-gunrunner-kamacho",
  name: "Canis Gunrunner Kamacho",
  manufacturer: "Canis",
  category: "Off-Road",
  image: "",
  description: "A camo Canis Kamacho pickup in the All-Terrain standout set, parked in the Leonida Carrier arms warehouse in Balsero.",
  firstAppearance: "Grand Theft Auto VI",
  status: "Confirmed",
  gallery: [],
  updated: "December 8, 2026",
  standoutSet: "All-Terrain",
  era: "2010s",
  seats: 4,
  storage: 6,
  drivetrain: "All-wheel drive",
  gears: "6",
  mass: "3,000 kg",
  roadRating: "489",
  offRoadRating: "727",
  security: "Deactivated",
  tracker: "None",
  registerCost: "$6,700",
  sellValue: "$17,105",
  stats: { speed: 5, acceleration: 6.2, handling: 3.3, offRoadHandling: 7.2, strength: 5.4 },
  relatedVehicles: ["vapid-venomous-marshall", "vapid-dominator-buggy"],
  short: { id: "USYJ_hAntyI", title: "GTA 6: Where to Find the Gunrunner Kamacho (Balsero, Safe Code 9256)" },
  mapPins: [
    { pin: "vehicle:canis-gunrunner-kamacho:spawn", label: "Exact spot: Carrier warehouse garage" },
    { pin: "confirmed:balsero", label: "Balsero on the map" },
  ],
  paragraphs: [
    "The Canis Gunrunner Kamacho is a camouflage pickup that sits in the back garage of the Leonida Carrier arms warehouse in Balsero, and you drive it out after you rob the place. Until you visit, the warehouse is marked on the map as a Robbery Opportunity. After your first visit it shows its real name. A Polygon survey of standout cars files the truck in the All-Terrain set and puts the robbery on NW 27th Street.",
    "We played this one ourselves, so the steps below are what happened on our run. Inside the warehouse there are armed guards spread across the floor. Clear them before you start looting, because they will shoot while you grab things. One of the things worth grabbing is a GRX 556 assault rifle in a hard case. You can take it with you. Game Rant's illegal-operations list names the same rifle and the same truck as key valuables at this warehouse, and it lists a Crowex Octane 'Midas' watch there too.",
    "A laptop in the warehouse gives the safe code, and it reads 9256. Type it on the keypad and the safe opens with cash inside. The payout is cash, and it is worth stopping for before you take the truck. The code is also on our safe codes page next to the other hideouts we have checked.",
    "The Kamacho is parked in the back garage. The scan card for it reads access unlocked, security deactivated and tracker none. That means no cloned key and no tracker to shake off. The card lists $6,700 to register and a sell value of $17,105. Register it if you want a rugged truck in your garage. Sell it if you only came for cash, because the sell value is much higher than the fee.",
    "Published cards list the driving bars, each out of 10: speed 5, acceleration 6.2, asphalt handling 3.3, off-road handling 7.2 and strength 5.4. Those bars are the in-game panel, not a timed mile. The same cards list 4 seats, all-wheel drive, storage for 6, 6 gears, mass 3,000 kg and the 2010s era, with a road rating of 489 and an off-road rating of 727.",
    "To leave, just drive it out of the garage. We left with a wanted level after the shooting, so expect police on the road. Our run followed the road away from the warehouse and over a bridge.",
  ],
  locations: [
    {
      name: "Leonida Carrier warehouse, Balsero",
      detail:
        "The Robbery Opportunity on NW 27th Street. The Kamacho is in the back garage. Guards inside, a laptop with the code, and a safe with code 9256.",
      href: "/locations/balsero",
    },
  ],
  howToGetSteps: [
    "Drive to the Leonida Carrier warehouse in Balsero. On the map it is a Robbery Opportunity until you have been there.",
    "Clear the guards inside. Take the GRX 556 assault rifle from its hard case.",
    "Read the safe code off the laptop. It is 9256. Open the safe for the cash.",
    "Go to the back garage and walk up to the camo Kamacho. The card shows no tracker and an unlocked door.",
    "Drive it out of the garage. Register it for $6,700 or sell it for $17,105.",
  ],
  faqs: [
    {
      question: "Where is the Gunrunner Kamacho in GTA 6?",
      answer:
        "In the back garage of the Leonida Carrier arms warehouse in Balsero. It is the Robbery Opportunity on NW 27th Street.",
    },
    {
      question: "What is the Leonida Carrier warehouse safe code?",
      answer: "9256. It is shown on a laptop in the warehouse, and the safe pays out cash.",
    },
    {
      question: "Does the Gunrunner Kamacho have a tracker?",
      answer: "No. The scan card lists the tracker as none, security as deactivated and access as unlocked.",
    },
    {
      question: "How much does the Gunrunner Kamacho cost to register and sell for?",
      answer: "It costs $6,700 to register and the sell value is $17,105.",
    },
    {
      question: "How fast is the Gunrunner Kamacho?",
      answer: "The card reads speed 5 and acceleration 6.2 out of 10, with off-road handling 7.2. That is the in-game bar, not a measured mile-per-hour figure.",
    },
    {
      question: "What else is in the Leonida Carrier warehouse?",
      answer:
        "A GRX 556 assault rifle in a hard case, a laptop with the safe code and a safe with cash. Game Rant's list also names a Crowex Octane 'Midas' watch there. We did not film it on this run.",
    },
  ],
  sources: [
    { label: "Our own GTA 6 gameplay (Short)", href: "https://youtube.com/shorts/USYJ_hAntyI" },
    { label: "Polygon, north Vice City standout vehicles", href: "https://www.polygon.com/gta-6-standout-vehicles-vice-city-north-locations-list-grand-theft-auto/" },
    { label: "Game Rant, illegal operations and key valuables", href: "https://gamerant.com/gta-6-all-illegal-gang-operations-locations-key-valuables/" },
  ],
});

const hungCarbon = withShots({
  id: 8104,
  slug: "nagasaki-hung-carbon-rs",
  name: "Nagasaki Hung Carbon RS",
  manufacturer: "Nagasaki",
  category: "Bike",
  image: "",
  description: "A Nagasaki Carbon RS hanging from two chains in a tree just east of Ambrosia. Shoot the chains and it drops.",
  firstAppearance: "Grand Theft Auto VI",
  status: "Confirmed",
  gallery: [],
  updated: "December 8, 2026",
  era: "2010s",
  seats: 2,
  drivetrain: "Rear-wheel drive",
  gears: "6",
  mass: "265 kg",
  roadRating: "750",
  offRoadRating: "120",
  security: "Deactivated",
  tracker: "None",
  registerCost: "$2,600",
  sellValue: "$2,640",
  stats: { speed: 6.7, acceleration: 7.7, handling: 7.6, offRoadHandling: 2.3, strength: 4 },
  relatedVehicles: ["nagasaki-carbon-rs", "dinka-enduro"],
  short: { id: "VGG4Bpvjaf4", title: "GTA 6: Where to Find the Hung Carbon RS (East of Ambrosia)" },
  mapPins: [
    { pin: "vehicle:nagasaki-hung-carbon-rs:spawn", label: "Exact spot: the tree" },
    { pin: "confirmed:ambrosia", label: "Ambrosia on the map" },
    { pin: "confirmed:belville", label: "Belville, just south" },
    { pin: "confirmed:vice-vinyl", label: "Vice Vinyl (livery shop)" },
  ],
  paragraphs: [
    "The Nagasaki Hung Carbon RS is a sportbike you find hanging from a tree in the open country just east of Ambrosia, north of Belville. It is held up by two chains, and the tree stands near a tank yard and an elevated railway. Shoot both chains and the bike drops to the ground. Getting it also unlocks a livery that you can buy at Vice Vinyl. The scan card lists $2,600 to register and a sell value of $2,640.",
    "We found it on our own run, so this is what we saw. The tree is a big one with a wide, dark canopy, and it stands in open grass. From the approach you can see the bike hanging against the trunk, with one wheel and the fairing showing under the branches. A WAiNK prompt appears when you point your phone at it, and the scan tags the bike.",
    "Two chains hold the bike up, so you need two clean shots. We aimed up at the chain links and fired. A notice popped up saying a livery was now available for purchase at Vice Vinyl, which is the livery shop in Stockyard on the map. After the second chain went, the bike fell and landed on its side beside the trunk, next to some scrap metal and a shopping cart. Walk up to it and get on.",
    "The scan card is short and friendly. Access is unlocked, security is deactivated and the tracker is none, so there is no key to find and nothing chasing you. The cost to register is $2,600 and the sell value is $2,640, only $40 more than the registration fee. In practice that means registering is the better idea if you want the bike, because selling it earns almost nothing. The livery you unlock is the real prize here.",
    "Published cards list the driving bars, each out of 10: speed 6.7, acceleration 7.7, asphalt handling 7.6, off-road handling 2.3 and strength 4. Those bars are the in-game panel, not a timed mile. The same cards list 2 seats, rear-wheel drive, 6 gears, mass 265 kg and the 2010s era, with a road rating of 750 and an off-road rating of 120. The standard Nagasaki Carbon RS has its own page.",
  ],
  locations: [
    {
      name: "The tree east of Ambrosia, north of Belville",
      detail:
        "A large tree in open country by a tank yard and an elevated railway. The bike hangs from two chains against the trunk.",
      href: "/locations/ambrosia",
    },
  ],
  howToGetSteps: [
    "Head to the open country just east of Ambrosia and north of Belville. Look for the tank yard and the elevated railway.",
    "Walk up to the big tree. The bike is hanging against the trunk.",
    "Shoot both chains. A notice tells you a livery is available at Vice Vinyl.",
    "Walk up to the bike where it lands and get on.",
    "Register it for $2,600. Selling it pays $2,640.",
  ],
  faqs: [
    {
      question: "Where is the Hung Carbon RS in GTA 6?",
      answer:
        "Hanging in a tree just east of Ambrosia and north of Belville, by a tank yard and an elevated railway.",
    },
    {
      question: "How do you get the Hung Carbon RS down from the tree?",
      answer: "Shoot both chains. The bike drops and you can ride it away.",
    },
    {
      question: "What does the Hung Carbon RS unlock?",
      answer: "A livery that you can buy at Vice Vinyl.",
    },
    {
      question: "How much does the Hung Carbon RS cost to register?",
      answer: "$2,600 to register, and the sell value on the card is $2,640.",
    },
    {
      question: "Does the Hung Carbon RS have a tracker?",
      answer: "No. The card lists the tracker as none, security as deactivated and access as unlocked.",
    },
    {
      question: "How fast is the Hung Carbon RS?",
      answer: "The card reads speed 6.7 and acceleration 7.7 out of 10, with asphalt handling 7.6. That is the in-game bar, not a measured mile-per-hour figure.",
    },
  ],
  sources: [{ label: "Our own GTA 6 gameplay (Short)", href: "https://youtube.com/shorts/VGG4Bpvjaf4" }],
});

export const featuredVehicles: Vehicle[] = [marshall, gauntlet, kamacho, hungCarbon];
