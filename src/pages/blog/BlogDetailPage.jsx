
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MessageCircle,
  ChevronRight,
  BookOpen,
} from "lucide-react";

import { blogs, getBlogBySlug } from "./blogData";
import BlogCard from "../../components/blog/BlogCard";

const WHATSAPP_URL = "https://wa.me/917007821129";

export default function BlogDetailPage() {
  const { slug } = useParams();

  const blog = getBlogBySlug(slug);

  // Related articles: other articles from the same category first
  const relatedBlogs = blog
    ? blogs
        .filter((item) => item.slug !== blog.slug)
        .sort((a, b) => {
          if (a.category === blog.category) return -1;
          if (b.category === blog.category) return 1;
          return 0;
        })
        .slice(0, 3)
    : [];

  // SEO metadata
  useEffect(() => {
    if (!blog) return;

    const previousTitle = document.title;

    document.title = `${blog.title} | SD COMPUTERS`;

    const setMeta = (name, content, attribute = "name") => {
      let element = document.head.querySelector(
        `meta[${attribute}="${name}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    setMeta("description", blog.description);
    setMeta("keywords", (blog.keywords || []).join(", "));
    setMeta("og:title", blog.title, "property");
    setMeta("og:description", blog.description, "property");
    setMeta("og:type", "article", "property");
    setMeta(
      "og:image",
      new URL(blog.coverImage, window.location.origin).href,
      "property"
    );
    setMeta(
      "og:url",
      window.location.href,
      "property"
    );

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", blog.title);
    setMeta("twitter:description", blog.description);
    setMeta(
      "twitter:image",
      new URL(blog.coverImage, window.location.origin).href
    );

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", window.location.href);

    return () => {
      document.title = previousTitle;
    };
  }, [blog]);

  // Handle invalid article URLs
  if (!blog) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-blue-50 px-4">
        <div className="max-w-lg text-center">
          <BookOpen
            size={48}
            className="mx-auto mb-5 text-red-600"
          />

          <h1 className="text-3xl font-bold text-blue-950">
            Article Not Found
          </h1>

          <p className="mt-4 text-slate-600">
            Sorry, this article may have been removed or the link
            may be incorrect.
          </p>

          <Link
            to="/blogs"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-950 px-6 py-3 font-bold text-white transition hover:bg-red-600"
          >
            <ArrowLeft size={18} />
            Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  // Article structured data for search engines
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.description,
    image: new URL(blog.coverImage, window.location.origin).href,
    datePublished: blog.publishedAt,
    dateModified: blog.updatedAt || blog.publishedAt,
    author: {
      "@type": "Organization",
      name: "SD COMPUTERS",
      url: "https://sd-computers.in/",
    },
    publisher: {
      "@type": "Organization",
      name: "SD COMPUTERS",
      url: "https://sd-computers.in/",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": window.location.href,
    },
  };

  return (
    <main className="min-h-screen bg-white">

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* Breadcrumb Navigation */}
      <div className="border-b border-blue-100 bg-blue-50/70 px-4 py-4">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link to="/" className="transition hover:text-red-600">
            Home
          </Link>

          <ChevronRight size={15} />

          <Link to="/blogs" className="transition hover:text-red-600">
            Blog
          </Link>

          <ChevronRight size={15} />

          <span className="max-w-[220px] truncate font-medium text-blue-950">
            {blog.title}
          </span>
        </div>
      </div>

      {/* Article Header */}
      <header className="px-4 pb-10 pt-12 sm:pt-16">
        <div className="mx-auto max-w-4xl">

          <Link
            to="/blogs"
            className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-blue-800 transition hover:text-red-600"
          >
            <ArrowLeft size={17} />
            All Articles
          </Link>

          <div className="mb-5">
            <span className="rounded-full border border-red-100 bg-red-50 px-4 py-2 text-xs font-bold uppercase tracking-wide text-red-700">
              {blog.category}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-blue-950 sm:text-4xl lg:text-5xl">
            {blog.title}
          </h1>

          <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
            {blog.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-blue-100 pb-7 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <BookOpen size={17} className="text-red-600" />
              SD COMPUTERS
            </span>

            <span className="inline-flex items-center gap-2">
              <CalendarDays size={17} className="text-red-600" />
              {new Date(`${blog.publishedAt}T00:00:00`).toLocaleDateString(
                "en-IN",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              )}
            </span>

            {blog.readTime && (
              <span className="inline-flex items-center gap-2">
                <Clock3 size={17} className="text-red-600" />
                {blog.readTime}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Cover Image */}
      <section className="px-4">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-blue-100 shadow-xl shadow-blue-950/10">
          <img
            src={blog.coverImage}
            alt={blog.coverAlt || blog.title}
            fetchPriority="high"
            className="max-h-[520px] w-full object-cover"
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">

          {/* Introduction */}
          <div className="mb-12">
            <p className="border-l-4 border-red-500 pl-5 text-lg leading-9 text-slate-700">
              {blog.intro}
            </p>
          </div>

          {/* Article Sections */}
          <div className="space-y-12">
            {blog.sections?.map((section, index) => (
              <section key={`${section.heading}-${index}`}>

                <h2 className="mb-5 border-l-4 border-red-500 pl-4 text-2xl font-bold leading-snug text-blue-950 sm:text-3xl">
                  {section.heading}
                </h2>

                {section.image && (
                  <figure className="mb-6 overflow-hidden rounded-2xl border border-blue-100 shadow-md shadow-blue-950/5">
                    <img
                      src={section.image}
                      alt={section.imageAlt || section.heading}
                      loading="lazy"
                      className="max-h-[420px] w-full object-cover"
                    />
                  </figure>
                )}

                {section.paragraphs?.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className="mb-5 whitespace-pre-line text-base leading-8 text-slate-700"
                  >
                    {paragraph}
                  </p>
                ))}

                {/* Optional comparison table */}
                {section.comparison?.length > 0 && (
                  <div className="mt-7 overflow-x-auto rounded-xl border border-blue-100 shadow-sm">
                    <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                      <thead className="bg-blue-950">
                        <tr>
                          <th className="px-5 py-4 font-bold text-white">
                            Factor
                          </th>
                          <th className="px-5 py-4 font-bold text-white">
                            Option 1
                          </th>
                          <th className="px-5 py-4 font-bold text-white">
                            Option 2
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {section.comparison.map((item, itemIndex) => (
                          <tr
                            key={itemIndex}
                            className="border-t border-blue-100 even:bg-blue-50/50"
                          >
                            <td className="px-5 py-4 font-semibold text-blue-950">
                              {item.factor}
                            </td>

                            <td className="px-5 py-4 leading-6 text-slate-600">
                              {item.new}
                            </td>

                            <td className="px-5 py-4 leading-6 text-slate-600">
                              {item.refurbished}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Conclusion */}
          {blog.conclusion && (
            <section className="relative mt-14 overflow-hidden rounded-2xl bg-blue-950 p-6 text-white shadow-lg sm:p-8">
              <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-red-500/15 blur-3xl" />
              <div className="relative">
              <h2 className="mb-4 text-2xl font-bold text-white">
                Final Thoughts
              </h2>

              <p className="whitespace-pre-line text-base leading-8 text-blue-100">
                {blog.conclusion}
              </p>
              </div>
            </section>
          )}

          {/* Frequently Asked Questions */}
          {blog.faqs?.length > 0 && (
            <section className="mt-14">
              <h2 className="mb-7 border-l-4 border-red-500 pl-4 text-2xl font-bold text-blue-950 sm:text-3xl">
                Frequently Asked Questions
              </h2>

              <div className="space-y-4">
                {blog.faqs.map((faq, index) => (
                  <details
                    key={index}
                    className="group rounded-xl border border-blue-100 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
                  >
                    <summary className="cursor-pointer list-none pr-6 font-semibold text-blue-950 marker:hidden transition-colors hover:text-red-600">
                      <span className="flex items-center justify-between gap-4">
                        {faq.question}

                        <span className="text-xl text-red-600 transition-transform group-open:rotate-45">
                          +
                        </span>
                      </span>
                    </summary>

                    <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* WhatsApp CTA */}
          <section className="relative mt-14 overflow-hidden rounded-2xl bg-blue-950 p-7 text-white shadow-lg sm:p-9">
            <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-red-500/15 blur-3xl" />
            <div className="relative">
            <h2 className="text-2xl font-bold">
              Need expert computer assistance?
            </h2>

            <p className="mt-3 text-sm leading-7 text-blue-100">
              Contact SD COMPUTERS for laptop sales, computer repairs,
              SSD and RAM upgrades, CCTV installation and other IT solutions.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={19} />
              Chat with Us on WhatsApp
              <ArrowRight size={17} />
            </a>
            </div>
          </section>

        </div>
      </section>

      {/* Related Articles */}
      {relatedBlogs.length > 0 && (
        <section className="border-t border-blue-100 bg-blue-50/60 px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-7xl">

            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-600">
                  Keep learning
                </p>

                <h2 className="text-2xl font-bold text-blue-950 sm:text-3xl">
                  Related Articles
                </h2>
              </div>

              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-800 transition hover:text-red-600"
              >
                View All Articles
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {relatedBlogs.map((relatedBlog) => (
                <BlogCard
                  key={relatedBlog.slug}
                  blog={relatedBlog}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
