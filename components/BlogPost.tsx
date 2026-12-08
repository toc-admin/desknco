import Link from "next/link";
import Image from "next/image";
import { BsCalendar, BsClock, BsPerson } from "react-icons/bs";
import { route } from "@/content/routes";
import type { BlogPost as BlogPostData } from "@/content/blog-data";

type BlogPostProps = {
  blog: BlogPostData;
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("hr-HR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const BlogPost = ({ blog }: BlogPostProps) => {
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
                <span>{blog.readingTime} min</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BlogPost;
