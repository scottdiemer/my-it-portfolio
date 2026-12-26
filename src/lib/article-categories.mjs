import categoryConfig from "../config/article-categories.json" with { type: "json" };

function normalizeKey(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, " ");
}

const categoryMaps = new Map();

for (const [collection, categories] of Object.entries(categoryConfig)) {
  const lookup = new Map();

  for (const [canonical, aliases] of Object.entries(categories)) {
    for (const name of [canonical, ...aliases]) {
      const key = normalizeKey(name);
      const existing = lookup.get(key);

      if (existing && existing !== canonical) {
        throw new Error(
          `Conflicting category alias "${name}" in "${collection}".`,
        );
      }

      lookup.set(key, canonical);
    }
  }

  categoryMaps.set(collection, lookup);
}

export function normalizeArticleCategory(collection, category) {
  const original = category.trim();

  const canonical = categoryMaps.get(collection)?.get(normalizeKey(original));

  return {
    original,
    category: canonical ?? original,
    recognized: canonical !== undefined,
    changed: canonical !== undefined && canonical !== original,
  };
}
