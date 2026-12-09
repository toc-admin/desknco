import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/routes";

// Napomena: /lp/ (buduće ads landing stranice) namjerno NIJE blokiran —
// AdsBot mora moći crawlati landing stranice oglasa.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
