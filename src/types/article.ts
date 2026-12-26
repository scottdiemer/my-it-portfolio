export interface ArticleMetadata {
  slug: string;
  title: string;
  date: string;
  categories: string[];
  summary: string;
  image?: string;
  imageAlt?: string;
  featured: boolean;
  readingTime: number;
}

export interface Article extends ArticleMetadata {
  content: string;
}

export interface ArticleCollectionConfig {
  collection: string;
  directory: string;
  defaultCategory: string;
  sanitizeHtml: boolean;
}
