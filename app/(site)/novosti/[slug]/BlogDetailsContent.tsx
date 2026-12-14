"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { BsArrowLeft } from "react-icons/bs";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { route } from "@/content/routes";
import type { Post } from "@/lib/blog";
import { formatDate } from "@/lib/date";

type BlogDetailsContentProps = {
  post: Post;
  relatedBlogs: Post[];
};

const metaLine = (post: Post) =>
  [formatDate(post.date), post.category].filter(Boolean).join(" · ");

const markdownComponents = {
  h1: ({ node, ...props }: any) => (
    <h1
      className="text-3xl md:text-4xl font-bold text-gray-900 mt-8 mb-4"
      {...props}
    />
  ),
  h2: ({ node, ...props }: any) => (
    <h2
      className="text-2xl md:text-3xl font-bold text-gray-900 mt-7 mb-3"
      {...props}
    />
  ),
  h3: ({ node, ...props }: any) => (
    <h3
      className="text-xl md:text-2xl font-bold text-gray-900 mt-6 mb-3"
      {...props}
    />
  ),
  p: ({ node, ...props }: any) => (
    <p className="text-gray-700 leading-relaxed mb-4" {...props} />
  ),
  ul: ({ node, ...props }: any) => (
    <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700" {...props} />
  ),
  ol: ({ node, ...props }: any) => (
    <ol className="list-decimal pl-6 mb-4 space-y-2 text-gray-700" {...props} />
  ),
  strong: ({ node, ...props }: any) => (
    <strong className="font-bold text-gray-900" {...props} />
  ),
  a: ({ node, ...props }: any) => (
    <a className="text-blue-600 hover:text-blue-800 underline" {...props} />
  ),
  blockquote: ({ node, ...props }: any) => (
    <blockquote
      className="border-l-4 border-gray-300 pl-4 py-2 mb-4 italic text-gray-600"
      {...props}
    />
  ),
};

const BlogDetailsContent = ({ post, relatedBlogs }: BlogDetailsContentProps) => {
  // Za "html" format (TipTap iz Supabasea) rehype-raw parsira sirovi HTML,
  // a rehype-sanitize ga čisti. Markdown put ostaje nepromijenjen.
  const rehypePlugins =
    post.contentFormat === "html"
      ? [rehypeRaw, rehypeSanitize]
      : [rehypeSanitize];

  const kicker = [
    post.category,
    formatDate(post.date),
    post.readingTime ? `${post.readingTime} čitanja` : undefined,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      {/* Editorial header */}
      <section className="bg-white pt-36 pb-12 md:pb-16">
        <div className="w-[min(92%,1800px)] mx-auto">
          {/* Back link — quiet */}
          <Link
            href={route("blog")}
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-10"
          >
            <BsArrowLeft aria-hidden="true" />
            Natrag na novosti
          </Link>

          {/* Kicker */}
          <div className="mb-6 flex items-center gap-4">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              {kicker}
            </span>
            <span className="h-px flex-1 bg-gray-200" aria-hidden="true" />
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight max-w-4xl">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="mt-6 text-lg md:text-xl text-gray-500 max-w-2xl">
            {post.excerpt}
          </p>

          {/* Meta line */}
          {post.author && (
            <p className="mt-8 text-sm text-gray-500">
              <span className="font-semibold text-gray-900">{post.author}</span>
            </p>
          )}
        </div>
      </section>

      {/* Cover image — full-bleed */}
      {post.coverImage && (
        <section className="bg-white pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden"
          >
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="w-[min(92%,1800px)] mx-auto mt-4">
            <p className="text-sm text-gray-500">{post.title}</p>
          </div>
        </section>
      )}

      {/* Article content — editorial measure */}
      <section className="pb-24 md:pb-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="max-w-2xl mx-auto text-lg leading-relaxed">
            <ReactMarkdown
              rehypePlugins={rehypePlugins}
              components={markdownComponents}
            >
              {post.content}
            </ReactMarkdown>

            {/* Interni linkovi blog -> komercijalne stranice */}
            <aside className="mt-14 border-t border-gray-200 pt-8 text-base">
              <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500 mb-4">
                Desk&Co u TOZ-u
              </p>
              <p className="text-gray-700 leading-relaxed">
                Tražite uredski prostor u Zagrebu? Pogledajte naš{" "}
                <Link href={route("longTerm")} className="font-semibold text-gray-900 underline underline-offset-4 decoration-2 hover:decoration-gray-400">
                  dugoročni najam ureda
                </Link>
                ,{" "}
                <Link href={route("coworking")} className="font-semibold text-gray-900 underline underline-offset-4 decoration-2 hover:decoration-gray-400">
                  coworking u Business Clubu
                </Link>{" "}
                ili{" "}
                <Link href={route("meetingRooms")} className="font-semibold text-gray-900 underline underline-offset-4 decoration-2 hover:decoration-gray-400">
                  sobe za sastanke
                </Link>{" "}
                — ili odmah{" "}
                <Link href={route("bookTour")} className="font-semibold text-gray-900 underline underline-offset-4 decoration-2 hover:decoration-gray-400">
                  rezervirajte obilazak
                </Link>
                .
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Related posts — hairline rows */}
      {relatedBlogs.length > 0 && (
        <section className="pb-24 md:pb-32 bg-white">
          <div className="w-[min(92%,1800px)] mx-auto">
            {/* Kicker */}
            <div className="mb-6 flex items-center gap-4" aria-hidden="true">
              <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                Blog
              </span>
              <span className="h-px flex-1 bg-gray-200" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 md:mb-12">
              Povezani članci
            </h2>

            <div>
              {relatedBlogs.map((relatedBlog) => (
                <Link
                  key={relatedBlog.slug}
                  href={`${route("blog")}/${relatedBlog.slug}`}
                  className="group flex items-center gap-6 md:gap-10 border-t border-gray-200 last:border-b py-6 md:py-8"
                >
                  {/* Date / category column */}
                  <div className="hidden md:block w-40 shrink-0 text-sm text-gray-500">
                    <p>{formatDate(relatedBlog.date)}</p>
                    {relatedBlog.category && (
                      <p className="mt-1 text-gray-500">
                        {relatedBlog.category}
                      </p>
                    )}
                  </div>

                  {/* Title */}
                  <div className="flex-1 min-w-0">
                    <p className="md:hidden text-sm text-gray-500 mb-2">
                      {metaLine(relatedBlog)}
                    </p>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 leading-snug group-hover:underline underline-offset-4 decoration-2">
                      {relatedBlog.title}
                    </h3>
                    <p className="hidden lg:block mt-2 text-gray-500 line-clamp-1 max-w-2xl">
                      {relatedBlog.excerpt}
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
                    {relatedBlog.coverImage && (
                      <Image
                        src={relatedBlog.coverImage}
                        alt={relatedBlog.title}
                        fill
                        sizes="160px"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default BlogDetailsContent;
