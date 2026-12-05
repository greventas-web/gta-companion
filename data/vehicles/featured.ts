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
  realLifeBasis: "Reported likeness: fourth-generation Ford Super Duty",
  roadRating: "344",
  offRoadRating: "600",
  registerCost: "Disputed",
  sellValue: "Disputed",
  stats: { speed: 3.3, acceleration: 4.1, handling: 2.7, offRoadHandling: 7.1, strength: 3 },
  relatedVehicles: ["vapid-ganado", "vapid-dominator-buggy"],
  paragraphs: [
    "The Vapid Venomous Marshall is a one-off monster truck in the Mudder standout set, and the custom version of the Vapid Marshall. It is an off-road truck with four seats and space to store six items. Published stat cards put it in the current 2020s era and list all-wheel drive. Those same cards agree on the driving bars, each out of 10: speed 3.3, acceleration 4.1, asphalt handling 2.7, off-road handling 7.1 and strength 3.0. They also agree on a road rating of 344 and an off-road rating of 600. The driving numbers match the ordinary Marshall, so the standout is the finish and the parts, not a quicker truck. Write-ups that name a real-world likeness point at a fourth-generation Ford Super Duty. That is a comparison, not a badge printed in the game.",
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

export const featuredVehicles: Vehicle[] = [marshall, gauntlet];
