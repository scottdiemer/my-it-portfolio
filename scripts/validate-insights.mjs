import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const insightsDirectory = path.join(process.cwd(), "_insights");

const fixMode = process.argv.includes("--fix");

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
  category: ["category", "categories", "topic"],
  summary: ["summary", "description", "excerpt"],
  image: ["image", "coverImage", "featuredImage", "thumbnail", "cover"],
  imageAlt: ["imageAlt", "coverImageAlt", "alt", "altText", "imageDescription"],
  featured: ["featured", "isFeatured"],
};

let validCount = 0;
let warningCount = 0;
let errorCount = 0;
let fixedCount = 0;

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

function validateArticle(fileName) {
  const filePath = path.join(insightsDirectory, fileName);

  const original = fs.readFileSync(filePath, "utf8");

  const errors = [];
  const warnings = [];

  console.log(`\n${fileName}`);

  let parsed;

  try {
    parsed = matter(original);
  } catch (error) {
    console.log(`  ERROR: Invalid YAML front matter.`);
    console.log(`  ${error.message}`);
    errorCount++;
    return;
  }

  const { data, content } = parsed;
  const normalized = {};
  const recognizedKeys = new Set();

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

  // Preserve unknown metadata rather than deleting it.
  const additionalMetadata = {};

  for (const [key, value] of Object.entries(data)) {
    if (!recognizedKeys.has(key)) {
      additionalMetadata[key] = value;

      warnings.push(`Unrecognized metadata field "${key}" will be preserved.`);
    }
  }

  const title = normalizeString(normalized.title);

  if (!title) {
    errors.push("Missing or invalid title.");
  }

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

  let category = "";

  if (Array.isArray(normalized.category)) {
    const categories = normalized.category.map(normalizeString).filter(Boolean);

    if (categories.length > 1) {
      errors.push("Multiple categories found. Choose one primary category.");
    } else if (categories.length === 1) {
      category = categories[0];
      warnings.push("Convert category array to a string.");
    }
  } else {
    category = normalizeString(normalized.category);
  }

  if (!category) {
    category = "Industry Insights";
    warnings.push("Missing category. Using Industry Insights.");
  }

  const summary = normalizeString(normalized.summary);

  if (!summary) {
    errors.push("Missing or invalid summary.");
  }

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

  let image;

  try {
    image = normalizeImage(normalized.image);

    if (image && image !== normalized.image) {
      warnings.push("Standardize cover image path.");
    }
  } catch (error) {
    errors.push(error.message);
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

  const corrected = {
    ...additionalMetadata,
    title,
    date,
    category,
    summary,
    featured,
  };

  if (image) {
    corrected.image = image;
  }

  if (imageAlt) {
    corrected.imageAlt = imageAlt;
  }

  if (warnings.length > 0) {
    warningCount++;
  } else {
    validCount++;
    console.log("  OK: Metadata is valid.");
  }

  if (fixMode && warnings.length > 0) {
    const updated = matter.stringify(content, corrected);

    // Confirm the article body survives serialization unchanged.
    const verification = matter(updated);

    if (verification.content !== content) {
      console.log("  ERROR: Content verification failed. File left unchanged.");
      errorCount++;
      return;
    }

    if (updated !== original) {
      const temporaryFile = `${filePath}.tmp`;

      fs.writeFileSync(temporaryFile, updated, "utf8");
      fs.renameSync(temporaryFile, filePath);

      console.log("  FIXED: Metadata standardized.");
      fixedCount++;
    }
  }
}

console.log("\nIndustry Insights Metadata Validator");
console.log("====================================");
console.log(fixMode ? "Mode: Correction" : "Mode: Validation only");

if (!fs.existsSync(insightsDirectory)) {
  console.error("\nThe _insights directory was not found.");
  process.exit(1);
}

const files = fs
  .readdirSync(insightsDirectory, {
    withFileTypes: true,
  })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
  .map((entry) => entry.name)
  .sort();

for (const fileName of files) {
  validateArticle(fileName);
}

console.log("\n====================================");
console.log(`Articles checked: ${files.length}`);
console.log(`Valid articles:   ${validCount}`);
console.log(`With warnings:    ${warningCount}`);
console.log(`With errors:      ${errorCount}`);
console.log(`Files corrected:  ${fixedCount}`);

if (!fixMode) {
  console.log("\nNo files were modified.");
}

process.exitCode = errorCount > 0 ? 1 : 0;
