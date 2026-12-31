import { absoluteUrl } from "@/lib/seo";
import { SITE } from "@/lib/site";

/** Article structured data for hub pages that carry real written text. */
export function hubArticleJsonLd({
  title,
  description,
  path,
  image,
  updated = "2026-12-23",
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
    ...(image ? { image: absoluteUrl(image) } : {}),
    dateModified: updated,
    mainEntityOfPage: absoluteUrl(path),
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
      item: absoluteUrl(item.path),
    })),
  };
}
