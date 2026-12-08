import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts, getBlogBySlug, getRecentBlogs } from "@/content/blog-data";
import { SITE_URL } from "@/content/routes";
import BlogDetailsContent from "./BlogDetailsContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "404 - Stranica nije pronađena | Desk&Co" };
  }

  const canonical = `${SITE_URL}/novosti/${post.slug}`;

  return {
    title: `${post.title} - Desk&Co Blog`,
    description: post.excerpt,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: post.title,
      description: post.excerpt,
      siteName: "Desk&Co",
      publishedTime: post.date,
      images: [{ url: post.coverImage.src }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage.src],
    },
  };
}

export default async function BlogDetailsPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedBlogs = getRecentBlogs(3)
    .filter((b) => b.id !== post.id)
    .slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: `${SITE_URL}${post.coverImage.src}`,
    author: {
      "@type": "Organization",
      name: "Desk&Co",
    },
    publisher: {
      "@type": "Organization",
      name: "Desk&Co",
      logo: {
        "@type": "ImageObject",
        url: "https://www.desknco.com/logo.png",
      },
    },
    datePublished: post.date,
    description: post.excerpt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/novosti/${post.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogDetailsContent post={post} relatedBlogs={relatedBlogs} />
    </>
  );
}
