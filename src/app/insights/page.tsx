import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Clock } from "lucide-react";
import { getAllInsights, type InsightMetadata } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Industry Insights",
  description:
    "Perspectives on the pet industry, independent retail, brand development, distribution relationships and consultative sales from Scott Diemer.",
};

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

function ArticleDetails({ article }: { article: InsightMetadata }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-charcoal/70">
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays size={14} aria-hidden="true" />
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </span>

      <span className="inline-flex items-center gap-1.5">
        <Clock size={14} aria-hidden="true" />
        {article.readingTime} min read
      </span>
    </div>
  );
}

export default function InsightsPage() {
  const articles = getAllInsights();

  const featuredArticle =
    articles.find((article) => article.featured) ?? articles[0];

  const remainingArticles = articles.filter(
    (article) => article.slug !== featuredArticle?.slug,
  );

  return (
    <>
      {/* Page Introduction */}
      <section className="bg-forest text-white">
        <div className="site-container py-12 text-center md:py-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Industry Insights
          </p>

          <h1 className="text-4xl leading-tight text-white sm:text-5xl">
            Perspectives from
            <span className="mt-2 block text-gold">the Retail Side.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            Thoughts on independent retail, pet industry relationships, brand
            development and the opportunities that exist when manufacturers,
            distributors and retailers work together.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-white py-9 sm:py-12">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label mb-3">Experience Meets Perspective</p>

            <h2 className="text-3xl md:text-4xl">
              Lessons from the Pet Industry
            </h2>

            <p className="mt-5 text-charcoal/80">
              Having spent more than three decades working in independent
              retail, I have seen how purchasing decisions, product education,
              sales representation and business relationships influence the
              success of pet industry brands.
            </p>

            <p className="mt-3 text-charcoal/80">
              These articles share practical observations, lessons learned and
              ideas for building stronger partnerships throughout the industry.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="bg-cream py-9 sm:py-12 md:py-16">
          <div className="site-container">
            <p className="section-label mb-5">Featured Insight</p>

            <article
              className={`overflow-hidden rounded-xl border border-forest/10 bg-white shadow-sm ${
                featuredArticle.image ? "grid lg:grid-cols-2" : ""
              }`}
            >
              {featuredArticle.image && (
                <div className="relative aspect-[3/2] overflow-hidden lg:aspect-auto lg:min-h-[340px]">
                  <Image
                    src={featuredArticle.image}
                    alt={featuredArticle.imageAlt ?? featuredArticle.title}
                    fill
                    sizes="(max-width: 1023px) 90vw, 550px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-sage">
                  {featuredArticle.category}
                </p>

                <h2 className="text-2xl leading-tight sm:text-3xl md:text-4xl">
                  <Link
                    href={`/insights/${featuredArticle.slug}/`}
                    className="hover:text-sage"
                  >
                    {featuredArticle.title}
                  </Link>
                </h2>

                <div className="mt-4">
                  <ArticleDetails article={featuredArticle} />
                </div>

                <p className="mt-5 leading-relaxed text-charcoal/80">
                  {featuredArticle.summary}
                </p>

                <div className="mt-7">
                  <Link
                    href={`/insights/${featuredArticle.slug}/`}
                    className="btn-primary gap-2"
                  >
                    Read Article
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Article Library */}
      <section className="bg-white py-9 sm:py-12 md:py-16">
        <div className="site-container">
          <div className="mb-8">
            <p className="section-label mb-3">Article Library</p>

            <h2 className="text-3xl md:text-4xl">Latest Insights</h2>

            <p className="mt-3 max-w-2xl text-charcoal/80">
              Exploring the relationships, decisions and strategies that shape
              independent retail and the broader pet industry.
            </p>
          </div>

          {remainingArticles.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {remainingArticles.map((article) => (
                <article
                  key={article.slug}
                  className="flex flex-col overflow-hidden rounded-xl border border-forest/10 bg-cream transition-shadow hover:shadow-md"
                >
                  {article.image && (
                    <Link
                      href={`/insights/${article.slug}/`}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="relative block aspect-[3/2] overflow-hidden"
                    >
                      <Image
                        src={article.image}
                        alt={article.imageAlt ?? ""}
                        fill
                        sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 350px"
                        className="object-cover"
                      />
                    </Link>
                  )}

                  <div className="flex grow flex-col p-6">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-sage">
                      {article.category}
                    </p>

                    <h3 className="text-xl leading-snug sm:text-2xl">
                      <Link
                        href={`/insights/${article.slug}/`}
                        className="hover:text-sage"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <div className="mt-4">
                      <ArticleDetails article={article} />
                    </div>

                    <p className="mt-4 mb-6 grow text-sm leading-relaxed text-charcoal/80">
                      {article.summary}
                    </p>

                    <Link
                      href={`/insights/${article.slug}/`}
                      className="inline-flex items-center gap-2 self-start text-sm font-semibold text-forest hover:text-sage"
                    >
                      Read Article
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-forest/10 bg-cream px-6 py-12 text-center">
              <div className="mb-4 inline-flex rounded-full bg-white p-4 text-sage">
                <BookOpen size={30} strokeWidth={1.5} aria-hidden="true" />
              </div>

              <h3 className="text-2xl">More Insights Coming Soon</h3>

              <p className="mx-auto mt-3 max-w-lg text-sm text-charcoal/75">
                New articles exploring the pet industry, independent retail and
                business relationships will be published here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* LinkedIn CTA */}
      <section className="bg-forest py-10 text-white sm:py-14 md:py-16">
        <div className="site-container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Continue the Conversation
          </p>

          <h2 className="text-3xl text-white md:text-4xl">
            Stronger Relationships. Better Business.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/85">
            I welcome conversations with pet industry professionals who share an
            interest in independent retail, brand growth and building meaningful
            business relationships.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="https://www.linkedin.com/in/scott-diemer-6b76241b8/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-cream px-6 py-3 text-sm font-semibold text-forest hover:bg-white"
            >
              Connect on LinkedIn
            </a>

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
