import type { Metadata } from "next";
import { type Locale, type PageId, ROUTES, SITE_URL } from "@/content/routes";

type PageMetaInput = {
  title: string;
  description: string;
  ogImage?: string;
};

/**
 * Centralni metadata helper: canonical uvijek na www domeni,
 * hreflang parovi iz routes.ts (x-default = HR).
 */
export function pageMetadata(
  pageId: PageId,
  locale: Locale,
  { title, description, ogImage = "/og-image.jpg" }: PageMetaInput
): Metadata {
  const canonical = `${SITE_URL}${ROUTES[pageId][locale]}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        hr: `${SITE_URL}${ROUTES[pageId].hr}`,
        en: `${SITE_URL}${ROUTES[pageId].en}`,
        "x-default": `${SITE_URL}${ROUTES[pageId].hr}`,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName: "Desk&Co",
      locale: locale === "hr" ? "hr_HR" : "en_US",
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
