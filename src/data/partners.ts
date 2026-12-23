export const partnerCategories = ["Fan site", "Creator", "Discord"] as const;

export type PartnerCategory = (typeof partnerCategories)[number];

export type PartnerLink = {
  label: string;
  url: string;
};

export type Partner = {
  name: string;
  url: string;
  description: string;
  category: PartnerCategory;
  /**
   * Rel tokens for the partner link. "noopener" is always applied.
   * Do not use "nofollow" — partner links are followed.
   */
  rel: readonly string[];
  /** Extra followed links shown under the card. */
  links?: readonly PartnerLink[];
};

/**
 * Live link-swap partners. Add one object to publish a partner.
 * Cards use the site's Browse artwork. Do not hotlink a remote logo.
 *
 * {
 *   name: "Example Fan Site",
 *   url: "https://example.com",
 *   description: "Short description of the site or channel.",
 *   category: "Fan site",
 *   rel: ["noopener"],
 *   links: [{ label: "Guides", url: "https://example.com/guides" }],
 * }
 */
export const partners: readonly Partner[] = [
  {
    name: "GTA6 Times",
    url: "https://gta6times.com",
    description: "Unlock times, prices worldwide and guides for GTA 6.",
    category: "Fan site",
    rel: ["noopener"],
    links: [
      { label: "Unlock times by country", url: "https://gta6times.com/gta-6/release-time" },
      { label: "Price in every country", url: "https://gta6times.com/gta-6/price-worldwide" },
      { label: "All guides", url: "https://gta6times.com/gta-6/guides" },
    ],
  },
  {
    name: "Vice Soluce",
    url: "https://vicesoluce.com",
    description:
      "An independent GTA 6 guide in English and French, with mission walkthroughs, an interactive map, cheat codes and collectibles.",
    category: "Fan site",
    rel: ["noopener"],
  },
  {
    name: "Leonida Fieldbook",
    url: "https://leonidafieldbook.net",
    description:
      "An independent, free interactive GTA VI map and completion tracker with collectible, mission, and Gold Vehicle progress tracking.",
    category: "Fan site",
    rel: ["noopener"],
  },
  {
    name: "ZoneX",
    url: "https://www.youtube.com/@ZoneXbez",
    description: "GTA 6 videos from ZoneX on YouTube.",
    category: "Creator",
    rel: ["noopener", "noreferrer"],
  },
  {
    name: "MisterCapTV",
    url: "https://www.youtube.com/@MistercapTV",
    description: "Italian GTA 6 videos from MisterCapTV on YouTube.",
    category: "Creator",
    rel: ["noopener", "noreferrer"],
  },
  {
    name: "Juniorsky",
    url: "https://www.youtube.com/@Juniorsky2",
    description: "Polish GTA 6 gameplay videos from Juniorsky on YouTube.",
    category: "Creator",
    rel: ["noopener", "noreferrer"],
    links: [{ label: "Website", url: "https://www.juniorsky.pl" }],
  },
];

export function partnerHref(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

export function partnerRel(rel: readonly string[]): string {
  const tokens = rel.filter((token) => token.length > 0 && token !== "nofollow");

  if (!tokens.includes("noopener")) {
    tokens.unshift("noopener");
  }

  return tokens.join(" ");
}
