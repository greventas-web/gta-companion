import type { VehicleImageMap } from "./types";

const CREDIT = "Our own GTA 6 gameplay. Game art © Rockstar Games.";

const map: VehicleImageMap = {
  slug: "nagasaki-hung-carbon-rs",
  frames: [
    {
      src: "/images/showroom/vehicles/nagasaki-hung-carbon-rs.webp",
      alt: "Nagasaki Hung Carbon RS on a sunlit Vice City coastal road",
      kind: "still",
      credit: "Showroom still",
    },
    {
      src: "/images/footage/vehicles/hung-carbon-rs-hanging-chain.webp",
      alt: "The Nagasaki Hung Carbon RS hanging from a chain in a tree east of Ambrosia",
      kind: "still",
      credit: CREDIT,
    },
    {
      src: "/images/footage/vehicles/hung-carbon-rs-tree-approach.webp",
      alt: "The big tree east of Ambrosia with the Hung Carbon RS hanging against the trunk at sunset",
      kind: "still",
      credit: CREDIT,
    },
    {
      src: "/images/footage/vehicles/hung-carbon-rs-dropped.webp",
      alt: "The Hung Carbon RS lying on the grass under the tree after both chains were shot",
      kind: "still",
      credit: CREDIT,
    },
    {
      src: "/images/footage/vehicles/hung-carbon-rs-vehicle-card.webp",
      alt: "The Hung Carbon RS scan card: access unlocked, security deactivated, tracker none, sell value $2,640, cost to register $2,600",
      kind: "still",
      credit: CREDIT,
    },
  ],
  trailerFrames: [],
};

export default map;
