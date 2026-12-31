import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { fitSeoDescription, fitSeoTitle, seoTitleText } from "@/lib/seo-copy";
import { SITE } from "@/lib/site";
import type { LaunchEntry } from "@/src/data/launch/types";

const fallbackSocialImage = {
  url: "/logo/og-home.jpg",
  width: 1200,
  height: 630,
  alt: "GTA Companion, an unofficial GTA 6 fan guide",
};

export type SocialImageInput = string | { url: string; alt?: string; width?: number; height?: number };

function socialImage(image?: SocialImageInput, alt?: string) {
  if (!image) return fallbackSocialImage;
  if (typeof image === "string") {
    return {
      url: image,
      width: 1200,
      height: 630,
      alt: alt || fallbackSocialImage.alt,
    };
  }
  return {
    url: image.url,
    width: image.width ?? 1200,
    height: image.height ?? 630,
    alt: image.alt || alt || fallbackSocialImage.alt,
  };
}

export function pageMetadata(title: string, description: string, image?: SocialImageInput, imageAlt?: string): Metadata {
  const fittedTitle = fitSeoTitle(title);
  const fittedDescription = fitSeoDescription(description, seoTitleText(title));
  const ogTitle = seoTitleText(title);
  const photo = socialImage(image, imageAlt || ogTitle);
  return {
    title: fittedTitle,
    description: fittedDescription,
    openGraph: {
      title: ogTitle,
      description: fittedDescription,
      url: "./",
      siteName: SITE.name,
      locale: "en_US",
      type: "website",
      images: [photo],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: fittedDescription,
      images: [photo.url],
    },
  };
}

export function launchMetadata(title: string, description: string, image?: SocialImageInput, imageAlt?: string): Metadata {
  return pageMetadata(title, description, image, imageAlt);
}

export function launchStaticParams(entries: LaunchEntry[]) {
  return entries.map((entry) => ({ slug: entry.slug }));
}

export function findLaunchEntry(entries: LaunchEntry[], slug: string) {
  const entry = entries.find((item) => item.slug === slug);

  if (!entry) {
    notFound();
  }

  return entry;
}
