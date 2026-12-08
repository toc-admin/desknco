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
    <Link href={`${route("blog")}/${blog.slug}`} className="block h-full">
      <article className="group h-full glass-panel rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/20 hover:translate-y-[-2px]">
        {/* Slika */}
        <div className="relative overflow-hidden aspect-[4/3]">
          <Image
            alt={blog.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            src={blog.coverImage}
          />
          <span className="absolute top-4 left-4 glass-chip rounded-full px-3.5 py-1.5 text-xs text-cream">
            {blog.category}
          </span>
        </div>

        {/* Sadržaj */}
        <div className="p-6">
          <h3 className="text-xl text-cream font-light leading-snug mb-3 line-clamp-2">
            {blog.title}
          </h3>
          <p className="text-sm text-cream-dim font-light mb-5 line-clamp-2">
            {blog.excerpt}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-cream-dim/60">
            <span className="flex items-center gap-1.5">
              <BsPerson className="w-4 h-4" aria-hidden="true" />
              {blog.author}
            </span>
            <span className="flex items-center gap-1.5">
              <BsCalendar className="w-3.5 h-3.5" aria-hidden="true" />
              {formatDate(blog.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <BsClock className="w-3.5 h-3.5" aria-hidden="true" />
              {blog.readTime} min
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

const MarketInsights = () => {
  return (
    <section className="bg-night border-t border-white/10 py-20 md:py-28">
      <div className="shell">
        {/* Header */}
        <div className="flex items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-light tracking-[-0.02em] text-cream mb-4">
              Novosti i savjeti
            </h2>
            <p className="text-cream-dim font-light text-lg">
              Ostanite u toku s najnovijim vijestima iz Desk&Co
            </p>
          </div>

          <Link
            href={route("blog")}
            className="group hidden md:inline-flex items-center gap-2 text-cream hover:text-moss-light transition-colors whitespace-nowrap"
          >
            Sve novosti
            <BsArrowRight
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentBlogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <BlogPost blog={blog} />
            </motion.div>
          ))}
        </div>

        {/* Mobile "View All" button */}
        <div className="mt-12 text-center md:hidden">
          <Link
            href={route("blog")}
            className="inline-flex items-center gap-2 bg-moss text-cream font-medium px-7 py-3.5 rounded-full hover:bg-moss-deep hover:brightness-110 active:scale-[0.98]"
          >
            Sve novosti
            <BsArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MarketInsights;
