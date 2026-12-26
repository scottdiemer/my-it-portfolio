import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ArticleMetadata } from "@/types/article";
import ArticleGrid from "./ArticleGrid";

interface RelatedArticlesProps {
  articles: ArticleMetadata[];
  basePath: string;
  title: string;
  sectionLabel?: string;
  archiveLabel?: string;
}

export default function RelatedArticles({
  articles,
  basePath,
  title,
  sectionLabel = "Continue Reading",
  archiveLabel = "View All Articles",
}: RelatedArticlesProps) {
  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="bg-cream py-10 sm:py-14 md:py-16">
      <div className="site-container">
        <p className="section-label mb-3">{sectionLabel}</p>

        <h2 className="text-3xl md:text-4xl">{title}</h2>

        <div className="mt-8">
          <ArticleGrid
            articles={articles}
            basePath={basePath}
            variant="related"
          />
        </div>

        <div className="mt-8">
          <Link href={basePath} className="btn-secondary gap-2">
            <ArrowLeft size={17} aria-hidden="true" />
            {archiveLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
