import type { VehicleImageMap } from "./types";

function showroom(slug: string, alt: string): VehicleImageMap {
  return {
    slug,
    frames: [{ src: `/images/showroom/vehicles/${slug}.webp`, alt, kind: "still", credit: "Showroom still" }],
    trailerFrames: [],
  };
}

const vapid_murica_dominator = showroom("vapid-murica-dominator", "Vapid Murica Dominator on a sunlit Vice City coastal road");
const maibatsu_blue_drake_penumbra = showroom("maibatsu-blue-drake-penumbra", "Maibatsu Blue Drake Penumbra on a sunlit Vice City coastal road");
const dinka_donk_verus = showroom("dinka-donk-verus", "Dinka Donk Verus lifted quad on a sunlit Vice City coastal road");
const dinka_flipside_enduro = showroom("dinka-flipside-enduro", "Dinka Flipside Enduro dirt bike on a sunlit coastal road");
const maibatsu_royal_sanchez = showroom("maibatsu-royal-sanchez", "Maibatsu Royal Sanchez dirt bike on a sunlit coastal road");
const karin_monster_futo = showroom("karin-monster-futo", "Karin Monster Futo on tall off-road tires on a sunlit coastal road");

export const expansionBatch3ImageMaps: Record<string, VehicleImageMap> = {
  [vapid_murica_dominator.slug]: vapid_murica_dominator,
  [maibatsu_blue_drake_penumbra.slug]: maibatsu_blue_drake_penumbra,
  [dinka_donk_verus.slug]: dinka_donk_verus,
  [dinka_flipside_enduro.slug]: dinka_flipside_enduro,
  [maibatsu_royal_sanchez.slug]: maibatsu_royal_sanchez,
  [karin_monster_futo.slug]: karin_monster_futo,
};
