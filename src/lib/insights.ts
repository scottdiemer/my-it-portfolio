import path from "path";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";

import type {
  Article,
  ArticleMetadata,
  ArticleCollectionConfig,
} from "@/types/article";

const config: ArticleCollectionConfig = {
  collection: "insights",
  directory: path.join(process.cwd(), "_insights"),
  defaultCategory: "Industry Insights",
  sanitizeHtml: true,
};

// Maintain compatibility with the existing Insights pages
// until they are migrated to the shared components.
export interface InsightMetadata extends ArticleMetadata {
  category: string;
}

export interface Insight extends Article {
  category: string;
}

export function getAllInsights(): InsightMetadata[] {
  return getAllArticles(config).map((article) => ({
    ...article,
    category: article.categories[0] ?? config.defaultCategory,
  }));
}

export function getInsightBySlug(slug: string): Insight | null {
  const article = getArticleBySlug(slug, config);

  if (!article) {
    return null;
  }

  return {
    ...article,
    category: article.categories[0] ?? config.defaultCategory,
  };
}
