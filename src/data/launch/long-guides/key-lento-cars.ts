import type { LongGuide } from "./types";
import { keyLentoStandouts, polygonKeyLento } from "../standout-cars";

export const keyLentoCarsGuide: LongGuide = {
  slug: "key-lento-cars",
  path: "/guides/key-lento-cars",
  title: "Key Lento Standout Cars in GTA 6",
  heading: "12 standout cars in Key Lento",
  description:
    "All 12 Key Lento standout cars, including the Spiderweb Coquette garage code. Scan them with WAiNK. Unofficial.",
  keywords: ["GTA 6 Key Lento cars", "GTA 6 Spiderweb Coquette", "GTA 6 standout vehicles Key Lento"],
  updated: "2026-12-03",
  image: "/images/house/news-drive.webp",
  imageAlt: "A palm-lined ocean drive at sunset",
  kind: "vehicle",
  intro: [
    "A November 25, 2026 survey lists 12 standout vehicles in Key Lento, and says finding them counts toward 100 percent. The site-wide total in that survey is 280 standout vehicles.",
    "Scan each one with WAiNK. Some spots are not permanent, so an empty driveway is a reason to come back.",
  ],
  facts: [
    { label: "In Key Lento", value: "12" },
    { label: "Site-wide in that survey", value: "280 standouts" },
    { label: "Garage code", value: "092319, Spiderweb Coquette" },
  ],
  sections: [
    {
      id: "list",
      heading: "All 12",
      paragraphs: ["Places below are shortened from that November 25 survey."],
      table: {
        head: ["Car", "Set", "Where"],
        rows: keyLentoStandouts.map((car) => [car.name, car.set, car.where]),
      },
    },
  ],
  faqs: [
    {
      question: "What is the Spiderweb Coquette code?",
      answer: "092319. The same code is written on a photo inside the party house in north Key Lento.",
    },
    {
      question: "How many standout cars are in GTA 6?",
      answer: "One November 2026 count says 280 across the whole map. That is a survey total, not a Rockstar figure.",
    },
  ],
  related: [
    { href: "/guides/north-vice-city-cars", title: "North Vice City standouts", kind: "vehicle" },
    { href: "/guides/port-gellhorn-cars", title: "Port Gellhorn standouts", kind: "vehicle" },
    { href: "/guides/hidden-cars", title: "Hidden cars", kind: "vehicle" },
  ],
  replaces: [],
  sources: [polygonKeyLento],
};
