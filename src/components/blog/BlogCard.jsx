
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3 } from "lucide-react";

export default function BlogCard({ blog, featured = false }) {
  const formattedDate = blog.publishedAt
    ? new Date(`${blog.publishedAt}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/10 ${
        featured
          ? "lg:grid lg:grid-cols-2 lg:items-center"
          : "flex h-full flex-col"
      }`}
    >
      <div className="absolute inset-x-0 top-0 z-10 h-1 bg-red-600" />

      {/* Blog cover image */}
      <Link
        to={`/blogs/${blog.slug}`}
        className={`relative block overflow-hidden ${
          featured ? "lg:h-full" : ""
        }`}
        aria-label={`Read ${blog.title}`}
      >
        <img
          src={blog.coverImage}
          alt={blog.coverAlt || blog.title}
          loading={featured ? "eager" : "lazy"}
          className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            featured ? "h-64 sm:h-80 lg:h-full lg:min-h-[360px]" : "h-56"
          }`}
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-950/35 via-transparent to-transparent" />

        {/* Category label */}
        <span className="absolute left-4 top-5 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-xs font-bold text-blue-900 shadow-sm">
          {blog.category}
        </span>
      </Link>

      {/* Blog information */}
      <div
        className={`flex flex-1 flex-col p-5 sm:p-6 ${
          featured ? "lg:p-8 xl:p-10" : ""
        }`}
      >
        {/* Publication date and reading time */}
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500">
          {formattedDate && <span>{formattedDate}</span>}

          {blog.readTime && (
            <span className="inline-flex items-center gap-1.5 text-blue-800">
              <Clock3 size={14} />
              {blog.readTime}
            </span>
          )}
        </div>

        {/* Blog title */}
        <h2
          className={`mb-3 font-bold leading-snug text-blue-950 transition-colors group-hover:text-red-600 ${
            featured ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          <Link to={`/blogs/${blog.slug}`}>
            {blog.title}
          </Link>
        </h2>

        {/* Blog description */}
        <p className="mb-6 flex-1 text-sm leading-7 text-slate-600">
          {blog.description}
        </p>

        {/* Read article link */}
        <Link
          to={`/blogs/${blog.slug}`}
          className="inline-flex w-fit items-center gap-2 text-sm font-bold text-blue-800 transition-all hover:gap-3 hover:text-red-600"
        >
          Read Article
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}
