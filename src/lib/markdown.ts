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

export type JournalMetadata = ArticleMetadata;
export type JournalPost = Article;

export function getJournalPosts(): JournalMetadata[] {
  return getAllArticles(config);
}

export function getPostBySlug(slug: string): JournalPost | null {
  return getArticleBySlug(slug, config);
}
