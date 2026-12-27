import { createPageMetadata } from "@/lib/social-metadata";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getJournalPosts } from "@/lib/markdown";
import ArticleArchive from "@/components/articles/ArticleArchive";

export const metadata = createPageMetadata({
  title: "Technical Journal",
  description:
    "Technical articles, project documentation and learning notes by Scott Diemer covering Linux, networking, server administration, web development and information technology.",
  path: "/journal/",
});

export default function JournalPage() {
  const articles = getJournalPosts();

  return (
    <>
      {/* Page Introduction */}
      <section className="bg-forest text-white">
        <div className="site-container py-12 text-center md:py-16">
          <Link
            href="/technology/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-gold"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back to Technology
          </Link>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Technical Journal
          </p>

          <h1 className="text-4xl leading-tight text-white sm:text-5xl">
            Learning Through
            <span className="mt-2 block text-gold">Practical Experience.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            Technical documentation, hands-on projects, troubleshooting
            experiences and notes from my ongoing exploration of information
            technology.
          </p>
        </div>
      </section>

      {/* Article Library */}
      <section className="bg-white py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="mb-8">
            <p className="section-label mb-3">Article Library</p>

            <h2 className="text-3xl md:text-4xl">
              Explore the Technical Journal
            </h2>

            <p className="mt-3 max-w-2xl text-charcoal/80">
              Browse {articles.length} articles covering technical projects,
              independent study and practical problem-solving. Select a category
              to explore a particular area of interest.
            </p>
          </div>

          <ArticleArchive
            articles={articles}
            basePath="/journal/"
            emptyTitle="No Journal Articles Found"
            emptyMessage="There are currently no technical journal articles to display."
          />
        </div>
      </section>

      {/* Technology CTA */}
      <section className="bg-forest py-10 text-white sm:py-14 md:py-16">
        <div className="site-container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Continuous Learning
          </p>

          <h2 className="text-3xl text-white md:text-4xl">
            Knowledge Through Experience.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/85">
            Exploring technology, developing practical skills and applying what
            I learn to real-world challenges.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/technology/"
              className="rounded-md bg-cream px-6 py-3 text-sm font-semibold text-forest hover:bg-white"
            >
              Explore My Technical Background
            </Link>

            <Link
              href="/contact/"
              className="rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
