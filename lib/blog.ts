import { cache } from "react";
import type { StaticImageData } from "next/image";
import { blogPosts, getBlogBySlug, type BlogPost } from "@/content/blog-data";

export type PostContentFormat = "markdown" | "html";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  contentFormat: PostContentFormat;
  coverImage: string | StaticImageData;
  author?: string;
  /** ISO date string (or display date) */
  date: string;
  category?: string;
  readingTime?: string;
  seoTitle?: string;
  seoDescription?: string;
};

type ArticleRow = {
  slug: string;
  status: string | null;
  published_at: string | null;
  title: string | null;
  title_hr: string | null;
  excerpt: string | null;
  excerpt_hr: string | null;
  content: string | null;
  content_hr: string | null;
  cover_image_url: string | null;
  cover_image_thumbnail_url: string | null;
  meta_title_hr: string | null;
  meta_description_hr: string | null;
  created_at: string | null;
};

const ARTICLE_COLUMNS =
  "slug,status,published_at,title,title_hr,excerpt,excerpt_hr,content,content_hr,cover_image_url,cover_image_thumbnail_url,meta_title_hr,meta_description_hr,created_at";

/**
 * Direktan PostgREST fetch umjesto supabase-js: realtime inicijalizacija
 * supabase-js klijenta ruši se na Node 20 (nema nativni WebSocket), a za
 * čitanje članaka REST je sve što trebamo.
 */
async function restSelect(query: string): Promise<ArticleRow[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error("Supabase env varijable nisu postavljene");
  }

  const res = await fetch(`${url}/rest/v1/articles?${query}`, {
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
    },
    // Next fetch cache: stranice same kontroliraju revalidate (ISR)
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Supabase REST ${res.status}: ${await res.text()}`);
  }
  return (await res.json()) as ArticleRow[];
}

const BASE_FILTERS =
  "site=eq.desknco&status=eq.published&deleted_at=is.null";

export function mapArticleRow(row: ArticleRow): Post {
  return {
    slug: row.slug,
    title: row.title_hr ?? row.title ?? "",
    excerpt: row.excerpt_hr ?? row.excerpt ?? "",
    content: row.content_hr ?? row.content ?? "",
    contentFormat: "html",
    coverImage: row.cover_image_url ?? row.cover_image_thumbnail_url ?? "",
    date: row.published_at ?? row.created_at ?? "",
    seoTitle: row.meta_title_hr ?? undefined,
    seoDescription: row.meta_description_hr ?? undefined,
  };
}

function mapLocalPost(post: BlogPost): Post {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    contentFormat: "markdown",
    coverImage: post.coverImage,
    author: post.author,
    date: post.date,
    category: post.category,
    readingTime: `${post.readingTime} min`,
  };
}

function getLocalPosts(): Post[] {
  return [...blogPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(mapLocalPost);
}

let warnedFallback = false;

function warnFallback(reason: string) {
  if (!warnedFallback) {
    warnedFallback = true;
    console.warn(
      `[blog] Falling back to local blog content (${reason}). This is expected until the Supabase migration for the "site" column runs.`
    );
  }
}

/**
 * Svi objavljeni članci za desknco, najnoviji prvi.
 * Supabase greška (npr. kolona `site` još ne postoji) ili prazan rezultat
 * → lokalni fallback iz content/blog-data.ts.
 */
export const getAllPosts = cache(async (): Promise<Post[]> => {
  try {
    const data = await restSelect(
      `select=${ARTICLE_COLUMNS}&${BASE_FILTERS}&order=published_at.desc`
    );

    if (data.length === 0) {
      warnFallback("no published articles in Supabase");
      return getLocalPosts();
    }

    return data.map(mapArticleRow);
  } catch (err) {
    warnFallback(err instanceof Error ? err.message : String(err));
    return getLocalPosts();
  }
});

export const getPostBySlug = cache(
  async (slug: string): Promise<Post | null> => {
    try {
      const data = await restSelect(
        `select=${ARTICLE_COLUMNS}&${BASE_FILTERS}&slug=eq.${encodeURIComponent(slug)}&limit=1`
      );
      if (data.length > 0) {
        return mapArticleRow(data[0]);
      }
    } catch (err) {
      warnFallback(err instanceof Error ? err.message : String(err));
    }

    const local = getBlogBySlug(slug);
    return local ? mapLocalPost(local) : null;
  }
);

export async function getRecentPosts(n: number): Promise<Post[]> {
  const posts = await getAllPosts();
  return posts.slice(0, n);
}
