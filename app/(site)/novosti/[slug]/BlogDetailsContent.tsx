"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { BsArrowLeft, BsCalendar, BsClock, BsPerson } from "react-icons/bs";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import BlogPost from "@/components/BlogPost";
import { route } from "@/content/routes";
import type { BlogPost as BlogPostData } from "@/content/blog-data";

type BlogDetailsContentProps = {
  post: BlogPostData;
  relatedBlogs: BlogPostData[];
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("hr-HR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const BlogDetailsContent = ({ post, relatedBlogs }: BlogDetailsContentProps) => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-12">
          {/* Back button */}
          <Link href={route("blog")}>
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 font-medium"
            >
              <BsArrowLeft />
              Natrag na novosti
            </motion.button>
          </Link>

          {/* Category badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="inline-block px-4 py-2 bg-black/5 rounded-full text-sm font-medium text-gray-700 mb-6">
              {post.category}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
          >
            {post.title}
          </motion.h1>

          {/* Excerpt */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-600 mb-8"
          >
            {post.excerpt}
          </motion.p>

          {/* Meta info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center gap-6 pb-8 border-b border-gray-200"
          >
            <div className="flex items-center gap-2 text-gray-600">
              <BsPerson className="w-5 h-5" />
              <span className="font-medium">{post.author}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <BsCalendar className="w-4 h-4" />
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <BsClock className="w-4 h-4" />
              <span>{post.readingTime} min čitanja</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cover Image */}
      <section className="pb-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src={post.coverImage}
              alt={post.title}
              priority
              className="w-full h-[400px] md:h-[600px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="prose prose-lg max-w-none"
          >
            <ReactMarkdown
              rehypePlugins={[rehypeSanitize]}
              components={{
                h1: ({ node, ...props }) => (
                  <h1
                    className="text-3xl md:text-4xl font-bold text-gray-900 mt-8 mb-4"
                    {...props}
                  />
                ),
                h2: ({ node, ...props }) => (
                  <h2
                    className="text-2xl md:text-3xl font-bold text-gray-900 mt-7 mb-3"
                    {...props}
                  />
                ),
                h3: ({ node, ...props }) => (
                  <h3
                    className="text-xl md:text-2xl font-bold text-gray-900 mt-6 mb-3"
                    {...props}
                  />
                ),
                p: ({ node, ...props }) => (
                  <p className="text-gray-700 leading-relaxed mb-4" {...props} />
                ),
                ul: ({ node, ...props }) => (
                  <ul
                    className="list-disc pl-6 mb-4 space-y-2 text-gray-700"
                    {...props}
                  />
                ),
                ol: ({ node, ...props }) => (
                  <ol
                    className="list-decimal pl-6 mb-4 space-y-2 text-gray-700"
                    {...props}
                  />
                ),
                strong: ({ node, ...props }) => (
                  <strong className="font-bold text-gray-900" {...props} />
                ),
                a: ({ node, ...props }) => (
                  <a
                    className="text-blue-600 hover:text-blue-800 underline"
                    {...props}
                  />
                ),
                blockquote: ({ node, ...props }) => (
                  <blockquote
                    className="border-l-4 border-gray-300 pl-4 py-2 mb-4 italic text-gray-600"
                    {...props}
                  />
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </motion.div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedBlogs.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
              Povezani članci
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {relatedBlogs.map((relatedBlog) => (
                <BlogPost key={relatedBlog.id} blog={relatedBlog} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default BlogDetailsContent;
