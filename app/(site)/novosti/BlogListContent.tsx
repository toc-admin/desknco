"use client";

import BlogPost from "@/components/BlogPost";
import { blogPosts } from "@/content/blog-data";

const BlogListContent = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-black/5 rounded-full text-sm font-medium text-gray-700 mb-6">
              Blog
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Novosti i{" "}
              <span className="font-editorial italic font-medium">savjeti</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Otkrijte priče, savjete i novosti iz svijeta Desk&Co i coworkinga
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="pb-24 md:pb-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((blog) => (
              <div key={blog.id}>
                <BlogPost blog={blog} />
              </div>
            ))}
          </div>

          {/* Empty state if no blogs */}
          {blogPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">
                Trenutno nema objavljenih članaka. Uskoro više!
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogListContent;
