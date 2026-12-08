import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import transition from "../transition";
import { Helmet } from "react-helmet";
import { BsArrowLeft, BsCalendar, BsClock, BsPerson } from "react-icons/bs";
import { getBlogBySlug, getRecentBlogs } from "../data/blogs";
import BlogPost from "../components/BlogPost";
import NotFound from "./NotFound";
import ReactMarkdown from "react-markdown";

const BlogDetails = () => {
  const { slug } = useParams();
  const blog = getBlogBySlug(slug);
  const relatedBlogs = getRecentBlogs(3).filter(b => b.id !== blog?.id).slice(0, 2);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("hr-HR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (!blog) return <NotFound />;

  return (
    <>
      <Helmet>
  {/* Basic SEO */}
  <title>{`${blog.title} - Desk&Co Blog`}</title>
  <meta name="description" content={blog.excerpt} />
  <link rel="canonical" href={`https://www.desknco.com/novosti/${blog.slug}`} />

  {/* Open Graph (Facebook, LinkedIn, etc.) */}
  <meta property="og:title" content={blog.title} />
  <meta property="og:description" content={blog.excerpt} />
  <meta property="og:image" content={blog.coverImage} />
  <meta property="og:url" content={`https://www.desknco.com/novosti/${blog.slug}`} />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Desk&Co" />
  <meta property="article:published_time" content={blog.date} />
  <meta property="article:author" content="Desk&Co" />

  {/* Twitter Cards */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={blog.title} />
  <meta name="twitter:description" content={blog.excerpt} />
  <meta name="twitter:image" content={blog.coverImage} />
  <meta name="twitter:site" content="@DeskAndCo" /> {/* možeš staviti pravi handle ako ga imate */}

  {/* Schema.org / Structured Data */}
  <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": blog.title,
      "image": blog.coverImage,
      "author": {
        "@type": "Organization",
        "name": "Desk&Co"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Desk&Co",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.desknco.com/logo.png"
        }
      },
      "datePublished": blog.date,
      "description": blog.excerpt,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://www.desknco.com/novosti/${blog.slug}`
      }
    })}
  </script>
</Helmet>


      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-12">
          {/* Back button */}
          <Link to="/novosti">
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
              {blog.category}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
          >
            {blog.title}
          </motion.h1>

          {/* Excerpt */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-600 mb-8"
          >
            {blog.excerpt}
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
              <span className="font-medium">{blog.author}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <BsCalendar className="w-4 h-4" />
              <span>{formatDate(blog.date)}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <BsClock className="w-4 h-4" />
              <span>{blog.readTime} min čitanja</span>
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
            <img
              src={blog.coverImage}
              alt={blog.title}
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
              components={{
                h1: ({ node, ...props }) => (
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-8 mb-4" {...props} />
                ),
                h2: ({ node, ...props }) => (
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-7 mb-3" {...props} />
                ),
                h3: ({ node, ...props }) => (
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-6 mb-3" {...props} />
                ),
                p: ({ node, ...props }) => (
                  <p className="text-gray-700 leading-relaxed mb-4" {...props} />
                ),
                ul: ({ node, ...props }) => (
                  <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700" {...props} />
                ),
                ol: ({ node, ...props }) => (
                  <ol className="list-decimal pl-6 mb-4 space-y-2 text-gray-700" {...props} />
                ),
                strong: ({ node, ...props }) => (
                  <strong className="font-bold text-gray-900" {...props} />
                ),
                a: ({ node, ...props }) => (
                  <a className="text-blue-600 hover:text-blue-800 underline" {...props} />
                ),
                blockquote: ({ node, ...props }) => (
                  <blockquote className="border-l-4 border-gray-300 pl-4 py-2 mb-4 italic text-gray-600" {...props} />
                ),
              }}
            >
              {blog.content}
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

export default transition(BlogDetails);