import path from "path";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";

import type {
  Article,
  ArticleMetadata,
  ArticleCollectionConfig,
} from "@/types/article";

const config: ArticleCollectionConfig = {
  collection: "journal",
  directory: path.join(process.cwd(), "_journal"),
  defaultCategory: "Uncategorized",
  sanitizeHtml: true,
};

// Maintain compatibility with existing Journal components
// until they are migrated to the shared article system.
export interface JournalMetadata extends ArticleMetadata {
  category: string[];
}

export interface JournalPost extends Article {
  category: string[];
}

export function getJournalPosts(): JournalMetadata[] {
  return getAllArticles(config).map((article) => ({
    ...article,
    category: article.categories,
  }));
}

export function getPostBySlug(slug: string): JournalPost | null {
  const article = getArticleBySlug(slug, config);

  if (!article) {
    return null;
  }

  return {
    ...article,
    category: article.categories,
  };
}
