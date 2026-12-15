import SimpleCard from "@/components/simple/SimpleCard";

/**
 * The longest, most complete guides on the site. A card uses a gameplay still
 * when one shows that subject. The rest keep the ocean-drive set.
 */
const START_HERE: { href: string; title: string; line: string; image: string; imageAlt: string; kind: string }[] = [
  { href: "/where-to-find/fences", title: "Fences", line: "Where to sell stolen goods", image: "/images/footage/guides/watkins-auto-parts-moses.webp", imageAlt: "Watkins Auto Parts, where stolen cars are sold", kind: "money" },
  { href: "/guides/hidden-cars", title: "Hidden cars", line: "Garage codes and the Dubsta", image: "/images/footage/vehicles/gunrunner-kamacho-on-the-road.webp", imageAlt: "The Canis Gunrunner Kamacho on a Leonida road", kind: "vehicle" },
  { href: "/cheats", title: "Cheats", line: "All 61 codes in one table", image: "/images/browse/cheats.webp", imageAlt: "A game controller over a neon ocean drive", kind: "cheat" },
  { href: "/ammu-nation-locations", title: "Ammu-Nation", line: "All 24 gun stores", image: "/images/footage/brands/ammu-nation.webp", imageAlt: "The Ammu-Nation sign at Chuck's Tackle and Shot", kind: "gunstore" },
  { href: "/guides/hidden-cars#no-code", title: "Red Queen Dubsta", line: "The G-Wagon in Leaf Links", image: "/images/browse/vehicles.webp", imageAlt: "Vehicles on a neon ocean drive", kind: "vehicle" },
  { href: "/guides/easter-eggs", title: "Easter eggs", line: "Secrets, with no ending spoilers", image: "/images/browse/map.webp", imageAlt: "A Leonida map over an ocean drive", kind: "guide" },
  { href: "/guides/easter-eggs#vercetti", title: "Tommy Vercetti", line: "Substations, shirt and bike", image: "/images/house/news-drive.webp", imageAlt: "A palm-lined ocean drive at sunset", kind: "guide" },
  { href: "/collectibles/waink-locations", title: "WAiNK spots", line: "Landmarks, sculptures, curiosities", image: "/images/browse/collectibles.webp", imageAlt: "Collectibles art on an ocean drive", kind: "collectible" },
  { href: "/guides/combat-and-weapons#unique", title: "Unique weapons", line: "Where the early gold guns are", image: "/images/browse/weapons.webp", imageAlt: "Weapons art on a neon ocean drive", kind: "weapon" },
  { href: "/guides/controls-and-settings#radio", title: "Radio stations", line: "Every station, DJ and host", image: "/images/footage/radio/vice-city-fm.webp", imageAlt: "Vice City FM", kind: "radio" },
  { href: "/guides/easter-eggs#aliens", title: "Alien base", line: "Location, keypad and rewards", image: "/images/house/news-festival.webp", imageAlt: "A waterfront night scene with violet stage lights", kind: "location" },
  { href: "/guides/hidden-cars#randy", title: "Randy's list", line: "All 20 wish-list cars", image: "/images/footage/manufacturers/gallivanter-baller-st-d.webp", imageAlt: "A Gallivanter Baller ST-D, one of the cars on Randy's list", kind: "vehicle" },
  { href: "/guides/safe-codes#garages", title: "Garage codes", line: "Every hidden garage and its car", image: "/images/footage/places/pay-n-spray-hamlet.webp", imageAlt: "A car parked outside a garage in Hamlet", kind: "garage" },
  { href: "/guides/safe-codes", title: "Safe codes", line: "Kingpin Bowling and the hideouts", image: "/images/browse/fences.webp", imageAlt: "Cash on a neon ocean drive at sunset", kind: "money" },
  { href: "/where-to-find/street-food", title: "Street food", line: "Vendor locations", image: "/images/footage/cafes/key-lento-candy.webp", imageAlt: "Key Lento Candy, an ice cream and chocolate shop", kind: "store" },
  { href: "/missions", title: "Missions", line: "Story list, spoiler-safe", image: "/images/browse/missions.webp", imageAlt: "Missions art on a neon ocean drive", kind: "mission" },
];

export default function StartHere() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-12 sm:px-10 lg:px-14 lg:pt-16">
      <h2 className="text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">Start here</h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-400">
        The fullest guides. One question each, with nothing past Chapter 3.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {START_HERE.map((item) => (
          <SimpleCard key={item.href} {...item} />
        ))}
      </div>
    </section>
  );
}
