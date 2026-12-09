"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { route } from "@/content/routes";
import type { Post } from "@/lib/blog";

type BlogListContentProps = {
  posts: Post[];
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("hr-HR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const metaLine = (post: Post) =>
  [formatDate(post.date), post.category].filter(Boolean).join(" · ");

const BlogListContent = ({ posts }: BlogListContentProps) => {
  const [featured, ...rest] = posts;

  return (
    <section className="bg-white pt-36 md:pt-40 pb-24 md:pb-32">
      <div className="w-[min(92%,1800px)] mx-auto">
        {/* Kicker */}
        <div className="mb-6 flex items-center gap-4" aria-hidden="true">
          <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
            Blog
          </span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Editorial header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Novosti i{" "}
            <span className="font-editorial italic font-medium">savjeti</span>
          </h1>
          <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
            Otkrijte priče, savjete i novosti iz svijeta Desk&Co i coworkinga
          </p>
        </div>

        {/* Featured post */}
        {featured && (
          <Link
            href={`${route("blog")}/${featured.slug}`}
            className="group mt-14 md:mt-20 grid lg:grid-cols-[3fr_2fr] gap-8 lg:gap-14 items-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[16/10] rounded-sm overflow-hidden"
            >
              {featured.coverImage && (
                <Image
                  src={featured.coverImage}
                  alt={featured.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 55vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              )}
            </motion.div>

            <div>
              <p className="text-sm text-gray-500">{metaLine(featured)}</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900 leading-snug group-hover:underline underline-offset-4 decoration-2">
                {featured.title}
              </h2>
              <p className="mt-4 text-gray-500 line-clamp-3 max-w-xl">
                {featured.excerpt}
              </p>
            </div>
          </Link>
        )}

        {/* Remaining posts — hairline rows */}
        {rest.length > 0 && (
          <div className="mt-16 md:mt-24">
            {rest.map((blog) => (
              <Link
                key={blog.slug}
                href={`${route("blog")}/${blog.slug}`}
                className="group flex items-center gap-6 md:gap-10 border-t border-gray-200 last:border-b py-6 md:py-8"
              >
                {/* Date / category column */}
                <div className="hidden md:block w-40 shrink-0 text-sm text-gray-500">
                  <p>{formatDate(blog.date)}</p>
                  {blog.category && (
                    <p className="mt-1 text-gray-400">{blog.category}</p>
                  )}
                </div>

                {/* Title */}
                <div className="flex-1 min-w-0">
                  <p className="md:hidden text-sm text-gray-500 mb-2">
                    {metaLine(blog)}
                  </p>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-snug group-hover:underline underline-offset-4 decoration-2">
                    {blog.title}
                  </h2>
                  <p className="hidden lg:block mt-2 text-gray-500 line-clamp-1 max-w-2xl">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Thumbnail right */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative w-28 md:w-40 aspect-[4/3] rounded-sm overflow-hidden shrink-0"
                >
                  {blog.coverImage && (
                    <Image
                      src={blog.coverImage}
                      alt={blog.title}
                      fill
                      sizes="160px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                </motion.div>
              </Link>
            ))}
          </div>
        )}

        {/* Empty state if no blogs */}
        {posts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">
              Trenutno nema objavljenih članaka. Uskoro više!
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogListContent;
