import type { LongGuide } from "./types";
import { polygonPortGellhorn, portGellhornStandouts } from "../standout-cars";

export const portGellhornCarsGuide: LongGuide = {
  slug: "port-gellhorn-cars",
  path: "/guides/port-gellhorn-cars",
  title: "Port Gellhorn Standout Cars in GTA 6",
  heading: "31 standout cars around Port Gellhorn",
  description:
    "Where Polygon found 31 standout vehicles in Port Gellhorn, Draper Island, Wild Hog Point and Gellhorn Raceway. Unofficial.",
  keywords: ["GTA 6 Port Gellhorn cars", "GTA 6 Applesauce Bobcat code", "GTA 6 standout vehicles Port Gellhorn"],
  updated: "2026-12-03",
  image: "/images/footage/properties/starlet-motel-sign.webp",
  imageAlt: "The Starlet Motel sign",
  kind: "vehicle",
  intro: [
    "Polygon's November 30, 2026 survey lists 31 standout vehicles in Port Gellhorn and the ground just around it: Draper Island, Wild Hog Point, Gellhorn Raceway, and a sliver of Frogswater.",
    "Scan each one with WAiNK. A few need the cut-off tool from Meet the Heders in Chapter 3, and Polygon says some spots are not always spawned.",
  ],
  facts: [
    { label: "In the survey", value: "31" },
    { label: "Orchard garage", value: "360782" },
    { label: "Needs cut-off tool", value: "Obsidian Sovereign, Cuban Hermes, Chrome Street Blazer" },
  ],
  sections: [
    {
      id: "list",
      heading: "All 31",
      paragraphs: ["Places below are Polygon's, shortened. Nothing here describes how a story mission ends."],
      table: {
        head: ["Car", "Set", "Where"],
        rows: portGellhornStandouts.map((car) => [car.name, car.set, car.where]),
      },
    },
  ],
  faqs: [
    {
      question: "What is the Applesauce Bobcat garage code?",
      answer: "360782. Polygon finds it on a magazine in the barn at Red Apple Orchard: issue 36, July 1982.",
    },
    {
      question: "Where is Moses' Sultan?",
      answer: "Polygon says Moses offers it after you finish his optional vehicle deliveries, and that the offer can take a while.",
    },
  ],
  related: [
    { href: "/guides/key-lento-cars", title: "Key Lento standouts", kind: "vehicle" },
    { href: "/guides/north-vice-city-cars", title: "North Vice City standouts", kind: "vehicle" },
    { href: "/guides/make-money-fast", title: "Make money", kind: "money" },
  ],
  replaces: [],
  sources: [polygonPortGellhorn],
};
