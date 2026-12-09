"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { BsArrowRight } from "react-icons/bs";
import { route } from "@/content/routes";
import type { Post } from "@/lib/blog";

type MarketInsightsListProps = {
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

const MarketInsightsList = ({ posts }: MarketInsightsListProps) => {
  const [featured, ...rest] = posts;

  if (!featured) return null;

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="w-[min(92%,1800px)] mx-auto">
        {/* Kicker */}
        <div className="mb-6 flex items-center gap-4" aria-hidden="true">
          <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
            Blog
          </span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Header row */}
        <div className="flex items-end justify-between gap-6 mb-14 md:mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900">
            Novosti i <span className="font-editorial italic font-medium">savjeti</span>
          </h2>
          <Link
            href={route("blog")}
            className="group hidden md:inline-flex items-center gap-2 shrink-0 text-gray-900 font-semibold hover:gap-3 transition-all"
          >
            Sve novosti
            <BsArrowRight />
          </Link>
        </div>

        {/* Featured magazine grid */}
        <div className="grid lg:grid-cols-[3fr_2fr] gap-10">
          {/* Left — featured post */}
          <Link
            href={`${route("blog")}/${featured.slug}`}
            className="group block"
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
                  sizes="(max-width: 1024px) 92vw, 55vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              )}
            </motion.div>

            <p className="mt-6 text-sm text-gray-500">{metaLine(featured)}</p>
            <h3 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900 leading-snug group-hover:underline underline-offset-4 decoration-2">
              {featured.title}
            </h3>
            <p className="mt-3 text-gray-500 line-clamp-2 max-w-2xl">
              {featured.excerpt}
            </p>
          </Link>

          {/* Right — remaining posts */}
          <div className="flex flex-col">
            {rest.map((blog, index) => (
              <div key={blog.slug}>
                {index > 0 && (
                  <div className="h-px bg-gray-200 my-8" aria-hidden="true" />
                )}
                <Link
                  href={`${route("blog")}/${blog.slug}`}
                  className="group flex items-start gap-6"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative w-40 aspect-[4/3] rounded-sm overflow-hidden shrink-0"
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

                  <div className="min-w-0">
                    <p className="text-sm text-gray-500">{metaLine(blog)}</p>
                    <h3 className="mt-2 text-xl font-bold text-gray-900 leading-snug group-hover:underline underline-offset-4 decoration-2">
                      {blog.title}
                    </h3>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile "View All" button */}
        <div className="mt-12 text-center md:hidden">
          <Link href={route("blog")}>
            <button className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 active:scale-[0.98] transition-all duration-300">
              Sve novosti
              <BsArrowRight />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MarketInsightsList;
