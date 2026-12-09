import { SITE_URL } from "@/content/routes";
import { GOOGLE_RATING } from "@/content/testimonials";

/**
 * Typed JSON-LD builderi (plain objekti) + <JsonLd /> komponenta za render.
 * Svi podaci (NAP, geo, radno vrijeme, cijene) su single-source-of-truth ovdje;
 * ocjena dolazi iz GOOGLE_RATING (stvarni podaci prikazani na naslovnici).
 */

type JsonLdObject = Record<string, unknown>;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const LOCAL_BUSINESS_ID = `${SITE_URL}/#coworking-space`;

const BRAND_NAME = "Desk&Co";
const LEGAL_NAME = "The Office Company d.o.o.";
const TELEPHONE = "+385 1 7730 093";
const EMAIL = "recepcija@desknco.com";
const LOGO_URL = `${SITE_URL}/favicon.svg`;
const IMAGE_URL = `${SITE_URL}/og-image.jpg`;

/** Društvene mreže — URL-ovi identični onima u components/Footer.tsx. */
const SOCIAL_PROFILES = [
  "https://www.instagram.com/desknco/",
  "https://www.linkedin.com/company/desknco",
  "https://x.com/DesknCo",
];

export function JsonLd({ data }: { data: JsonLdObject }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function organizationJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: BRAND_NAME,
    legalName: LEGAL_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    sameAs: SOCIAL_PROFILES,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: TELEPHONE,
      email: EMAIL,
      contactType: "customer service",
      availableLanguage: ["hr", "en"],
    },
  };
}

export function webSiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND_NAME,
    url: SITE_URL,
  };
}

export function localBusinessJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "CoworkingSpace",
    "@id": LOCAL_BUSINESS_ID,
    name: BRAND_NAME,
    image: IMAGE_URL,
    url: SITE_URL,
    telephone: TELEPHONE,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Poljačka ul. 56",
      postalCode: "10000",
      addressLocality: "Zagreb",
      addressCountry: "HR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 45.8100995,
      longitude: 15.9169944,
    },
    // Radno vrijeme recepcije i obilazaka; stanari imaju pristup 24/7.
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "16:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: Number(GOOGLE_RATING.score.replace(",", ".")),
      reviewCount: GOOGLE_RATING.count,
    },
    priceRange: "€€",
  };
}

type ServiceInput = {
  name: string;
  description: string;
  price: number;
  priceCurrency?: string;
  /** Npr. "MJESEC", "DAN", "SAT" — jedinica uz cijenu. */
  unitText: string;
  url: string;
};

export function serviceJsonLd({
  name,
  description,
  price,
  priceCurrency = "EUR",
  unitText,
  url,
}: ServiceInput): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: {
      "@type": "CoworkingSpace",
      "@id": LOCAL_BUSINESS_ID,
      name: BRAND_NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "City",
      name: "Zagreb",
    },
    offers: {
      "@type": "Offer",
      price,
      priceCurrency,
      url,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency,
        unitText,
      },
    },
  };
}

export type FaqEntry = {
  question: string;
  answer: string;
};

export function faqPageJsonLd(faqs: FaqEntry[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; url: string }[]
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

type ArticleInput = {
  title: string;
  description: string;
  image?: string;
  datePublished: string;
  url: string;
  authorName?: string;
};

export function articleJsonLd({
  title,
  description,
  image,
  datePublished,
  url,
  authorName = BRAND_NAME,
}: ArticleInput): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    ...(image ? { image } : {}),
    datePublished,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": authorName === BRAND_NAME ? "Organization" : "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: BRAND_NAME,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
      },
    },
  };
}
