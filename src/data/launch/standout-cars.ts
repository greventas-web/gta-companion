/**
 * Standout cars Polygon surveyed and published as full tables.
 * Key Lento: Nov 25, 2026. Port Gellhorn: Nov 30, 2026.
 * Polygon says some of these spots are not always spawned.
 */

export type StandoutCar = {
  name: string;
  set: string;
  where: string;
  region: "Key Lento" | "Port Gellhorn";
};

export const polygonKeyLento = {
  label: "Polygon, Key Lento standout vehicles (Nov 25, 2026)",
  href: "https://www.polygon.com/gta-6-standout-vehicles-key-lento-locations-list-grand-theft-auto/",
} as const;

export const polygonPortGellhorn = {
  label: "Polygon, Port Gellhorn standout vehicles (Nov 30, 2026)",
  href: "https://www.polygon.com/gta-6-standout-vehicles-port-gellhorn-locations-list-grand-theft-auto/",
} as const;

export const keyLentoStandouts: StandoutCar[] = [
  { region: "Key Lento", set: "Retro", name: "Spiderweb Coquette", where: "Downstairs garage of a house in north Key Lento, with a party upstairs. The keypad code is on a photo on the wall, or 092319." },
  { region: "Key Lento", set: "DriveShaft Famous", name: "DriveShaft Hustler", where: "Left side of a large circular driveway in north Key Lento, above Kenton's diving tours." },
  { region: "Key Lento", set: "Fine Art", name: "Tropic Dawn Youga", where: "Inside a boat-repair warehouse in north Key Lento. The side door is locked. Force it, or use the snap gun." },
  { region: "Key Lento", set: "Hot Rods", name: "Turbo Ruiner", where: "Driveway of a house down the road from the Key Lento Kahuna store." },
  { region: "Key Lento", set: "Fine Art", name: "Street Art Squalo", where: "On a trailer in a driveway off Sunset Drive, central Key Lento." },
  { region: "Key Lento", set: "Leonida Man", name: "Rudolph Tao", where: "A Christmas-decorated boat in a matching driveway, partway down Sunset Drive." },
  { region: "Key Lento", set: "Patriot", name: "Revolutionary Azure", where: "On a trailer in a driveway about halfway up Sunset Drive." },
  { region: "Key Lento", set: "Topper", name: "Shrimp And Save Shifter", where: "Outside the Shrimp and Save on Sunbelt Highway. A pink van with a shrimp in a coat and top hat." },
  { region: "Key Lento", set: "Fine Art", name: "Flower Child Woodland", where: "Outside the Psychic Boutique & Garden on Sunset Highway, south of The Wonder Whale." },
  { region: "Key Lento", set: "Topper", name: "Cousin Carlo's Akane", where: "Outside Cousin Carlo's pizza on Sunset Highway, across from One Stop Liquor." },
  { region: "Key Lento", set: "Street Racer", name: "Twinstripe Vigero", where: "Outside the Isla Tropical private club at the end of Sunset Drive, south Key Lento." },
  { region: "Key Lento", set: "Clout Chaser", name: "Rainbow Ripple L20S", where: "South side of the northernmost island in the southern stretch of Gambit Bay, next to the streamer Merman Ray." },
];

export const portGellhornStandouts: StandoutCar[] = [
  { region: "Port Gellhorn", set: "Retro", name: "Obsidian Sovereign", where: "Scoop crate on a stack of containers northeast of the Top Fun Drones race on Draper Island. Needs the cut-off tool from Meet the Heders, and a truck to jump up." },
  { region: "Port Gellhorn", set: "Throwback", name: "Cuban Hermes", where: "Scoop crate at the bottom of containers on the southwest side of Draper Island. Move a container with the orange utility vehicle. Needs the cut-off tool from Meet the Heders." },
  { region: "Port Gellhorn", set: "Topper", name: "Red Apple Orchard Rancher", where: "By the road at the northern entrance to Red Apple Orchard, west side of Manifest Canyon." },
  { region: "Port Gellhorn", set: "Retro", name: "Applesauce Bobcat", where: "Locked garage at Red Apple Orchard, next to the house. Door code 360782, from a magazine in the barn: issue 36, July 1982. Reach the barn from the tractor." },
  { region: "Port Gellhorn", set: "Demolition Derby", name: "Cheshire Rebel", where: "Partly open garage in north Gellhorn, east of Rodgers Ranch & Shooting Range and west of Frogswater. A house with a flag is next door, with a Vapid Dominator outside." },
  { region: "Port Gellhorn", set: "Fine Art", name: "Trippin' Picador", where: "Large barn on a farm at the far west of Frogswater. The workers treat it as trespassing and call the police." },
  { region: "Port Gellhorn", set: "All-Terrain", name: "Chrome Street Blazer", where: "Scoop container on a construction site north of Mitchell Auto Center and the Starlet Motel. Needs the cut-off tool from Meet the Heders." },
  { region: "Port Gellhorn", set: "Leonida Man", name: "Beer Nuts Yosemite", where: "Outside a house in north Port Gellhorn, next to the taxi company garage on Gellhorn Ave." },
  { region: "Port Gellhorn", set: "Mudder", name: "Love Buggy Outlaw", where: "Garage next to the Beer Nuts Yosemite on Gellhorn Ave. Break the door, or use the snap gun from Boobie Time and the jewelry jobs in Chapter 3." },
  { region: "Port Gellhorn", set: "Mudder", name: "Mud Crusher Rancher", where: "Shed in north Port Gellhorn, around the corner from the Kolt & Associates stash house and down the road from Brooks Boatworks." },
  { region: "Port Gellhorn", set: "Fine Art", name: "Circles of Hell Youga", where: "Appears during the night encounter with Dave and Beelzebub, a couple of doors north of the Kolt stash house. After that mission it stays parked there." },
  { region: "Port Gellhorn", set: "DriveShaft Famous", name: "DriveShaft Marshall", where: "Monster truck outside a house on Gellhorn Ave, two houses north of the Kolt & Associates stash house." },
  { region: "Port Gellhorn", set: "Patriot", name: "Shining Sea Squalo", where: "Docked behind Brooks Boatworks, the Kolt robbery in north Port Gellhorn." },
  { region: "Port Gellhorn", set: "All-Terrain", name: "Smuggler Caracara", where: "By the warehouse at Brooks Boatworks." },
  { region: "Port Gellhorn", set: "Ripped & Shredded", name: "Firebug Dominator", where: "Outside La Cascara Motel, the Kolt robbery in western Port Gellhorn, next to the beach." },
  { region: "Port Gellhorn", set: "Leonida Man", name: "Busted Cheater Rebel", where: "Outside a newlywed couple's house. Polygon says it only appears after several night visits, once the husband cheats and the car is vandalized." },
  { region: "Port Gellhorn", set: "Retro", name: "Silver Bullet Mallard", where: "Chrome Lapwing Mallard in a hangar at the north end of Wild Hog Point airfield." },
  { region: "Port Gellhorn", set: "Patriot", name: "Beer Buggy Bandito", where: "Outside a beach house in western Wild Hog Point." },
  { region: "Port Gellhorn", set: "Race Bikes", name: "Pharoah Sanchez", where: "Outside a home at the southern end of Wild Hog Point airfield." },
  { region: "Port Gellhorn", set: "Pedal Power", name: "Glacier Erode", where: "Back of the WHS discount store. Go around the back and break the shutter." },
  { region: "Port Gellhorn", set: "Topper", name: "Fruit Outlet Walton", where: "Next to a fruit stand in central Port Gellhorn, beside Sarena's Bargain Store." },
  { region: "Port Gellhorn", set: "Leonida Man", name: "Partytime Caddy", where: "Outside Sarena's Bargain Store in central Port Gellhorn." },
  { region: "Port Gellhorn", set: "Pedal Power", name: "Candyman Scorcher", where: "Against a bollard in front of Sarena's Bargain Store." },
  { region: "Port Gellhorn", set: "Patriot", name: "Truth & Justice Caracara", where: "Behind the Kolt & Associates June Warehouse robbery." },
  { region: "Port Gellhorn", set: "Girlypop", name: "She's All That Blista", where: "In front of the She's All That beauty supply store, around the corner from the Pawn & Gun in central Port Gellhorn." },
  { region: "Port Gellhorn", set: "Street Racer", name: "Moses' Sultan", where: "A reward from Moses after you finish his optional vehicle deliveries. Polygon says the offer can take a while." },
  { region: "Port Gellhorn", set: "Pedal Power", name: "Ghost Cruiser", where: "White bicycle against a telephone pole on the west side of I-404 in southern Port Gellhorn, by the sign for The Copperhead." },
  { region: "Port Gellhorn", set: "Leonida Man", name: "Yesteryear Boomazoom", where: "Behind the Bargain World thrift store in south Port Gellhorn." },
  { region: "Port Gellhorn", set: "Street Racer", name: "Drifter Elegy", where: "Garage at Gellhorn Raceway, on the north side of the circuit." },
  { region: "Port Gellhorn", set: "Stock Car", name: "Darkling Dominator", where: "Repair & Storage Garage at Gellhorn Raceway, south of the Drifter Elegy." },
  { region: "Port Gellhorn", set: "Stock Car", name: "Status RSX", where: "On a parked recovery vehicle in the middle of Gellhorn, northwest of Leonida State Prison." },
];

export function standoutSlug(name: string) {
  return (
    name
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "standout"
  );
}
