import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { normalizeArticleCategory } from "./article-categories.mjs";

import type {
  Article,
  ArticleMetadata,
  ArticleCollectionConfig,
} from "@/types/article";

type MetadataRecord = Record<string, unknown>;

// Normalize capitalization, spaces, hyphens and underscores.
function normalizeKey(key: string): string {
  return key.toLowerCase().replace(/[\s_-]/g, "");
}

function normalizeMetadata(data: MetadataRecord): MetadataRecord {
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [normalizeKey(key), value]),
  );
}

// Find the first populated value from accepted metadata aliases.
function getValue(data: MetadataRecord, ...keys: string[]): unknown {
  for (const key of keys) {
    const value = data[normalizeKey(key)];

    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }

  return undefined;
}

function normalizeString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function warn(slug: string, message: string): void {
  console.warn(`[Articles] ${slug}: ${message}`);
}

// Generate a readable fallback title from the filename.
function titleFromSlug(slug: string): string {
  return slug
    .replace(/^\d{4}-\d{2}-\d{2}-/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function normalizeTitle(value: unknown, slug: string, content: string): string {
  const title = normalizeString(value);

  if (title) {
    return title;
  }

  const heading = content.match(/^#\s+(.+)$/m);

  if (heading) {
    warn(slug, "Missing title. Using article heading.");
    return heading[1].trim();
  }

  warn(slug, "Missing title. Using filename.");

  return titleFromSlug(slug);
}

// Convert supported date formats to YYYY-MM-DD.
function normalizeDate(value: unknown): string {
  if (value instanceof Date) {
    if (!Number.isNaN(value.getTime())) {
      return value.toISOString().slice(0, 10);
    }

    return "";
  }

  if (typeof value !== "string") {
    return "";
  }

  const input = value.trim();

  if (!input) {
    return "";
  }

  // Validate ISO calendar dates without allowing rollover.
  if (/^\d{4}-\d{2}-\d{2}$/.test(input)) {
    const date = new Date(`${input}T00:00:00Z`);

    if (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === input
    ) {
      return input;
    }

    return "";
  }

  // Reject ambiguous numeric dates.
  if (/^\d{1,2}[/-]\d{1,2}[/-]\d{2,4}$/.test(input)) {
    return "";
  }

  // Accept ISO timestamps and written month names.
  const supportedFormat =
    /^\d{4}-\d{2}-\d{2}T/.test(input) ||
    /\b(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\b/i.test(
      input,
    );

  if (!supportedFormat) {
    return "";
  }

  const date = new Date(input);

  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

function resolveDate(value: unknown, slug: string): string {
  const date = normalizeDate(value);

  if (date) {
    return date;
  }

  // Check whether the filename begins with a valid date.
  const filenameDate = slug.match(/^\d{4}-\d{2}-\d{2}(?=-|$)/);

  if (filenameDate) {
    const fallback = normalizeDate(filenameDate[0]);

    if (fallback) {
      warn(slug, "Missing or invalid date. Using date from filename.");

      return fallback;
    }
  }

  // Do not invent a publication date.
  throw new Error("Missing or invalid publication date. Use YYYY-MM-DD.");
}

// Preserve multiple categories and remove duplicates.
function normalizeCategories(
  value: unknown,
  config: ArticleCollectionConfig,
): string[] {
  const categories = Array.isArray(value)
    ? value.map(normalizeString).filter(Boolean)
    : [normalizeString(value)].filter(Boolean);

  const normalized = categories.map(
    (category) =>
      normalizeArticleCategory(config.collection, category).category,
  );

  return normalized.length > 0
    ? [...new Set(normalized)]
    : [config.defaultCategory];
}

function normalizeBoolean(value: unknown): boolean {
  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "number") {
    return value === 1;
  }

  if (typeof value === "string") {
    return ["true", "yes", "on", "1"].includes(value.trim().toLowerCase());
  }

  return false;
}

// Generate a plain-text summary when one is missing.
function generateSummary(content: string): string {
  const plainText = content
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/^#{1,6}\s+.*$/gm, "")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (plainText.length <= 180) {
    return plainText;
  }

  return (
    plainText
      .slice(0, 177)
      .replace(/\s+\S*$/, "")
      .trim() + "..."
  );
}

function normalizeSummary(
  value: unknown,
  content: string,
  slug: string,
): string {
  const summary = normalizeString(value);

  if (summary) {
    return summary;
  }

  warn(slug, "Missing summary. Generated from article.");

  return generateSummary(content);
}

// Normalize and validate local cover image paths.
function normalizeImage(value: unknown, slug: string): string | undefined {
  let image = normalizeString(value);

  if (!image) {
    return undefined;
  }

  image = image.replace(/\\/g, "/");

  if (/^[a-z][a-z0-9+.-]*:/i.test(image)) {
    warn(slug, "External cover image ignored.");
    return undefined;
  }

  image = image.replace(/^(?:\.\/)+/, "");
  image = image.replace(/^\/+/, "");
  image = image.replace(/^public\//, "");

  if (!image.startsWith("images/")) {
    image = `images/${image}`;
  }

  const publicDirectory = path.resolve(process.cwd(), "public");

  const fullPath = path.resolve(publicDirectory, image);

  if (
    !fullPath.startsWith(publicDirectory + path.sep) ||
    !fs.existsSync(fullPath) ||
    !fs.statSync(fullPath).isFile()
  ) {
    warn(slug, `Invalid or missing cover image: ${image}`);

    return undefined;
  }

  return `/${image}`;
}

// Estimate reading time at 200 words per minute.
function calculateReadingTime(content: string): number {
  const plainText = content
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .trim();

  const wordCount = plainText ? plainText.split(/\s+/).length : 0;

  return Math.max(1, Math.ceil(wordCount / 200));
}

// Read and normalize an article from a configured collection.
function readArticle(slug: string, config: ArticleCollectionConfig) {
  if (!/^[a-zA-Z0-9_-]+$/.test(slug)) {
    throw new Error("Invalid article slug.");
  }

  const fullPath = path.join(config.directory, `${slug}.md`);

  const fileContents = fs.readFileSync(fullPath, "utf8");

  const { data, content } = matter(fileContents);

  if (!content.trim()) {
    throw new Error("Article content is empty.");
  }

  const normalized = normalizeMetadata(data);

  const title = normalizeTitle(
    getValue(normalized, "title", "headline"),
    slug,
    content,
  );

  const date = resolveDate(
    getValue(
      normalized,
      "date",
      "published",
      "publishedAt",
      "publishDate",
      "publishedDate",
      "publicationDate",
    ),
    slug,
  );

  const categories = normalizeCategories(
    getValue(normalized, "category", "categories", "topic"),
    config,
  );

  const summary = normalizeSummary(
    getValue(normalized, "summary", "description", "excerpt"),
    content,
    slug,
  );

  const image = normalizeImage(
    getValue(
      normalized,
      "image",
      "coverImage",
      "featuredImage",
      "thumbnail",
      "cover",
    ),
    slug,
  );

  const imageAlt =
    normalizeString(
      getValue(
        normalized,
        "imageAlt",
        "coverImageAlt",
        "alt",
        "altText",
        "imageDescription",
      ),
    ) || title;

  const featured = normalizeBoolean(
    getValue(normalized, "featured", "isFeatured"),
  );

  const metadata: ArticleMetadata = {
    slug,
    title,
    date,
    categories,
    summary,
    image,
    imageAlt: image ? imageAlt : undefined,
    featured,
    readingTime: calculateReadingTime(content),
  };

  return { metadata, content };
}

// Retrieve metadata for all articles in a collection.
export function getAllArticles(
  config: ArticleCollectionConfig,
): ArticleMetadata[] {
  if (!fs.existsSync(config.directory)) {
    return [];
  }

  const articles: ArticleMetadata[] = [];

  const fileNames = fs
    .readdirSync(config.directory)
    .filter((fileName) => fileName.endsWith(".md"));

  for (const fileName of fileNames) {
    const slug = fileName.replace(/\.md$/, "");

    try {
      articles.push(readArticle(slug, config).metadata);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);

      warn(slug, `Article skipped: ${message}`);
    }
  }

  return articles.sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
  );
}

// Retrieve an individual article with rendered HTML content.
export function getArticleBySlug(
  slug: string,
  config: ArticleCollectionConfig,
): Article | null {
  if (!/^[a-zA-Z0-9_-]+$/.test(slug)) {
    return null;
  }

  try {
    const fullPath = path.join(config.directory, `${slug}.md`);

    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const { metadata, content } = readArticle(slug, config);

    const processedContent = remark()
      .use(html, { sanitize: config.sanitizeHtml })
      .processSync(content);

    return {
      ...metadata,
      content: processedContent.toString(),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    warn(slug, `Unable to load article: ${message}`);

    return null;
  }
}
