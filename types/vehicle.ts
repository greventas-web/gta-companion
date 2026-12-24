export interface Vehicle {
  id: number;

  slug: string;

  name: string;

  manufacturer: string;

  category: string;

  image: string;

  imageAlt?: string;

  imageRepresentative?: boolean;

  description: string;

  firstAppearance: string;

  status: string;

  gallery: string[];

  // Optional fields (used by detail pages)

  topSpeed?: string;

  drivetrain?: string;

  transmission?: string;

  seats?: number;

  class?: string;

  price?: string;

  engine?: string;

  fuelType?: string;

  weight?: string;

  country?: string;

  inspiration?: string;

  introducedIn?: string;

  source?: string;

  /** Label for the source link. Defaults to "Rockstar Games". */
  sourceLabel?: string;

  relatedVehicles?: string[];

  /** In-game stat panel bars, out of 10. Not measured speeds. */
  stats?: {
    speed?: number;
    acceleration?: number;
    /** Asphalt / road handling when a card splits the two. */
    handling?: number;
    offRoadHandling?: number;
    strength?: number;
  };

  /** Plain-language "where to find it" answer. */
  whereToFind?: string;

  /** Longer original prose. Indexed only when this clears the quality bar. */
  paragraphs?: string[];

  howToGetSteps?: string[];

  faqs?: { question: string; answer: string }[];

  locations?: { name: string; detail: string; href?: string }[];

  sellValue?: string;

  registerCost?: string;

  storage?: number;

  gears?: string;

  mass?: string;

  standoutSet?: string;

  /** Rare, hidden, or otherwise hard-to-find catalog flag. */
  rareOrHidden?: boolean;

  era?: string;

  security?: string;

  tracker?: string;

  roadRating?: string;

  offRoadRating?: string;

  realLifeBasis?: string;

  /** Shown on the page. Not a guess at a model year we did not verify. */
  updated?: string;

  /** Our own YouTube Short of this find. Embedded on the vehicle page. */
  short?: { id: string; title: string };

  /** Existing map pin ids (confirmed:<id>) for the area, shown as "See on map" links. */
  mapPins?: { pin: string; label: string }[];

  /** Every source behind the filled facts. */
  sources?: { label: string; href: string }[];
}