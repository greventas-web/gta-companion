/**
 * One image map per vehicle slug.
 *
 * `frames` are shots we already host. Confirmed cars lead with the matching
 * showroom still in `/images/showroom/vehicles/<slug>.webp`. Official
 * Rockstar screenshots and our own gameplay stills stay as later frames.
 * `trailerFrames` is empty until the 4K trailer grab manifest lands. Drop a
 * Blob URL in here and the vehicle page picks it up. Do not point a frame at
 * a car the picture does not show.
 */
export type VehicleFrameKind = "rockstar" | "still" | "blob";

export type VehicleFrame = {
  src: string;
  alt: string;
  kind: VehicleFrameKind;
  /** Shown under the picture. Official shots use "Image: Rockstar Games". */
  credit?: string;
};

export type VehicleImageMap = {
  slug: string;
  frames: VehicleFrame[];
  trailerFrames: VehicleFrame[];
};
