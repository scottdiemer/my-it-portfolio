import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/social-metadata";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { getAllInsights } from "@/lib/insights";
import FeaturedArticle from "@/components/articles/FeaturedArticle";
import ArticleArchive from "@/components/articles/ArticleArchive";
import ArticleGrid from "@/components/articles/ArticleGrid";

export const metadata = createPageMetadata({
  title: "Industry Insights",
  description:
    "Perspectives on the pet industry, independent retail, brand development, distribution relationships and consultative sales from Scott Diemer.",
  path: "/insights/",
  socialDescription:
    "Pet industry perspectives on brand development, independent retail, consultative sales and lasting business relationships.",
});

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

            <FeaturedArticle article={featuredArticle} basePath="/insights/" />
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
            articles.length >= 8 ? (
              <ArticleArchive
                articles={remainingArticles}
                basePath="/insights/"
              />
            ) : (
              <ArticleGrid articles={remainingArticles} basePath="/insights/" />
            )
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
              href={siteConfig.linkedin}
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
