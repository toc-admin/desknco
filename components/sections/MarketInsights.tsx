"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { BsArrowRight } from "react-icons/bs";
import { route } from "@/content/routes";

import blogOneImage from "@/assets/images/blog/reception.webp";
import blogTwoImage from "@/assets/images/blog/longTermRent.webp";
import blogThreeImage from "@/assets/images/blog/dayRent.webp";

type Blog = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: StaticImageData;
  author: string;
  date: string;
  readTime: number;
  category: string;
};

// 3 most recent posts (newest first), ported from legacy data/blogs.js
const recentBlogs: Blog[] = [
  {
    id: 6,
    slug: "rad-s-pogledom",
    title: "Rad s pogledom - kako prostor oblikuje produktivnost",
    excerpt:
      "Dizajn prostora ima ogroman utjecaj na motivaciju, fokus i zadovoljstvo. Pogledajte kako Desk&Co koristi dizajn za poticanje produktivnosti.",
    coverImage: blogThreeImage,
    author: "Leonardo Zovko",
    date: "2025-10-22",
    readTime: 9,
    category: "Dizajn",
  },
  {
    id: 5,
    slug: "fleksibilnost-nova-norma",
    title: "Fleksibilnost kao nova norma - zašto coworking mijenja pravila igre",
    excerpt:
      "U svijetu koji se brzo mijenja, tvrtke sve više traže fleksibilne prostore. Coworking postaje standard modernog poslovanja - evo zašto.",
    coverImage: blogTwoImage,
    author: "Leonardo Zovko",
    date: "2025-10-20",
    readTime: 8,
    category: "Trendovi",
  },
  {
    id: 4,
    slug: "novo-poglavlje-toz-deskco",
    title: "TOZ dobiva novo poglavlje - kako je nastao Desk&Co",
    excerpt:
      "Nekadašnja Tvornica olovaka Zagreb postala je dom modernog načina rada. Otkrijte kako je prostor povijesti pretvoren u suvremeni coworking i uredski koncept.",
    coverImage: blogOneImage,
    author: "Leonardo Zovko",
    date: "2025-10-18",
    readTime: 8,
    category: "Inspiracija",
  },
];

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("hr-HR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const MarketInsights = () => {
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

        {/* Article index rows */}
        <div className="border-b border-gray-200">
          {recentBlogs.map((blog) => (
            <Link
              key={blog.id}
              href={`${route("blog")}/${blog.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 border-t border-gray-200 py-8 md:py-10"
            >
              {/* Date + category */}
              <div className="sm:w-40 shrink-0 text-sm text-gray-500">
                <p>{formatDate(blog.date)}</p>
                <p className="mt-1">
                  {blog.category} · {blog.readTime} min
                </p>
              </div>

              {/* Title + excerpt */}
              <div className="flex-1 min-w-0">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug group-hover:underline underline-offset-4 decoration-2">
                  {blog.title}
                </h3>
                <p className="hidden md:block mt-2 text-gray-500 line-clamp-2 max-w-2xl">
                  {blog.excerpt}
                </p>
              </div>

              {/* Thumbnail */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative w-40 h-28 rounded-sm overflow-hidden shrink-0"
              >
                <Image
                  src={blog.coverImage}
                  alt={blog.title}
                  fill
                  sizes="160px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </Link>
          ))}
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

export default MarketInsights;
