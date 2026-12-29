import { SearchItem } from "./types";

import { activities } from "@/data/activities";
import { animals } from "@/data/animals";
import { brands } from "@/data/brands";
import { businesses } from "@/data/businesses";
import { clothing } from "@/data/clothing";
import { characters } from "@/data/characters";
import { stores } from "@/data/stores";
import { guides } from "@/data/guides";
import { locations } from "@/data/locations";
import { manufacturers } from "@/data/manufacturers";
import { news } from "@/data/news";
import { phoneItems } from "@/data/phone";
import { properties } from "@/data/properties";
import { vehicles } from "@/data/vehicles";
import { weapons } from "@/data/weapons";
import { manufacturerPortrait, vehicleImages } from "@/lib/media/catalog";
import { missions } from "@/src/data/missions";
import { longGuides } from "@/src/data/launch/long-guides";

export const searchIndex: SearchItem[] = [
  ...vehicles.map((vehicle) => ({
    id: vehicle.id,
    title: vehicle.name,
    href: `/vehicles/${vehicle.slug}`,
    category: "Vehicle" as const,
    image: vehicleImages(vehicle)[0],
    description: vehicle.description,
  })),

  ...characters.map((character) => ({
    id: character.id,
    title: character.name,
    href: `/characters/${character.slug}`,
    category: "Character" as const,
    image: character.image,
    description: character.description,
  })),

  ...locations.map((location) => ({
    id: location.id,
    title: location.name,
    href: `/locations/${location.slug}`,
    category: "Location" as const,
    image: location.image,
    description: location.description,
  })),

  ...businesses.map((business) => ({
    id: business.id,
    title: business.name,
    href: `/businesses/${business.slug}`,
    category: "Business" as const,
    image: business.image,
    description: business.description,
  })),

  ...stores.map((store) => ({
    id: store.id,
    title: store.name,
    href: `/stores/${store.slug}`,
    category: "Store" as const,
    image: store.image,
    description: store.summary,
  })),

  ...clothing.map((item) => ({
    id: item.id,
    title: item.name,
    href: `/clothing/${item.slug}`,
    category: "Clothing" as const,
    image: item.image,
    description: item.summary,
  })),

  ...manufacturers.map((manufacturer) => ({
    id: manufacturer.id,
    title: manufacturer.name,
    href: `/manufacturers/${manufacturer.slug}`,
    category: "Manufacturer" as const,
    image: manufacturerPortrait(manufacturer),
    description: manufacturer.description,
  })),

  ...brands.map((brand) => ({
    id: brand.id,
    title: brand.name,
    href: `/brands/${brand.slug}`,
    category: "Brand" as const,
    image: brand.image,
    description: brand.description,
  })),

  ...weapons.map((weapon) => ({
    id: weapon.id,
    title: weapon.name,
    href: `/weapons/${weapon.slug}`,
    category: "Weapon" as const,
    image: weapon.image,
    description: weapon.description,
  })),

  ...animals.map((animal) => ({
    id: animal.id,
    title: animal.name,
    href: `/animals/${animal.slug}`,
    category: "Animal" as const,
    image: animal.image,
    description: animal.description,
  })),

  ...activities.map((activity) => ({
    id: activity.id,
    title: activity.name,
    href: `/activities/${activity.slug}`,
    category: "Activity" as const,
    image: activity.image,
    description: activity.description,
  })),

  ...missions.map((mission, index) => ({
    id: 80000 + index,
    title: mission.name,
    href: `/missions/${mission.slug}`,
    category: "Mission" as const,
    image: mission.image,
    description: mission.summary,
  })),

  {
    id: 80050,
    title: "GTA 6 missions list",
    href: "/missions",
    category: "Mission" as const,
    description:
      "Spoiler-safe list of Grand Theft Auto VI missions Rockstar has named.",
  },

  {
    id: 80051,
    title: "GTA 6 trophies list",
    href: "/trophies",
    category: "Trophy" as const,
    description:
      "PlayStation trophies and Xbox achievements from the list published at launch. Hidden story trophies are held back.",
  },

  {
    id: 80200,
    title: "How long is GTA 6?",
    href: "/missions",
    category: "Mission" as const,
    description:
      "Story length and mission count from launch-day coverage, with sources.",
  },

  {
    id: 80201,
    title: "GTA 6 wanted system",
    href: "/wanted-system",
    category: "Guide" as const,
    description:
      "Heat, Heat Area, and the six-star wanted system from Rockstar interviews.",
  },

  {
    id: 80202,
    title: "GTA 6 Scooter Bros, BuckMe, and WAiNK",
    href: "/guides/phone-and-apps",
    category: "Phone" as const,
    description:
      "Scooter Bros, BuckMe, and WAiNK phone apps explained, with sources.",
  },

  {
    id: 80203,
    title: "GTA 6 Girlypop vehicles cheat filter",
    href: "/vehicles",
    category: "Vehicle" as const,
    description:
      "The 16-vehicle Girlypop Standout group and the cheat filter it unlocks.",
  },

  {
    id: 80206,
    title: "GTA 6 weapon tier list",
    href: "/weapons/tier-list",
    category: "Weapon" as const,
    image: "/images/armory/weapons/hawk-little-morgan-cover.webp",
    description: "S, A, B, and C ranks for GTA 6 rifles, SMGs, shotguns, pistols, snipers, heavy weapons, and melee.",
  },

  {
    id: 80208,
    title: "GTA 6 luxury watches",
    href: "/collectibles/luxury-watches",
    category: "Guide" as const,
    image: "/images/guides/luxury-watch.webp",
    description: "All 34 luxury watch locations, including the Belpoint yacht safe.",
  },

  {
    id: 80209,
    title: "GTA 6 collectible card sets",
    href: "/collectibles/card-sets",
    category: "Guide" as const,
    image: "/images/guides/collectible-card-gold.webp",
    description: "All 18 card sets, gold cards, and cards hidden in safes.",
  },

  {
    id: 80207,
    title: "Compare GTA 6 vehicles and weapons",
    href: "/compare",
    category: "Guide" as const,
    description: "Side-by-side compare tool for catalog vehicles and weapons, with shareable URLs.",
  },

  {
    id: 80205,
    title: "GTA 6 patch notes",
    href: "/patch-notes",
    category: "Guide" as const,
    image: "/images/official/media/screenshots-places-leonida-keys-leonida-keys-02.webp",
    description:
      "Every GTA 6 title update since launch, with PS5 and Xbox versions, sizes, and the key fixes.",
  },

  {
    id: 80204,
    title: "GTA 6 Ammu-Nation locations",
    href: "/ammu-nation-locations",
    category: "Weapon" as const,
    description:
      "All 24 Ammu-Nation gun stores in Leonida, by county and stock tier.",
  },

  ...guides.filter((guide) => guide.listed !== false).map((guide) => ({
    id: guide.id,
    title: guide.title,
    href: `/guides/${guide.slug}`,
    category: "Guide" as const,
    image: guide.image,
    description: guide.description,
  })),

  ...longGuides.map((guide, index) => ({
    id: 81000 + index,
    title: guide.heading,
    href: guide.path,
    category: "Guide" as const,
    image: guide.image,
    description: guide.description,
  })),

  ...news.map((article) => ({
    id: article.id,
    title: article.title,
    href: `/news/${article.slug}`,
    category: "News" as const,
    image: article.image,
    description: article.summary,
  })),

  ...phoneItems.map((item, index) => ({
    id: 8000 + index,
    title: item.name,
    href: `/phone/${item.slug}`,
    category: "Phone" as const,
    description: item.description,
  })),

  ...properties.map((place, index) => ({
    id: 8100 + index,
    title: place.name,
    href: `/properties/${place.slug}`,
    category: "Property" as const,
    description: place.description,
  })),
].sort((a, b) => a.title.localeCompare(b.title));