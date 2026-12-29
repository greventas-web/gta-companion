import { clothing } from "@/data/clothing";
import { news } from "@/data/news";
import { phoneItems } from "@/data/phone";
import { properties } from "@/data/properties";
import { stores } from "@/data/stores";
import { vehicles } from "@/data/vehicles";
import { longGuides } from "@/src/data/launch/long-guides";
import { quickGuides } from "@/src/data/launch/quick-guides";

export type SearchItem = {
  id: string;
  title: string;
  description?: string;
  category: string;
  href: string;
};

export const searchIndex: SearchItem[] = [
  ...longGuides.map((guide) => ({
    id: `long-guide-${guide.slug}`,
    title: guide.heading,
    description: guide.intro[0],
    category: "Guides",
    href: guide.path,
  })),

  {
    id: "collectible-luxury-watches",
    title: "Luxury watches",
    description: "All 34 GTA 6 luxury watch locations, including the Belpoint yacht safe.",
    category: "Collectibles",
    href: "/collectibles/luxury-watches",
  },
  {
    id: "collectible-card-sets",
    title: "Collectible card sets",
    description: "All 18 card sets, gold cards, and cards hidden in safes.",
    category: "Collectibles",
    href: "/collectibles/card-sets",
  },

  ...quickGuides.map((guide) => ({
    id: `guide-${guide.slug}`,
    title: guide.heading,
    description: guide.answer[0],
    category: "Guides",
    href: `/guides/${guide.slug}`,
  })),

  ...vehicles.map((vehicle) => ({
    id: `vehicle-${vehicle.id}`,
    title: vehicle.name,
    description: vehicle.manufacturer,
    category: "Vehicles",
    href: `/vehicles/${vehicle.slug}`,
  })),

  ...stores.map((store) => ({
    id: `store-${store.slug}`,
    title: store.name,
    description: store.summary,
    category: "Stores",
    href: `/stores/${store.slug}`,
  })),

  ...clothing.map((item) => ({
    id: `clothing-${item.slug}`,
    title: item.name,
    description: item.summary,
    category: "Clothing",
    href: `/clothing/${item.slug}`,
  })),

  ...news.map((article) => ({
    id: `news-${article.id}`,
    title: article.title,
    description: article.summary,
    category: "News",
    href: `/news/${article.slug}`,
  })),

  ...phoneItems.map((item) => ({
    id: `phone-${item.slug}`,
    title: item.name,
    description: item.summary,
    category: "Phone",
    href: `/phone/${item.slug}`,
  })),

  ...properties.map((place) => ({
    id: `property-${place.slug}`,
    title: place.name,
    description: place.summary,
    category: "Property",
    href: `/properties/${place.slug}`,
  })),
];