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

export type InsightMetadata = ArticleMetadata;
export type Insight = Article;

export function getAllInsights(): InsightMetadata[] {
  return getAllArticles(config);
}

export function getInsightBySlug(slug: string): Insight | null {
  return getArticleBySlug(slug, config);
}
