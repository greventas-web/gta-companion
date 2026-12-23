import type { VehicleImageMap } from "./types";

const CREDIT = "Our own GTA 6 gameplay. Game art © Rockstar Games.";

const map: VehicleImageMap = {
  slug: "canis-gunrunner-kamacho",
  frames: [
    {
      src: "/images/showroom/vehicles/canis-gunrunner-kamacho.webp",
      alt: "Canis Gunrunner Kamacho on a sunlit Vice City coastal road",
      kind: "still",
      credit: "Showroom still",
    },
    {
      src: "/images/footage/vehicles/gunrunner-kamacho-warehouse-garage.webp",
      alt: "The camo Canis Gunrunner Kamacho parked in the back garage of the Leonida Carrier arms warehouse in Balsero",
      kind: "still",
      credit: CREDIT,
    },
    {
      src: "/images/footage/vehicles/gunrunner-kamacho-vehicle-card.webp",
      alt: "The Gunrunner Kamacho scan card: access unlocked, security deactivated, tracker none, sell value $17,105, cost to register $6,700",
      kind: "still",
      credit: CREDIT,
    },
    {
      src: "/images/footage/vehicles/gunrunner-kamacho-on-the-road.webp",
      alt: "The Gunrunner Kamacho driving away from the warehouse towards a bridge in Balsero",
      kind: "still",
      credit: CREDIT,
    },
  ],
  trailerFrames: [],
};

export default map;
