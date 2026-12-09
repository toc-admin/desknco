import type { MetadataRoute } from "next";
import { type PageId, ROUTES, SITE_URL } from "@/content/routes";
import { getAllPosts } from "@/lib/blog";

export const revalidate = 3600;

const LEGAL_PAGES: PageId[] = ["privacy", "terms", "cookies"];

const SERVICE_PAGES: PageId[] = [
  "longTerm",
  "servicedOffices",
  "coworking",
  "dailyRent",
  "meetingRooms",
  "virtualOffice",
  "businessClub",
];

function entryFor(pageId: PageId): MetadataRoute.Sitemap[number] {
  const url = `${SITE_URL}${ROUTES[pageId].hr}`;

  if (pageId === "home") {
    return { url, changeFrequency: "weekly", priority: 1.0 };
  }
  if (SERVICE_PAGES.includes(pageId)) {
    return { url, changeFrequency: "monthly", priority: 0.9 };
  }
  if (pageId === "blog") {
    return { url, changeFrequency: "weekly", priority: 0.8 };
  }
  if (LEGAL_PAGES.includes(pageId)) {
    return { url, changeFrequency: "yearly", priority: 0.3 };
  }
  // Ostalo: o-nama, kontakt, rezervacijske stranice.
  return { url, changeFrequency: "monthly", priority: 0.7 };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries = (Object.keys(ROUTES) as PageId[]).map(entryFor);

  const posts = await getAllPosts();
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const lastModified = new Date(post.date);
    return {
      url: `${SITE_URL}/novosti/${post.slug}`,
      ...(Number.isNaN(lastModified.getTime()) ? {} : { lastModified }),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    };
  });

  return [...staticEntries, ...postEntries];
}
