import { SITE } from "@/lib/site";

/** Article structured data for hub pages that carry real written text. */
export function hubArticleJsonLd({
  title,
  description,
  path,
  image,
  updated = "2026-11-28",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  updated?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    ...(image ? { image: `${SITE.url}${image}` } : {}),
    dateModified: updated,
    mainEntityOfPage: `${SITE.url}${path}`,
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
}

export function hubBreadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}
