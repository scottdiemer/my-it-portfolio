import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { defaultOpenGraph, defaultTwitter } from "@/lib/social-metadata";
import { getAllInsights, getInsightBySlug } from "@/lib/insights";

import ArticleHeader from "@/components/articles/ArticleHeader";
import ArticleContent from "@/components/articles/ArticleContent";
import AuthorCard from "@/components/articles/AuthorCard";
import RelatedArticles from "@/components/articles/RelatedArticles";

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
      ...defaultOpenGraph,
      type: "article",
      title: article.title,
      description: article.summary,
      url: `/insights/${slug}/`,
      publishedTime: article.date,
      authors: ["Scott Diemer"],
      images: article.image
        ? [
            {
              url: article.image,
              alt: article.imageAlt ?? article.title,
            },
          ]
        : defaultOpenGraph.images,
    },
    twitter: {
      ...defaultTwitter,
      title: article.title,
      description: article.summary,
      images: article.image ? [article.image] : defaultTwitter.images,
    },
  };
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const categoryMatchCount = (categories: string[]) =>
    categories.filter((category) => article.categories.includes(category))
      .length;

  const relatedArticles = getAllInsights()
    .filter((item) => item.slug !== slug)
    .sort(
      (a, b) =>
        categoryMatchCount(b.categories) - categoryMatchCount(a.categories),
    )
    .slice(0, 3);

  return (
    <>
      <ArticleHeader
        article={article}
        basePath="/insights/"
        backLabel="Back to Industry Insights"
      />

      <ArticleContent article={article}>
        <AuthorCard biography="Pet industry professional with more than three decades of independent retail experience in purchasing, product education, brand development and industry relationships." />
      </ArticleContent>

      <RelatedArticles
        articles={relatedArticles}
        basePath="/insights/"
        title="More Industry Insights"
        archiveLabel="View All Insights"
      />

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
