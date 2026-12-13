
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Search,
  Sparkles,
  MessageCircle,
  X,
} from "lucide-react";

import BlogCard from "../../components/blog/BlogCard";
import { blogs, blogCategories } from "./blogData";

const WHATSAPP_URL = "https://wa.me/917007821129";

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");

  // Find the featured article
  const featuredBlog = blogs.find((blog) => blog.featured);

  // Filter articles based on category and search query
  const filteredBlogs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All Articles" ||
        blog.category === activeCategory;

      const searchableContent = [
        blog.title,
        blog.description,
        blog.category,
        ...(blog.keywords || []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query || searchableContent.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Avoid displaying the featured article twice
  const remainingBlogs = filteredBlogs.filter(
    (blog) => blog.slug !== featuredBlog?.slug
  );

  // Show featured article only on the default listing view
  const showFeatured =
    activeCategory === "All Articles" &&
    searchQuery.trim() === "" &&
    featuredBlog;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-blue-950 px-4 py-20 text-white sm:py-24">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-red-600/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red-500/70 to-transparent" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-300/25 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-200">
              <Sparkles size={16} className="text-red-300" />
              SD COMPUTERS Knowledge Centre
            </div>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Technology,
              <span className="block text-red-400">
                explained simply.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Practical computer tips, laptop buying guides, troubleshooting
              advice and technology insights to help you make smarter
              decisions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <BookOpen size={17} className="text-red-300" />
                Helpful technology guides
              </span>

              <span className="hidden h-1 w-1 rounded-full bg-slate-500 sm:block" />

              <span>By SD COMPUTERS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="px-4 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl">

          {/* Section Heading and Search */}
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-600">
                Explore our articles
              </p>

              <h2 className="text-3xl font-extrabold text-blue-950 sm:text-4xl">
                Latest from our blog
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
                Discover useful guides and straightforward answers to
                everyday technology questions.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full lg:max-w-md">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search laptop guides, repairs, CCTV..."
                aria-label="Search blog articles"
                className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-12 text-sm text-slate-800 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-red-600"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          {/* Category Filters */}
          <div className="mb-10 flex flex-wrap gap-3">
            {blogCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-blue-950 text-white shadow-md shadow-blue-950/20 ring-1 ring-red-500"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-red-300 hover:text-red-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Featured Article */}
          {showFeatured && (
            <div className="mb-14">
              <div className="mb-5 flex items-center gap-2">
                <Sparkles size={18} className="text-red-600" />
                <h3 className="text-lg font-bold text-blue-950">
                  Featured Article
                </h3>
              </div>

              <BlogCard blog={featuredBlog} featured />
            </div>
          )}

          {/* Article Grid Heading */}
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-blue-950">
                {searchQuery || activeCategory !== "All Articles"
                  ? "Matching Articles"
                  : "More to Explore"}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {filteredBlogs.length}{" "}
                {filteredBlogs.length === 1 ? "article" : "articles"} found
              </p>
            </div>
          </div>

          {/* Articles Grid */}
          {remainingBlogs.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {remainingBlogs.map((blog) => (
                <BlogCard key={blog.slug} blog={blog} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="rounded-2xl border border-dashed border-blue-200 bg-white px-6 py-16 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-900">
                <Search size={25} />
              </div>

              <h3 className="text-xl font-bold text-blue-950">
                No articles found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
                We couldn't find any articles matching your search.
                Try another keyword or select a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Articles");
                }}
                className="mt-6 rounded-lg bg-blue-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-600"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Business CTA */}
      <section className="px-4 pb-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-blue-950 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-red-500/15 blur-3xl" />
          <div className="relative">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-red-300">
            Local support, friendly advice
          </p>
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Need help with your computer?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            From laptop repairs and upgrades to CCTV installation and
            computer solutions, SD COMPUTERS is here to help.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-700"
          >
            <MessageCircle size={19} />
            Contact Us on WhatsApp
            <ArrowRight size={17} />
          </a>

          <p className="mt-5 text-xs text-blue-200">
            Technology Made Simple. Quality You Can Trust.
          </p>
          </div>
        </div>
      </section>
    </main>
  );
}
