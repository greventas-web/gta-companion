/** Bespoke photos for the 12 brand pages that previously had blank cards. */
export type BrandPhoto = { src: string; alt: string };

const B = "/images/brands";

export const BRAND_PHOTOS: Record<string, BrandPhoto> = {
  "alpha-sports": { src: `${B}/alpha-sports.webp`, alt: "An Alpha Sports shop with athletic wear and a beach view" },
  "burger-shot": { src: `${B}/burger-shot.webp`, alt: "A Burger Shot restaurant with outdoor tables and palm trees" },
  "drip-drops": { src: `${B}/drip-drops.webp`, alt: "A Drip Drops streetwear shop interior" },
  endzone: { src: `${B}/endzone.webp`, alt: "An Endzone sportswear shop with jerseys and helmets" },
  "ferruccio-tucci": { src: `${B}/ferruccio-tucci.webp`, alt: "A Ferruccio Tucci formalwear boutique" },
  mid: { src: `${B}/mid.webp`, alt: "A Mid clothing shop with a waterfront view" },
  nola: { src: `${B}/nola.webp`, alt: "A Nola formalwear boutique overlooking the water" },
  "pay-n-spray": { src: `${B}/pay-n-spray.webp`, alt: "A Pay 'n' Spray garage with a red car being painted" },
  slinger: { src: `${B}/slinger.webp`, alt: "A Slinger streetwear shop with colorful shirts and a mural" },
  suburban: { src: `${B}/suburban.webp`, alt: "A Suburban clothing shop interior" },
  "this-that": { src: `${B}/this-that.webp`, alt: "A This / That streetwear shop with bright clothing racks" },
  "urban-legendz": { src: `${B}/urban-legendz.webp`, alt: "An Urban Legendz streetwear shop at night" },
};

export function brandPhoto(slug: string): BrandPhoto | undefined {
  return BRAND_PHOTOS[slug];
}
