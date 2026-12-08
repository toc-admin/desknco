"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { BsArrowRight, BsCalendar, BsClock, BsPerson } from "react-icons/bs";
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

const BlogPost = ({ blog }: { blog: Blog }) => {
  return (
    <Link href={`${route("blog")}/${blog.slug}`}>
      <div className="group cursor-pointer">
        <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-4">
          <Image
            alt={blog.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            src={blog.coverImage}
          />

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-900">
              {blog.category}
            </span>
          </div>

          {/* Content overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h3 className="font-bold text-white text-xl mb-3 leading-tight line-clamp-2">
              {blog.title}
            </h3>

            <p className="text-sm text-white/80 mb-4 line-clamp-2">
              {blog.excerpt}
            </p>

            {/* Meta info */}
            <div className="flex items-center gap-4 text-xs text-white/70">
              <div className="flex items-center gap-1.5">
                <BsPerson className="w-4 h-4" />
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BsCalendar className="w-3.5 h-3.5" />
                <span>{formatDate(blog.date)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BsClock className="w-3.5 h-3.5" />
                <span>{blog.readTime} min</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

const MarketInsights = () => {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display font-medium text-4xl md:text-5xl text-ink mb-4 leading-[1.1]"
            >
              Novosti i savjeti
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600"
            >
              Ostanite u toku s najnovijim vijestima iz Desk&Co
            </motion.p>
          </div>

          <Link href={route("blog")}>
            <button className="hidden md:flex items-center gap-2 text-gray-900 font-semibold hover:gap-3 transition-all">
              Sve novosti
              <BsArrowRight />
            </button>
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentBlogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <BlogPost blog={blog} />
            </motion.div>
          ))}
        </div>

        {/* Mobile "View All" button */}
        <div className="mt-12 text-center md:hidden">
          <Link href={route("blog")}>
            <button className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all">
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
