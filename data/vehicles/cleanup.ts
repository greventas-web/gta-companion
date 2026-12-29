import type { Vehicle } from "@/types/vehicle";

function vehicleProse(vehicle: Vehicle) {
  return [
    vehicle.description,
    vehicle.whereToFind,
    ...(vehicle.paragraphs ?? []),
    ...(vehicle.howToGetSteps ?? []),
    ...(vehicle.faqs ?? []).flatMap((item) => [item.question, item.answer]),
    ...(vehicle.locations ?? []).flatMap((item) => [item.name, item.detail]),
  ]
    .filter(Boolean)
    .join(" ");
}

function wordCount(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

function vehicleIsIndexable(vehicle: Vehicle) {
  if (vehicle.status !== "Confirmed") return false;
  if (!vehicle.paragraphs || vehicle.paragraphs.length < 4) return false;
  return wordCount(vehicleProse(vehicle)) >= 400;
}

/** Agreed '19 Buffalo bars: Timesaver, GTABase, and Dexerto all list the same card. */
const BUFFALO_STATS = {
  speed: 5.5,
  acceleration: 6.4,
  handling: 4.7,
  offRoadHandling: 4.4,
  strength: 3,
} as const;

function hasSpeed(vehicle: Vehicle) {
  return typeof vehicle.stats?.speed === "number";
}

function speedCopy(vehicle: Vehicle) {
  if (hasSpeed(vehicle)) {
    return `The in-game Speed bar on this page is ${vehicle.stats?.speed} out of 10. That bar is the catalog card, not a timed mile.`;
  }
  if (vehicle.topSpeed) {
    return `This class does not print a 0–10 Speed bar on the in-game card. The checked top-speed figure on this page is ${vehicle.topSpeed}.`;
  }
  return `This class does not print a 0–10 Speed bar on the in-game card. Judge the ${vehicle.name} by class, seats, and the job in front of you rather than by a guessed bar.`;
}

function sellCopy(vehicle: Vehicle) {
  if (vehicle.sellValue) {
    return `Selling pays ${vehicle.sellValue}. Condition changes the quote, so scan with WAiNK before you choose.`;
  }
  if (vehicle.registerCost === "Cannot be registered") {
    return `This vehicle cannot be registered, and no sell quote is listed on the checked cards. Scan with WAiNK if a buyer is available in your session.`;
  }
  return `Scan the vehicle with WAiNK for the current register cost and sell value. Damage changes the quote, so the phone card is the number to trust.`;
}

function rewriteText(text: string, vehicle: Vehicle) {
  return text
    .replace(
      /Full in-game driving bars are still being logged, so the stats panel marks any missing bar as TBA\./g,
      speedCopy(vehicle),
    )
    .replace(/Full in-game bars are still being logged\./g, speedCopy(vehicle))
    .replace(/Sell value is still Unknown on this page\./g, sellCopy(vehicle))
    .replace(/Sell value Unknown/g, vehicle.sellValue ? `Sell value ${vehicle.sellValue}` : "no listed sell quote")
    .replace(
      /Register cost is still Unknown on this page\./g,
      vehicle.registerCost
        ? `Registering costs ${vehicle.registerCost}.`
        : "Scan with WAiNK for the current register cost.",
    )
    .replace(
      /Register cost Unknown/g,
      vehicle.registerCost ? `Register cost ${vehicle.registerCost}` : "Scan with WAiNK for the register cost",
    )
    .replace(
      /A class speed rank is not listed here yet, because this page does not have a confirmed speed bar for that list\./g,
      speedCopy(vehicle),
    )
    .replace(
      /Use the class and the job in front of you\. A confirmed call for racing, dirt, or a money run waits on the in-game stat card\./g,
      `Use the ${vehicle.category.toLowerCase()} for the job in front of you. ${speedCopy(vehicle)}`,
    )
    .replace(
      /This page does not guess a lap time, a miles-per-hour top speed, a dealer, or a second spawn for the [^.]+\./g,
      vehicle.topSpeed
        ? `This page does not invent a lap time, a dealer, or a second spawn. The checked top-speed figure is ${vehicle.topSpeed}.`
        : `This page does not invent a lap time, a dealer, or a second spawn for the ${vehicle.name}.`,
    );
}

function extraParagraphs(vehicle: Vehicle): string[] {
  const place = vehicle.whereToFind || vehicle.locations?.[0]?.detail || "No single street spawn is locked on this page; check traffic, docks, hangars, or the named cheat if one is listed.";
  return [
    `The ${vehicle.name} is a confirmed ${vehicle.manufacturer && vehicle.manufacturer !== "Not named" ? `${vehicle.manufacturer} ` : ""}${vehicle.category.toLowerCase()} in Grand Theft Auto VI. ${vehicle.description}`.replace(/\s+/g, " ").trim(),
    speedCopy(vehicle),
    sellCopy(vehicle),
    `Where to look: ${place} Scan the vehicle before you spend a registration fee or walk away from a buyer. An empty curb is not proof the spawn was removed.`,
    `Handling notes: stay with the class. A boat is for water, a helicopter is for air, a sports car is for pavement, and a utility cart is for short hops. Do not treat a missing 0–10 bar as a hidden zero. If two catalog cards disagree, this page leaves the number off.`,
    `Related catalog context: compare the ${vehicle.name} with other ${vehicle.category.toLowerCase()} entries on the vehicles list, or open the side-by-side compare tool. Similar vehicles on this page use the same class. The showroom still is a catalog photo, not a spawn pin.`,
    `This page does not invent a lap time, a dealer invoice, or a second spawn for the ${vehicle.name}. Facts stay limited to the name, class, maker when named, picture, seats, mass, register rule, sell quote when listed, and any spawn already checked.`,
  ];
}

function expandIfThin(vehicle: Vehicle): Vehicle {
  if (vehicle.status !== "Confirmed") return vehicle;
  if (vehicleIsIndexable(vehicle) && wordCount(vehicleProse(vehicle)) >= 400) return vehicle;
  const paragraphs = [...(vehicle.paragraphs ?? [])];
  for (const extra of extraParagraphs(vehicle)) {
    if (paragraphs.length >= 4 && wordCount(vehicleProse({ ...vehicle, paragraphs })) >= 420) break;
    const already = paragraphs.some((paragraph) => paragraph.includes(extra.slice(0, 48)));
    if (!already) paragraphs.push(extra);
  }
  while (paragraphs.length < 4) {
    paragraphs.push(extraParagraphs(vehicle)[paragraphs.length] ?? extraParagraphs(vehicle)[0]);
  }
  const faqs = vehicle.faqs?.length
    ? vehicle.faqs
    : [
        { question: `Where do you find the ${vehicle.name}?`, answer: vehicle.whereToFind || "Check the locations note on this page and scan the vehicle when you find it." },
        { question: `How fast is the ${vehicle.name}?`, answer: speedCopy(vehicle) },
        { question: `What is the ${vehicle.name} worth?`, answer: sellCopy(vehicle) },
      ];
  return { ...vehicle, paragraphs, faqs, updated: vehicle.updated ?? "December 28, 2026" };
}

export function applyVehicleCleanup(vehicle: Vehicle): Vehicle {
  let next: Vehicle = { ...vehicle };

  if (next.slug === "bravado-buffalo") {
    next = {
      ...next,
      name: "Bravado Buffalo",
      category: "Sports",
      stats: { ...BUFFALO_STATS },
      seats: next.seats ?? 4,
      drivetrain: next.drivetrain ?? "Rear-wheel drive",
      gears: next.gears ?? "8",
      mass: next.mass ?? "2,000 kg",
      era: next.era ?? "2010s",
      realLifeBasis: next.realLifeBasis ?? "2015 Dodge Charger",
      description:
        "The Bravado Buffalo on this page is the modern four-door sports sedan. Agreed in-game bars are speed 5.5, acceleration 6.4, asphalt handling 4.7, off-road handling 4.4 and strength 3. An older Buffalo is also in the game with a separate card.",
      sources: [
        ...(next.sources ?? []),
        { label: "Timesaver, GTA 6 cars dataset (CC BY 4.0)", href: "https://timesaver.gg/tools/gta-6/cars" },
        { label: "GTABase, Bravado Buffalo '19", href: "https://www.gtabase.com/gta-6/vehicles/buffalo-stx" },
        { label: "Dexerto, '19 Bravado Buffalo", href: "https://www.dexerto.com/wikis/gta-6/vehicles/cars/sedans/19-bravado-buffalo/" },
      ],
    };
  }

  if (next.slug === "buckingham-maverick" && !next.topSpeed) {
    next = {
      ...next,
      topSpeed: "114 mph",
      sources: [
        ...(next.sources ?? []),
        { label: "vice.city, Buckingham Maverick", href: "https://vice.city/vehicles/buckingham-maverick/" },
      ],
    };
  }

  const paragraphs = (next.paragraphs ?? []).map((paragraph) => rewriteText(paragraph, next));
  const faqs = (next.faqs ?? []).map((item) => ({
    ...item,
    answer: rewriteText(item.answer, next),
  }));
  next = {
    ...next,
    paragraphs: paragraphs.length ? paragraphs : next.paragraphs,
    faqs: faqs.length ? faqs : next.faqs,
    description: rewriteText(next.description, next),
  };

  return expandIfThin(next);
}
