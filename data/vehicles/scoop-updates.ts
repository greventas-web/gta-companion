import type { Vehicle } from "@/types/vehicle";

type ScoopPatch = Partial<Vehicle> & { slug: string };

const patches: ScoopPatch[] = [
  {
    slug: "black-widow-emerus",
    sellValue: "$30,000",
    registerCost: "$29,900",
    tracker: "None",
    whereToFind:
      "Ground-level SCOOP container on the east side of Port Vice City, the dock island in Catalan Bay. Needs the Cut-Off Tool from Chapter 3. Older notes that said Waxman Island were pointing at the wrong island.",
    mapPins: [{ pin: "layer:scoop:scoop-black-widow-emerus", label: "Port Vice City container" }],
  },
  {
    slug: "bullion-gauntlet",
    registerCost: "$7,100",
    tracker: "Standard",
    whereToFind: "SCOOP container in the Millport freight yard. Clear the doors with the telehandler. Guards patrol the yard.",
    mapPins: [{ pin: "layer:scoop:scoop-bullion-gauntlet", label: "Millport container" }],
  },
  {
    slug: "oubliette-coquette",
    sellValue: "$11,200",
    registerCost: "$29,150",
    tracker: "Standard",
    whereToFind: "SCOOP container in the La Perle parking lot, against the building wall.",
    mapPins: [{ pin: "layer:scoop:scoop-container-la-perle-vice-city", label: "La Perle container" }],
  },
  {
    slug: "pixel-elegy",
    sellValue: "$10,000",
    registerCost: "$4,250",
    tracker: "None",
    whereToFind: "Yellow SCOOP container at the back of the Capri construction yard. Move the portable toilets first.",
    mapPins: [{ pin: "layer:scoop:scoop-pixel-elegy", label: "Capri container" }],
  },
  {
    slug: "caliente-picador",
    registerCost: "$2,950",
    tracker: "None",
    whereToFind: "SCOOP container in the north Mariana rail yard. Move the blocking containers with the yard bulldozer.",
    mapPins: [{ pin: "layer:scoop:scoop-caliente-picador", label: "Rail yard container" }],
  },
  {
    slug: "burning-cypher",
    sellValue: "$6,250",
    registerCost: "$23,000",
    tracker: "Standard",
    whereToFind: "SCOOP container in a fenced lot at the south end of Port Gellhorn.",
    mapPins: [{ pin: "layer:scoop:scoop-burning-cypher", label: "Port Gellhorn container" }],
  },
  {
    slug: "smokescreen-carbon-rs",
    sellValue: "$6,150",
    registerCost: "$2,600",
    tracker: "None",
    whereToFind: "SCOOP container at the construction site east of Port Gellhorn. Move the concrete pipes with the bulldozer.",
    mapPins: [{ pin: "layer:scoop:scoop-smokescreen-carbon-rs", label: "Port Gellhorn container" }],
  },
  {
    slug: "lagoon-schafter",
    registerCost: "$12,150",
    whereToFind: "SCOOP container by the baseball field in the Ocean Beach park.",
    mapPins: [{ pin: "layer:scoop:scoop-container-ocean-beach-vice-beach", label: "Ocean Beach container" }],
  },
  {
    slug: "sandblasted-cliffhanger",
    sellValue: "$2,550",
    registerCost: "$9,400",
    tracker: "None",
    whereToFind: "SCOOP container on top of a stack at Breakwater Quarry. Climb up to the doors.",
    mapPins: [{ pin: "layer:scoop:scoop-sandblasted-cliffhanger", label: "Breakwater Quarry container" }],
  },
  {
    slug: "muckspreader-bandito",
    registerCost: "$4,750",
    tracker: "None",
    whereToFind: "SCOOP container in the Hamlet junkyard beside the old school bus. Move the forklift first.",
    mapPins: [{ pin: "layer:scoop:scoop-muckspreader-bandito", label: "Hamlet container" }],
  },
];

const bySlug = new Map(patches.map((patch) => [patch.slug, patch]));

export function applyScoopVehicleUpdates(catalog: Vehicle[]): Vehicle[] {
  return catalog.map((vehicle) => {
    const patch = bySlug.get(vehicle.slug);
    if (!patch) return vehicle;
    const fields: Partial<Vehicle> = {
      sellValue: patch.sellValue,
      registerCost: patch.registerCost,
      tracker: patch.tracker,
      whereToFind: patch.whereToFind,
      mapPins: patch.mapPins,
    };
    const priceLine = [
      fields.sellValue ? `Sell value ${fields.sellValue}.` : "",
      fields.registerCost ? `Register cost ${fields.registerCost}.` : "",
      fields.tracker ? `Tracker: ${fields.tracker}.` : "",
    ]
      .filter(Boolean)
      .join(" ");
    const place = fields.whereToFind;
    const rewrite = (text: string) => {
      let next = text;
      if (next.startsWith("No verified register cost") && priceLine) {
        next = `${priceLine} Scan the vehicle in your own game before you spend a garage slot on it.`;
      }
      if (place && vehicle.whereToFind && next.includes(vehicle.whereToFind)) {
        next = next.split(vehicle.whereToFind).join(place);
      }
      return next;
    };
    return {
      ...vehicle,
      ...fields,
      paragraphs: vehicle.paragraphs?.map(rewrite),
      howToGetSteps: vehicle.howToGetSteps?.map(rewrite),
      locations: vehicle.locations?.map((location) => ({
        ...location,
        detail: place ?? location.detail,
      })),
      faqs: vehicle.faqs?.map((faq) => ({ ...faq, answer: rewrite(faq.answer) })),
      updated: "December 29, 2026",
    };
  });
}
