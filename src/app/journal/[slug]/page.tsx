import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getJournalPosts, getPostBySlug } from "@/lib/markdown";
import { defaultOpenGraph, defaultTwitter } from "@/lib/social-metadata";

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
  return getJournalPosts().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPostBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.summary,
    alternates: {
      canonical: `/journal/${slug}/`,
    },
    openGraph: {
      ...defaultOpenGraph,
      type: "article",
      title: article.title,
      description: article.summary,
      url: `/journal/${slug}/`,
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

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getPostBySlug(slug);

  if (!article) {
    notFound();
  }

  const categoryMatchCount = (categories: string[]) =>
    categories.filter((category) => article.categories.includes(category))
      .length;

  const relatedArticles = getJournalPosts()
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
        basePath="/journal/"
        backLabel="Back to Technical Journal"
      />

      <ArticleContent article={article}>
        <AuthorCard
          biography="Pet industry professional with a longstanding interest in technology, Linux, web development, server administration and continuous learning."
          profilePath="/technology/"
          profileLabel="Explore My Technical Background"
        />
      </ArticleContent>

      <RelatedArticles
        articles={relatedArticles}
        basePath="/journal/"
        title="More Technical Journal Articles"
        archiveLabel="View Full Technical Journal"
      />
    </>
  );
}
