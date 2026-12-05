/** Official Rockstar trailer stills. HUD frames are omitted; 4:5 crops are used only when the 16:9 frame shows HUD. */
export type TrailerFrame = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const HOME_KEY_ART: TrailerFrame = {
  id: "ot-0374",
  src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/keyart-official-gta-vi-cover-art-jason-and-lucia-key-ar-cover-00205-2560.webp",
  alt: "Official Grand Theft Auto VI key art of Jason and Lucia",
  width: 2560,
  height: 1440,
};

export const TRAILER_FRAMES: Record<string, readonly TrailerFrame[]> = {
  "/vehicles": [
    {
      id: "ot-0108",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-red-sports-car-at-night-on-a-vice-city-street-cr-ext-05427-2560.webp",
      alt: "A car on a Vice City street at night",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0118",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-gruppe6-armored-truck-parked-in-a-street-with-ar-ext-05703-2560.webp",
      alt: "An armored truck parked on a city street",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0147",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-black-classic-sedan-with-a-gunman-crouched-behin-ext-07010-2560.webp",
      alt: "A sedan on a city street",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0361",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-centre-console-fishing-boat-with-twin-outboards-ext-15513-2560.webp",
      alt: "A boat on the water in Leonida",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0394",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-blue-convertible-sports-car-and-a-white-coupe-at-t1-00327-2560.webp",
      alt: "A convertible on a Vice City road",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0395",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-floatplane-skimming-over-islands-bridges-and-tur-t1-00358-2560.webp",
      alt: "An aircraft over Leonida",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0414",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-group-of-dirt-bikes-and-quad-riding-down-a-leoni-t1-00657-2560.webp",
      alt: "Motorcycles on a Leonida trail",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0494",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-couple-riding-a-green-jet-ski-through-turquoise-t2-01410-2560.webp",
      alt: "A jet ski on turquoise water",
      width: 2560,
      height: 1440,
    },
  ],
  "/locations/vice-city": [
    {
      id: "ot-0060",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-downtown-vice-city-street-with-high-rises-and-de-ext-03803-2560.webp",
      alt: "Downtown Vice City street with high-rises and delivery trucks, morning light",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0089",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-pink-low-rise-apartment-block-and-palms-in-vice-ext-04803-2560.webp",
      alt: "Pink low-rise apartment block and palms in Vice City",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0107",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-low-angle-view-of-a-person-on-a-bridge-railing-a-ext-05400-2560.webp",
      alt: "Low-angle view of a person on a bridge railing against Vice City skyscrapers",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0119",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-rooftop-terrace-bar-seen-from-above-vice-city-ext-05713-2560.webp",
      alt: "Rooftop terrace bar seen from above, Vice City",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0138",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-diners-at-rooftop-tables-under-pergolas-in-the-s-ext-06453-2560.webp",
      alt: "Diners at rooftop tables under pergolas in the sun",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0157",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-vice-city-skyline-panorama-with-helicopters-in-t-ext-07450-2560.webp",
      alt: "Vice City skyline panorama with helicopters in the air",
      width: 2560,
      height: 1440,
    },
  ],
  "/locations/leonida-keys": [
    {
      id: "ot-0235",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-man-standing-at-the-end-of-a-wooden-dock-over-tu-ext-10433-2560.webp",
      alt: "Man standing at the end of a wooden dock over turquoise water at sunrise",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0607",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-man-in-camouflage-shorts-climbing-onto-a-waterfr-t2-00117-2560.webp",
      alt: "Man in camouflage shorts climbing onto a waterfront roof in the Keys",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0422",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-aerial-of-a-turquoise-water-island-town-in-the-l-t2-00077-2560.webp",
      alt: "Aerial of a turquoise-water island town in the Leonida Keys",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0428",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-leonida-keys-backyard-compound-with-a-pickup-and-t2-00220-2560.webp",
      alt: "Leonida Keys backyard compound with a pickup and a boat from above",
      width: 2560,
      height: 1440,
    },
  ],
  "/locations": [
    {
      id: "ot-0120",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-crowded-rooftop-terrace-bar-overlooking-the-vice-ext-05740-2560.webp",
      alt: "Crowded rooftop terrace bar overlooking the Vice City skyline",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0137",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-rooftop-bar-counter-and-lounge-with-the-vice-cit-ext-06443-2560.webp",
      alt: "Rooftop bar counter and lounge with the Vice City skyline",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0158",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-vice-city-skyline-with-helicopters-over-the-bay-ext-07483-2560.webp",
      alt: "Vice City skyline with helicopters over the bay",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0218",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-aerial-view-of-a-vice-city-boulevard-with-a-red-ext-09923-2560.webp",
      alt: "Aerial view of a Vice City boulevard with a red-roofed gateway and tennis courts",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0219",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-aerial-of-the-vice-city-waterfront-tennis-courts-ext-09953-2560.webp",
      alt: "Aerial of the Vice City waterfront, tennis courts and downtown towers",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0229",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-sun-baked-vice-city-street-with-a-colourful-mura-ext-10263-2560.webp",
      alt: "Sun-baked Vice City street with a colourful mural wall and a crossing",
      width: 2560,
      height: 1440,
    },
  ],
  "/map": [
    {
      id: "ot-0230",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-large-orange-and-red-animal-mural-on-a-beachside-ext-10293-2560.webp",
      alt: "Large orange-and-red animal mural on a beachside wall",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0264",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-parachute-open-over-vice-city-s-islands-and-skyl-ext-11340-2560.webp",
      alt: "Parachute open over Vice City's islands and skyline",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0267",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-top-down-aerial-of-vice-city-downtown-blocks-and-ext-11400-2560.webp",
      alt: "Top-down aerial of Vice City downtown blocks and rooftop pools",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0268",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/location-top-down-aerial-of-a-vice-city-beachfront-and-gr-ext-11423-2560.webp",
      alt: "Top-down aerial of a Vice City beachfront and grid of apartment towers",
      width: 2560,
      height: 1440,
    },
  ],
  "/characters": [
    {
      id: "ot-0023",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-two-men-with-tattoos-and-gold-chains-in-a-dark-r-ext-02140-2560.webp",
      alt: "Two men with tattoos and gold chains in a dark room",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0109",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-man-in-a-denim-shirt-filming-on-his-phone-outsid-ext-05457-2560.webp",
      alt: "Man in a denim shirt filming on his phone outside a pink shop",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0164",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-man-and-woman-in-a-car-cabin-with-a-billboard-re-ext-08017-2560.webp",
      alt: "Man and woman in a car cabin with a billboard reading 'A New Lease' behind",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0168",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-bearded-man-in-glasses-and-a-scarf-in-a-car-seat-ext-08150-2560.webp",
      alt: "Bearded man in glasses and a scarf in a car seat",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0170",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-smiling-bearded-man-in-glasses-and-scarf-at-the-ext-08227-2560.webp",
      alt: "Smiling bearded man in glasses and scarf at the wheel",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0171",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-girl-in-a-red-face-mask-in-a-car-back-seat-ext-08280-2560.webp",
      alt: "Girl in a red face mask in a car back seat",
      width: 2560,
      height: 1440,
    },
  ],
  "/characters/lucia-caminos": [
    {
      id: "ot-0378",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-lucia-caminos-in-an-orange-prison-jumpsuit-lit-b-t1-00080-2560.webp",
      alt: "Lucia Caminos in an orange prison jumpsuit lit by window light",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0411",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-lucia-caminos-in-a-pink-bandana-in-a-pickup-pass-t1-00628-2560.webp",
      alt: "Lucia Caminos in a pink bandana in a pickup passenger seat",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0417",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-lucia-caminos-in-a-pink-bandana-inside-a-conveni-t1-00693-2560.webp",
      alt: "Lucia Caminos in a pink bandana inside a convenience store",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0562",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-lucia-caminos-in-a-black-sports-top-on-a-rooftop-launch-00628-2560.webp",
      alt: "Lucia Caminos in a black sports top on a rooftop at sunset",
      width: 2560,
      height: 1440,
    },
  ],
  "/characters/jason-duval": [
    {
      id: "ot-0410",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-jason-duval-driving-a-pickup-with-the-window-dow-t1-00622-2560.webp",
      alt: "Jason Duval driving a pickup with the window down, daylight",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0465",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/character-jason-duval-in-the-driver-seat-at-golden-hour-be-t2-00982-2560.webp",
      alt: "Jason Duval in the driver seat at golden hour beside a woman in hoop earrings",
      width: 2560,
      height: 1440,
    },
  ],
  "/animals": [
    {
      id: "ot-0084",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/animal-wild-animals-in-a-sunlit-forest-clearing-by-a-st-ext-04670-2560.webp",
      alt: "Wild animals in a sunlit forest clearing by a stream",
      width: 2560,
      height: 1440,
    },
  ],
  "/animals/white-tailed-deer": [
    {
      id: "ot-0085",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/animal-antlered-deer-stag-standing-in-sunlit-woodland-ext-04680-2560.webp",
      alt: "A white-tailed deer in sunlit woodland",
      width: 2560,
      height: 1440,
    },
  ],
  "/animals/greater-flamingo": [
    {
      id: "ot-0386",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/animal-flock-of-pink-flamingos-wading-in-a-leonida-wetl-t1-00212-2560.webp",
      alt: "Flamingos in a Leonida wetland",
      width: 2560,
      height: 1440,
    },
  ],
  "/animals/iguana": [
    {
      id: "ot-0536",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/animal-green-iguana-in-the-foreground-of-a-vice-city-ro-launch-00207-2560.webp",
      alt: "An iguana at a Vice City roadside",
      width: 2560,
      height: 1440,
    },
  ],
  "/activities/base-jumping": [
    {
      id: "ot-0261",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-skydiver-standing-at-a-ledge-above-the-vice-city-ext-11290-2560.webp",
      alt: "Skydiver standing at a ledge above the Vice City islands and river channels",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0262",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-skydiver-in-freefall-over-the-vice-city-canals-a-ext-11307-2560.webp",
      alt: "Skydiver in freefall over the Vice City canals and towers",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0264",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-parachute-open-over-vice-city-s-islands-and-skyl-ext-11340-2560.webp",
      alt: "Parachute open over Vice City's islands and skyline",
      width: 2560,
      height: 1440,
    },
  ],
  "/activities/basketball": [
    {
      id: "ot-0232",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-man-with-a-basketball-under-a-rickety-backyard-h-ext-10340-2560.webp",
      alt: "Man with a basketball under a rickety backyard hoop in a Keys neighbourhood",
      width: 2560,
      height: 1440,
    },
  ],
  "/activities/nightlife": [
    {
      id: "ot-0284",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-rooftop-pool-party-lit-in-purple-at-night-ext-12200-2560.webp",
      alt: "Rooftop pool party lit in purple at night",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0392",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-dancers-and-flame-performers-in-a-neon-nightclub-t1-00292-2560.webp",
      alt: "Dancers and flame performers in a neon nightclub",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0462",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-bar-patrons-dancing-at-a-green-lit-beach-bar-t2-00940-2560.webp",
      alt: "Bar patrons dancing at a green-lit beach bar",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0468",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-dancer-in-a-green-sequin-dress-under-blue-swirli-t2-01012-2560.webp",
      alt: "Dancer in a green sequin dress under blue swirling club lights",
      width: 2560,
      height: 1440,
    },
  ],
  "/activities/hunting": [
    {
      id: "ot-0539",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-silhouetted-hunters-wading-through-a-sunset-swam-launch-00273-2560.webp",
      alt: "Silhouetted hunters wading through a sunset swamp",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0540",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-silhouetted-hunter-with-a-rifle-standing-in-suns-launch-00283-2560.webp",
      alt: "Silhouetted hunter with a rifle standing in sunset swamp water",
      width: 2560,
      height: 1440,
    },
  ],
  "/activities/jet-skis": [
    {
      id: "ot-0494",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-couple-riding-a-green-jet-ski-through-turquoise-t2-01410-2560.webp",
      alt: "A jet ski on turquoise water",
      width: 2560,
      height: 1440,
    },
  ],
  "/activities/boating": [
    {
      id: "ot-0361",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-centre-console-fishing-boat-with-twin-outboards-ext-15513-2560.webp",
      alt: "A boat on the water in Leonida",
      width: 2560,
      height: 1440,
    },
  ],
  "/activities/off-roading": [
    {
      id: "ot-0414",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/vehicle-group-of-dirt-bikes-and-quad-riding-down-a-leoni-t1-00657-2560.webp",
      alt: "Motorcycles on a Leonida trail",
      width: 2560,
      height: 1440,
    },
  ],
  "/activities": [
    {
      id: "ot-0264",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-parachute-open-over-vice-city-s-islands-and-skyl-ext-11340-2560.webp",
      alt: "Parachute open over Vice City's islands and skyline",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0232",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-man-with-a-basketball-under-a-rickety-backyard-h-ext-10340-2560.webp",
      alt: "Man with a basketball under a rickety backyard hoop in a Keys neighbourhood",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0284",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-rooftop-pool-party-lit-in-purple-at-night-ext-12200-2560.webp",
      alt: "Rooftop pool party lit in purple at night",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0539",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-silhouetted-hunters-wading-through-a-sunset-swam-launch-00273-2560.webp",
      alt: "Silhouetted hunters wading through a sunset swamp",
      width: 2560,
      height: 1440,
    },
  ],
  "/properties": [
    {
      id: "ot-0061",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/interior-fridge-door-covered-in-sticky-notes-in-a-pink-ap-ext-03837-2560.webp",
      alt: "Fridge door covered in sticky notes in a pink apartment",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0076",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/interior-pink-apartment-living-room-and-kitchen-seen-from-ext-04340-2560.webp",
      alt: "Pink apartment living room and kitchen seen from the hall",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0068",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/interior-woman-by-hot-pink-curtains-in-a-teal-and-pink-ba-ext-04053-2560.webp",
      alt: "Woman by hot-pink curtains in a teal-and-pink bathroom",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0071",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/interior-teal-dressing-room-with-a-lit-vanity-mirror-ext-04150-2560.webp",
      alt: "Teal dressing room with a lit vanity mirror",
      width: 2560,
      height: 1440,
    },
  ],
  "/stores": [
    {
      id: "ot-0365",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-customers-at-an-outdoor-food-counter-in-a-sunny-ext-15587-2560.webp",
      alt: "Customers at an outdoor food counter in a sunny beach town",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0433",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/item-cash-register-drawer-being-rung-up-in-a-small-sh-t2-00342-2560.webp",
      alt: "Cash register drawer being rung up in a small shop",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0249",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-jewellery-store-interior-with-a-man-carrying-a-w-ext-10807-2560.webp",
      alt: "Jewellery store interior with a man carrying a woman past the display cases",
      width: 2560,
      height: 1440,
    },
  ],
  "/missions": [
    {
      id: "ot-0013",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-gloved-cook-at-a-smoky-stove-in-a-drug-lab-ext-01750-2560.webp",
      alt: "Gloved cook at a smoky stove in a drug lab",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0024",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-masked-workers-at-a-drug-lab-table-in-thick-haze-ext-02157-2560.webp",
      alt: "Masked workers at a drug lab table in thick haze",
      width: 2560,
      height: 1440,
    },
  ],
  "/brands": [
    {
      id: "ot-0087",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-in-game-ad-the-prairie-sandwich-stacked-meat-bur-ext-04767-2560.webp",
      alt: "In-game ad: the 'Prairie Sandwich' stacked-meat burger on a wooden table",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0088",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-in-game-ad-card-the-prairie-sandwich-box-meal-30-ext-04783-2560.webp",
      alt: "In-game ad card: 'The Prairie Sandwich Box Meal', 30,000 calories",
      width: 2560,
      height: 1440,
    },
  ],
  "/weapons": [
    {
      id: "ot-0155",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-man-firing-a-shotgun-outside-a-convenience-store-ext-07337-2560.webp",
      alt: "Man firing a shotgun outside a convenience store, smoke drifting",
      width: 2560,
      height: 1440,
    },
    {
      id: "ot-0569",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-sniper-aiming-a-scoped-rifle-with-city-lights-in-launch-00718-2560.webp",
      alt: "Sniper aiming a scoped rifle with city lights in the background",
      width: 2560,
      height: 1440,
    },
  ],
  "/radio": [
    {
      id: "ot-0082",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-in-game-tv-show-on-a-living-room-television-cart-ext-04503-2560.webp",
      alt: "A television in a Leonida living room",
      width: 2560,
      height: 1440,
    },
  ],
  "/activities/watching-tv": [
    {
      id: "ot-0082",
      src: "https://jvl6y4c9e8sa2y9z.public.blob.vercel-storage.com/site-stills/official-trailers/scene-in-game-tv-show-on-a-living-room-television-cart-ext-04503-2560.webp",
      alt: "A television in a Leonida living room",
      width: 2560,
      height: 1440,
    },
  ],
};

export function trailerFrames(path: string): readonly TrailerFrame[] {
  return TRAILER_FRAMES[path] ?? [];
}
