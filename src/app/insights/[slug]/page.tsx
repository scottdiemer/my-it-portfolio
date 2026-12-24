import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { getAllInsights, getInsightBySlug } from "@/lib/insights";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllInsights().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.summary,
    alternates: {
      canonical: `/insights/${slug}/`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      url: `/insights/${slug}/`,
      publishedTime: article.date,
      authors: ["Scott Diemer"],
      ...(article.image
        ? {
            images: [
              {
                url: article.image,
                alt: article.imageAlt ?? article.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: article.image ? "summary_large_image" : "summary",
      title: article.title,
      description: article.summary,
      ...(article.image ? { images: [article.image] } : {}),
    },
  };
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getAllInsights()
    .filter((item) => item.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === article.category) -
        Number(a.category === article.category),
    )
    .slice(0, 3);

  return (
    <>
      {/* Article Header */}
      <section className="bg-forest text-white">
        <div className="site-container py-10 sm:py-14 md:py-16">
          <div className="mx-auto max-w-4xl">
            <Link
              href="/insights/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-gold"
            >
              <ArrowLeft size={17} aria-hidden="true" />
              Back to Industry Insights
            </Link>

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {article.category}
            </p>

            <h1 className="text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
              {article.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
              {article.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/80">
              <span className="font-semibold text-white">By Scott Diemer</span>

              <span className="inline-flex items-center gap-2">
                <CalendarDays size={16} aria-hidden="true" />

                <time dateTime={article.date}>{formatDate(article.date)}</time>
              </span>

              <span className="inline-flex items-center gap-2">
                <Clock size={16} aria-hidden="true" />
                {article.readingTime} min read
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="bg-white py-8 sm:py-12 md:py-16">
        <div className="site-container">
          <article className="mx-auto max-w-3xl">
            {/* Optional Cover Image */}
            {article.image && (
              <figure className="mb-9 md:mb-12">
                <div className="relative aspect-3/2 overflow-hidden rounded-xl">
                  <Image
                    src={article.image}
                    alt={article.imageAlt ?? article.title}
                    fill
                    loading="eager"
                    sizes="(max-width: 767px) 90vw, 768px"
                    className="object-cover"
                  />
                </div>
              </figure>
            )}

            {/* Markdown Content */}
            <div
              className="
                prose prose-lg max-w-none
                prose-headings:font-display
                prose-headings:font-semibold
                prose-headings:text-forest
                prose-p:text-charcoal/90
                prose-p:leading-relaxed
                prose-a:font-medium
                prose-a:text-sage
                hover:prose-a:text-forest
                prose-strong:text-forest
                [--tw-prose-bullets:var(--color-sage)]
                prose-blockquote:border-gold
                prose-blockquote:text-forest
                prose-blockquote:font-display
                prose-blockquote:not-italic
                prose-hr:border-forest/15
                prose-img:rounded-lg
              "
              dangerouslySetInnerHTML={{
                __html: article.content,
              }}
            />

            {/* Author Information */}
            <aside className="mt-12 border-t border-forest/15 pt-8">
              <div className="flex flex-col items-start gap-5 rounded-xl bg-cream p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src="/images/personal/scott-portrait.webp"
                    alt="Scott Diemer"
                    fill
                    sizes="96px"
                    className="object-cover object-[center_15%]"
                  />
                </div>

                <div>
                  <p className="section-label mb-2">About the Author</p>

                  <h2 className="text-2xl">Scott Diemer</h2>

                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                    Pet industry professional with more than three decades of
                    independent retail experience in purchasing, product
                    education, brand development and industry relationships.
                  </p>

                  <Link
                    href="/about/"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-sage"
                  >
                    More About My Background
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </article>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="bg-cream py-10 sm:py-14 md:py-16">
          <div className="site-container">
            <p className="section-label mb-3">Continue Reading</p>

            <h2 className="text-3xl md:text-4xl">More Industry Insights</h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((item) => (
                <article
                  key={item.slug}
                  className="flex flex-col overflow-hidden rounded-xl border border-forest/10 bg-white transition-shadow hover:shadow-md"
                >
                  {item.image && (
                    <Link
                      href={`/insights/${item.slug}/`}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="relative block aspect-3/2 overflow-hidden"
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt ?? ""}
                        fill
                        sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 350px"
                        className="object-cover"
                      />
                    </Link>
                  )}

                  <div className="flex grow flex-col p-6">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-sage">
                      {item.category}
                    </p>

                    <h3 className="text-xl leading-snug">
                      <Link
                        href={`/insights/${item.slug}/`}
                        className="hover:text-sage"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-xs text-charcoal/70">
                      {formatDate(item.date)}
                      {" · "}
                      {item.readingTime} min read
                    </p>

                    <p className="mt-4 mb-6 grow text-sm leading-relaxed text-charcoal/80">
                      {item.summary}
                    </p>

                    <Link
                      href={`/insights/${item.slug}/`}
                      className="inline-flex items-center gap-2 self-start text-sm font-semibold text-forest hover:text-sage"
                    >
                      Read Article
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/insights/" className="btn-secondary gap-2">
                <ArrowLeft size={17} aria-hidden="true" />
                View All Insights
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Connection CTA */}
      <section className="bg-forest py-10 text-white sm:py-14">
        <div className="site-container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Continue the Conversation
          </p>

          <h2 className="text-3xl text-white md:text-4xl">
            Let&apos;s Talk About the Pet Industry
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/85">
            I welcome opportunities to exchange ideas, share perspectives and
            connect with other professionals throughout the pet industry.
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
              href="/insights/"
              className="rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Explore More Insights
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
