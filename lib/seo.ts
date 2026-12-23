import { SITE } from "@/lib/site";

export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en-US",
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export type ItemListEntry = {
  name: string;
  url?: string;
};

export function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function vehicleJsonLd(input: {
  name: string;
  path: string;
  description: string;
  image?: string;
  manufacturer?: string;
  category?: string;
  registerCost?: string;
}) {
  const price = input.registerCost?.match(/^\$[\d,]+$/);
  return {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
    ...(input.category ? { vehicleConfiguration: input.category } : {}),
    ...(input.manufacturer
      ? { brand: { "@type": "Brand", name: input.manufacturer } }
      : {}),
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            price: price[0].replace(/[$,]/g, ""),
            description: "Cost to register",
          },
        }
      : {}),
  };
}

export function itemListJsonLd(
  name: string,
  path: string,
  items: ItemListEntry[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: absoluteUrl(path),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { url: absoluteUrl(item.url) } : {}),
    })),
  };
}
