import SimpleCard from "@/components/simple/SimpleCard";

/**
 * The longest guides. Each card is a different real still, not the painted sunset set.
 */
export const START_HERE: { href: string; title: string; line: string; image: string; imageAlt: string; kind: string }[] = [
  { href: "/where-to-find/fences", title: "Fences", line: "Where to sell stolen goods", image: "/images/footage/guides/watkins-auto-parts-moses.webp", imageAlt: "Watkins Auto Parts, where stolen cars are sold", kind: "money" },
  { href: "/guides/hidden-cars", title: "Hidden cars", line: "Garage codes and the Dubsta", image: "/images/showroom/vehicles/canis-gunrunner-kamacho.webp", imageAlt: "A Canis Gunrunner Kamacho on a sunlit Vice City coastal road", kind: "vehicle" },
  { href: "/cheats", title: "Cheats", line: "All 61 codes in one table", image: "/images/official/media/artwork-jason-and-lucia-02-jason-and-lucia-02-landscape.webp", imageAlt: "Jason and Lucia on a Vice City dock. Image: Rockstar Games", kind: "cheat" },
  { href: "/ammu-nation-locations", title: "Ammu-Nation", line: "All 24 gun stores", image: "/images/official/weapons/klose-k17.webp", imageAlt: "A Klose pistol. Image: Rockstar Games", kind: "gunstore" },
  { href: "/guides/hidden-cars#no-code", title: "Red Queen Dubsta", line: "The G-Wagon in Leaf Links", image: "/images/official/locations/leonida-keys.webp", imageAlt: "The Leonida Keys. Image: Rockstar Games", kind: "vehicle" },
  { href: "/guides/easter-eggs", title: "Easter eggs", line: "Secrets, with no ending spoilers", image: "/images/official/media/screenshots-places-mount-kalaga-national-park-mount-kalaga-national-park-05.webp", imageAlt: "Mount Kalaga National Park. Image: Rockstar Games", kind: "guide" },
  { href: "/guides/easter-eggs#vercetti", title: "Tommy Vercetti", line: "Substations, shirt and bike", image: "/images/official/media/screenshots-places-vice-city-vice-city-18.webp", imageAlt: "A Vice City street. Image: Rockstar Games", kind: "guide" },
  { href: "/collectibles/waink-locations", title: "WAiNK spots", line: "Landmarks, sculptures, curiosities", image: "/images/official/media/screenshots-places-grassrivers-grassrivers-06.webp", imageAlt: "The Grassrivers. Image: Rockstar Games", kind: "collectible" },
  { href: "/guides/combat-and-weapons#unique", title: "Unique weapons", line: "Where the early gold guns are", image: "/images/official/editions/ultimate_edition_weapon_variants_01.webp", imageAlt: "Weapon variants. Image: Rockstar Games", kind: "weapon" },
  { href: "/guides/controls-and-settings#radio", title: "Radio stations", line: "Every station, DJ and host", image: "/images/footage/electronics-stores/zekes-gadgets.webp", imageAlt: "Zeke's Gadgets in Hamlet, where headphones unlock radio on foot", kind: "radio" },
  { href: "/guides/easter-eggs#aliens", title: "Alien base", line: "Location, keypad and rewards", image: "/images/official/locations/mount-kalaga-2560.webp", imageAlt: "Mount Kalaga. Image: Rockstar Games", kind: "location" },
  { href: "/guides/hidden-cars#randy", title: "Randy's list", line: "All 20 wish-list cars", image: "/images/footage/manufacturers/gallivanter-baller-st-d.webp", imageAlt: "A Gallivanter Baller ST-D, one of the cars on Randy's list", kind: "vehicle" },
  { href: "/guides/safe-codes#garages", title: "Garage codes", line: "Every hidden garage and its car", image: "/images/footage/places/pay-n-spray-hamlet-garage.webp", imageAlt: "A car parked outside a garage in Hamlet", kind: "garage" },
  { href: "/guides/safe-codes", title: "Safe codes", line: "Kingpin Bowling and the hideouts", image: "/images/official/media/screenshots-places-port-gellhorn-port-gellhorn-01.webp", imageAlt: "The Starlet Motel", kind: "money" },
  { href: "/where-to-find/street-food", title: "Street food", line: "Vendor locations", image: "/images/footage/cafes/key-lento-candy.webp", imageAlt: "Key Lento Candy, an ice cream and chocolate shop", kind: "store" },
  { href: "/missions", title: "Missions", line: "Story list, spoiler-safe", image: "/images/official/media/screenshots-people-lucia-caminos-lucia-caminos-03.webp", imageAlt: "Lucia Caminos. Image: Rockstar Games", kind: "mission" },
];

export default function StartHere({ items = START_HERE }: { items?: typeof START_HERE }) {
  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-12 sm:px-10 lg:px-14 lg:pt-16">
      <h2 className="text-3xl font-black tracking-[-0.03em] text-white sm:text-4xl">Start here</h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-400">
        The fullest guides. One question each, with nothing past Chapter 3.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <SimpleCard key={item.href} {...item} />
        ))}
      </div>
    </section>
  );
}
