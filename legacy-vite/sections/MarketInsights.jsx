import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";
import BlogPost from "../components/BlogPost";
import { getRecentBlogs } from "../data/blogs";
import { ROUTES } from "../config/routes";

const MarketInsights = () => {
  const recentBlogs = getRecentBlogs(3);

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
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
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

          <Link to={ROUTES.BLOG}>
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
          <Link to={ROUTES.BLOG}>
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