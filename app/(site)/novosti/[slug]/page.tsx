import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { absoluteUrl, SITE_URL } from "@/content/routes";
import { getAllPosts, getPostBySlug, type Post } from "@/lib/blog";
import { articleJsonLd, breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import BlogDetailsContent from "./BlogDetailsContent";

export const revalidate = 3600;
export const dynamicParams = true;

type Props = {
  params: Promise<{ slug: string }>;
};

function coverImageSrc(post: Post): string {
  return typeof post.coverImage === "string"
    ? post.coverImage
    : post.coverImage.src;
}

function absoluteCoverUrl(post: Post): string {
  const src = coverImageSrc(post);
  if (!src) return "";
  return src.startsWith("http") ? src : `${SITE_URL}${src}`;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "404 - Stranica nije pronađena | Desk&Co" };
  }

  const canonical = `${SITE_URL}/novosti/${post.slug}`;
  const title = post.seoTitle ?? `${post.title} - Desk&Co Blog`;
  const description = post.seoDescription ?? post.excerpt;
  const coverUrl = absoluteCoverUrl(post);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: post.title,
      description,
      siteName: "Desk&Co",
      publishedTime: post.date,
      ...(coverUrl ? { images: [{ url: coverUrl }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      ...(coverUrl ? { images: [coverUrl] } : {}),
    },
  };
}

export default async function BlogDetailsPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = await getAllPosts();
  const relatedBlogs = allPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  const coverUrl = absoluteCoverUrl(post);
  const canonical = `${SITE_URL}/novosti/${post.slug}`;

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.seoDescription ?? post.excerpt,
          ...(coverUrl ? { image: coverUrl } : {}),
          datePublished: post.date,
          url: canonical,
          ...(post.author ? { authorName: post.author } : {}),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Naslovna", url: `${SITE_URL}/` },
          { name: "Novosti", url: absoluteUrl("blog") },
          { name: post.title, url: canonical },
        ])}
      />
      <BlogDetailsContent post={post} relatedBlogs={relatedBlogs} />
    </>
  );
}
