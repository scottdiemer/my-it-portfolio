import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { normalizeArticleCategory } from "../src/lib/article-categories.mjs";

const collections = {
  insights: {
    collection: "insights",
    directory: "_insights",
    defaultCategory: "Industry Insights",
  },
  journal: {
    collection: "journal",
    directory: "_journal",
    defaultCategory: "Uncategorized",
  },
};

const args = process.argv.slice(2);
const fixMode = args.includes("--fix");

const collectionArgs = args.filter((arg) => !arg.startsWith("--"));

const invalidArgs = args.filter(
  (arg) => arg.startsWith("--") && arg !== "--fix",
);

if (
  invalidArgs.length > 0 ||
  collectionArgs.length > 1 ||
  (collectionArgs.length === 1 &&
    collectionArgs[0] !== "all" &&
    !Object.hasOwn(collections, collectionArgs[0]))
) {
  console.error(
    "Usage: node scripts/validate-articles.mjs [all|insights|journal] [--fix]",
  );
  process.exit(1);
}

const selectedCollection = collectionArgs[0] ?? "all";

const activeCollections =
  selectedCollection === "all"
    ? Object.entries(collections)
    : [[selectedCollection, collections[selectedCollection]]];

const aliases = {
  title: ["title", "headline"],
  date: [
    "date",
    "published",
    "publishedAt",
    "publishDate",
    "publishedDate",
    "publicationDate",
  ],
  categories: ["categories", "category", "topic"],
  summary: ["summary", "description", "excerpt"],
  image: ["image", "coverImage", "featuredImage", "thumbnail", "cover"],
  imageAlt: ["imageAlt", "coverImageAlt", "alt", "altText", "imageDescription"],
  featured: ["featured", "isFeatured"],
};

let checkedCount = 0;
let validCount = 0;
let warningCount = 0;
let errorCount = 0;
let fixedCount = 0;
let collectionErrorCount = 0;

function normalizeKey(key) {
  return key.toLowerCase().replace(/[\s_-]/g, "");
}

function normalizeString(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeDate(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime())
      ? ""
      : value.toISOString().slice(0, 10);
  }

  if (typeof value !== "string") {
    return "";
  }

  const input = value.trim();

  // Validate ISO calendar dates without allowing rollover.
  if (/^\d{4}-\d{2}-\d{2}$/.test(input)) {
    const date = new Date(`${input}T00:00:00Z`);

    return !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === input
      ? input
      : "";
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

function normalizeBoolean(value) {
  if (typeof value === "boolean") {
    return value;
  }

  const input = String(value).trim().toLowerCase();

  if (["true", "yes", "on", "1"].includes(input)) {
    return true;
  }

  if (["false", "no", "off", "0"].includes(input)) {
    return false;
  }

  return undefined;
}

function normalizeCategories(value, config, warnings, errors) {
  if (value === undefined || value === null) {
    warnings.push(`Missing categories. Using "${config.defaultCategory}".`);

    return [config.defaultCategory];
  }

  if (typeof value !== "string" && !Array.isArray(value)) {
    errors.push("Invalid categories. Use a string or an array of strings.");

    return [];
  }

  const original = Array.isArray(value) ? value : [value];

  if (original.some((item) => typeof item !== "string")) {
    errors.push("All category values must be strings.");
    return [];
  }

  if (!Array.isArray(value)) {
    warnings.push("Convert category string to an array.");
  }

  const cleaned = original.map(normalizeString).filter(Boolean);

  if (
    cleaned.length !== original.length ||
    original.some((item) => item !== item.trim())
  ) {
    warnings.push("Remove empty categories and trim whitespace.");
  }

  const normalized = cleaned.map((category) => {
    const result = normalizeArticleCategory(config.collection, category);

    if (result.changed) {
      warnings.push(
        `Normalize category "${category}" to "${result.category}".`,
      );
    }

    if (!result.recognized) {
      warnings.push(`Unknown category "${category}" will be preserved.`);
    }

    return result.category;
  });

  const categories = [...new Set(normalized)];

  if (categories.length !== normalized.length) {
    warnings.push("Remove duplicate categories.");
  }

  if (categories.length === 0) {
    warnings.push(`No usable categories. Using "${config.defaultCategory}".`);

    return [config.defaultCategory];
  }

  return categories;
}

function normalizeImage(value) {
  let image = normalizeString(value);

  if (!image) {
    return undefined;
  }

  image = image.replace(/\\/g, "/");

  if (/^[a-z][a-z0-9+.-]*:/i.test(image) || image.startsWith("//")) {
    throw new Error("External image paths are not supported.");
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
    throw new Error(`Cover image not found: ${image}`);
  }

  return `/${image}`;
}

function validateArticle(fileName, config) {
  checkedCount++;

  const filePath = path.join(process.cwd(), config.directory, fileName);

  console.log(`\n${config.directory}/${fileName}`);

  let original;
  let parsed;

  try {
    original = fs.readFileSync(filePath, "utf8");
    parsed = matter(original);
  } catch (error) {
    console.log("  ERROR: Unable to read article or parse YAML front matter.");
    console.log(`  ${error.message}`);
    errorCount++;
    return;
  }

  const errors = [];
  const warnings = [];
  const { data, content } = parsed;

  const normalized = Object.create(null);
  const recognizedKeys = new Set();

  // Identify supported metadata fields and aliases.
  for (const [standardKey, acceptedKeys] of Object.entries(aliases)) {
    const matches = Object.entries(data).filter(([key]) =>
      acceptedKeys.some((alias) => normalizeKey(key) === normalizeKey(alias)),
    );

    for (const [key] of matches) {
      recognizedKeys.add(key);
    }

    if (matches.length > 1) {
      errors.push(
        `Multiple metadata fields found for "${standardKey}". Review manually.`,
      );
      continue;
    }

    if (matches.length === 1) {
      const [key, value] = matches[0];

      normalized[standardKey] = value;

      if (key !== standardKey) {
        warnings.push(`Rename "${key}" to "${standardKey}".`);
      }
    }
  }

  // Preserve unrecognized metadata.
  const additionalMetadata = Object.fromEntries(
    Object.entries(data).filter(([key]) => !recognizedKeys.has(key)),
  );

  for (const key of Object.keys(additionalMetadata)) {
    warnings.push(`Unrecognized metadata field "${key}" will be preserved.`);
  }

  // Validate title.
  const title = normalizeString(normalized.title);

  if (!title) {
    errors.push("Missing or invalid title.");
  } else if (title !== normalized.title) {
    warnings.push("Trim title whitespace.");
  }

  // Validate publication date.
  let date = normalizeDate(normalized.date);

  if (!date) {
    const filenameDate = fileName.match(/^\d{4}-\d{2}-\d{2}(?=-|\.md$)/);

    if (filenameDate) {
      date = normalizeDate(filenameDate[0]);

      if (date) {
        warnings.push("Publication date recovered from filename.");
      }
    }
  }

  if (!date) {
    errors.push("Missing or invalid publication date. Use YYYY-MM-DD.");
  } else if (normalized.date !== date) {
    warnings.push(`Standardize publication date to ${date}.`);
  }

  // Preserve all valid categories.
  const categories = normalizeCategories(
    normalized.categories,
    config,
    warnings,
    errors,
  );

  // Validate summary.
  const summary = normalizeString(normalized.summary);

  if (!summary) {
    errors.push("Missing or invalid summary.");
  } else if (summary !== normalized.summary) {
    warnings.push("Trim summary whitespace.");
  }

  // Validate featured status.
  let featured = false;

  if (normalized.featured === undefined) {
    warnings.push("Missing featured field. Defaulting to false.");
  } else {
    const value = normalizeBoolean(normalized.featured);

    if (value === undefined) {
      errors.push("Invalid featured value. Use true or false.");
    } else {
      featured = value;

      if (typeof normalized.featured !== "boolean") {
        warnings.push("Convert featured to a Boolean.");
      }
    }
  }

  // Validate optional cover image.
  let image;

  try {
    if (
      normalized.image !== undefined &&
      typeof normalized.image !== "string"
    ) {
      throw new Error("Cover image path must be a string.");
    }

    image = normalizeImage(normalized.image);

    if (image && image !== normalized.image) {
      warnings.push("Standardize cover image path.");
    }
  } catch (error) {
    errors.push(error.message);
  }

  // Validate optional image alternative text.
  if (
    normalized.imageAlt !== undefined &&
    typeof normalized.imageAlt !== "string"
  ) {
    errors.push("Image alternative text must be a string.");
  }

  const imageAlt = normalizeString(normalized.imageAlt);

  if (image && !imageAlt) {
    warnings.push("Cover image has no alternative text.");
  }

  if (!content.trim()) {
    errors.push("Article content is empty.");
  }

  for (const warning of warnings) {
    console.log(`  WARNING: ${warning}`);
  }

  for (const error of errors) {
    console.log(`  ERROR: ${error}`);
  }

  if (errors.length > 0) {
    console.log("  File left unchanged.");
    errorCount++;
    return;
  }

  // Construct canonical metadata.
  const corrected = {
    title,
    date,
    categories,
    summary,
    featured,
  };

  if (image) {
    corrected.image = image;
  }

  if (imageAlt) {
    corrected.imageAlt = imageAlt;
  }

  Object.assign(corrected, additionalMetadata);

  if (fixMode && warnings.length > 0) {
    const temporaryFile = `${filePath}.tmp`;
    let temporaryCreated = false;

    try {
      const frontmatter = Object.entries(corrected)
        .map(
          ([key, value]) => `${JSON.stringify(key)}: ${JSON.stringify(value)}`,
        )
        .join("\n");

      const updated = `---\n${frontmatter}\n---\n${content}`;
      // Confirm the article body survives unchanged.
      const verification = matter(updated);

      if (verification.content !== content) {
        throw new Error("Content verification failed.");
      }

      // Confirm the canonical categories survive serialization.
      if (
        JSON.stringify(verification.data.categories) !==
        JSON.stringify(categories)
      ) {
        throw new Error("Category verification failed.");
      }

      if (updated !== original) {
        fs.writeFileSync(temporaryFile, updated, {
          encoding: "utf8",
          flag: "wx",
        });

        temporaryCreated = true;

        fs.chmodSync(temporaryFile, fs.statSync(filePath).mode & 0o777);

        fs.renameSync(temporaryFile, filePath);
        temporaryCreated = false;

        console.log("  FIXED: Metadata standardized.");
        fixedCount++;
      }
    } catch (error) {
      if (temporaryCreated) {
        fs.rmSync(temporaryFile, { force: true });
      }

      console.log(`  ERROR: ${error.message}`);
      console.log("  File left unchanged.");
      errorCount++;
      return;
    }
  }

  if (warnings.length > 0) {
    warningCount++;
  } else {
    validCount++;
    console.log("  OK: Metadata is valid.");
  }
}

console.log("\nArticle Metadata Validator");
console.log("====================================");
console.log(fixMode ? "Mode: Correction" : "Mode: Validation only");
console.log(`Collection: ${selectedCollection}`);

for (const [name, config] of activeCollections) {
  const directory = path.join(process.cwd(), config.directory);

  console.log(`\nCollection: ${name}`);
  console.log("------------------------------------");

  if (!fs.existsSync(directory)) {
    console.error(`  ERROR: Directory not found: ${config.directory}`);
    collectionErrorCount++;
    continue;
  }

  let files;

  try {
    files = fs
      .readdirSync(directory, {
        withFileTypes: true,
      })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => entry.name)
      .sort();
  } catch (error) {
    console.error(`  ERROR: ${error.message}`);
    collectionErrorCount++;
    continue;
  }

  for (const fileName of files) {
    validateArticle(fileName, config);
  }
}

console.log("\n====================================");
console.log(`Articles checked:  ${checkedCount}`);
console.log(`Valid articles:    ${validCount}`);
console.log(`With warnings:     ${warningCount}`);
console.log(`With errors:       ${errorCount}`);
console.log(`Files corrected:   ${fixedCount}`);
console.log(`Collection errors: ${collectionErrorCount}`);

if (!fixMode) {
  console.log("\nNo files were modified.");
}

process.exitCode = errorCount > 0 || collectionErrorCount > 0 ? 1 : 0;
