import type { ArticleMetadata } from "@/types/article";
import ArticleCard from "./ArticleCard";

interface ArticleGridProps {
  articles: ArticleMetadata[];
  basePath: string;
  variant?: "default" | "related";
}

export default function ArticleGrid({
  articles,
  basePath,
  variant = "default",
}: ArticleGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard
          key={article.slug}
          article={article}
          basePath={basePath}
          variant={variant}
        />
      ))}
    </div>
  );
}
