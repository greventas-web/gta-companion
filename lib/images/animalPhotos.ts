/** Unique photos for the Batch 5 animal cards and detail heroes. */
export type AnimalPhoto = { src: string; alt: string };

const A = "/images/footage/animals";

export const ANIMAL_PHOTOS: Record<string, AnimalPhoto> = {
  "black-bear": { src: `${A}/black-bear.webp`, alt: "A black bear walking through misty pine woods" },
  "cane-toad": { src: `${A}/cane-toad.webp`, alt: "A cane toad sitting on a mossy log" },
  cow: { src: `${A}/cow.webp`, alt: "Cattle grazing in a sunny pasture beside a red barn" },
  duck: { src: `${A}/duck.webp`, alt: "Ducks swimming on a lily-pad pond" },
  frog: { src: `${A}/frog.webp`, alt: "A green frog on a wet leaf" },
  jellyfish: { src: `${A}/jellyfish.webp`, alt: "A jellyfish drifting in sunlit water" },
  manatee: { src: `${A}/manatee.webp`, alt: "A manatee swimming over a seagrass bed" },
  "manta-ray": { src: `${A}/manta-ray.webp`, alt: "A giant oceanic manta ray gliding over a reef" },
  "nine-banded-armadillo": { src: `${A}/nine-banded-armadillo.webp`, alt: "A nine-banded armadillo walking on sandy ground" },
  peacock: { src: `${A}/peacock.webp`, alt: "A peacock displaying its tail on a lawn" },
  pigeon: { src: `${A}/pigeon.webp`, alt: "A pigeon standing on a sunny city sidewalk" },
  raccoon: { src: `${A}/raccoon.webp`, alt: "A raccoon in a neon-lit alley at night" },
  "rhesus-macaque": { src: `${A}/rhesus-macaque.webp`, alt: "A rhesus macaque sitting on a mossy branch" },
  seagull: { src: `${A}/seagull.webp`, alt: "A seagull flying over a sunny beach" },
  whale: { src: `${A}/whale.webp`, alt: "A whale breaching in open ocean" },
  "whooping-crane": { src: `${A}/whooping-crane.webp`, alt: "A whooping crane standing in marsh grass at sunrise" },
};

export function animalPhoto(slug: string): AnimalPhoto | undefined {
  return ANIMAL_PHOTOS[slug];
}
