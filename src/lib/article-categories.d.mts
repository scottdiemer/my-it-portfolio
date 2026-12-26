export interface CategoryNormalizationResult {
  original: string;
  category: string;
  recognized: boolean;
  changed: boolean;
}

export function normalizeArticleCategory(
  collection: string,
  category: string,
): CategoryNormalizationResult;
