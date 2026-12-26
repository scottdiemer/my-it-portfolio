
"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import type { ArticleMetadata } from "@/types/article";
import ArticleGrid from "./ArticleGrid";

interface ArticleArchiveProps {
  articles: ArticleMetadata[];
  basePath: string;
  showCategories?: boolean;
  emptyTitle?: string;
  emptyMessage?: string;
}

export default function ArticleArchive({
  articles,
  basePath,
  showCategories = true,
  emptyTitle = "No Articles Found",
  emptyMessage = "There are currently no articles to display.",
}: ArticleArchiveProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);

  const categories = Array.from(
    new Set(
      articles.flatMap((article) => article.categories),
    ),
  ).sort((a, b) => a.localeCompare(b));

  const categoryCounts = new Map<string, number>();

  for (const article of articles) {
    for (const category of article.categories) {
      categoryCounts.set(
        category,
        (categoryCounts.get(category) ?? 0) + 1,
      );
    }
  }

  const filteredArticles =
    !showCategories || selectedCategory === null
      ? articles
      : articles.filter((article) =>
          article.categories.includes(selectedCategory),
        );

  const filters = [
    {
      label: "All",
      value: null,
      count: articles.length,
    },
    ...categories.map((category) => ({
      label: category,
      value: category,
      count: categoryCounts.get(category) ?? 0,
    })),
  ];

  return (
    <div>
      {showCategories && categories.length > 1 && (
        <div
          role="group"
          aria-label="Filter articles by category"
          className="mb-8 flex flex-wrap gap-2 border-b border-forest/15 pb-6"
        >
          {filters.map((filter) => {
            const isActive =
              selectedCategory === filter.value;

            return (
              <button
                key={
                  filter.value === null
                    ? "filter-all"
                    : `category-${filter.value}`
                }
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  setSelectedCategory(filter.value)
                }
                className={`cursor-pointer rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-forest bg-forest text-white"
                    : "border-forest/15 bg-cream text-forest hover:border-sage hover:bg-sage/10"
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            );
          })}
        </div>
      )}

      {showCategories && categories.length > 1 && (
        <p
          className="mb-5 text-sm text-charcoal/70"
          aria-live="polite"
        >
          Showing {filteredArticles.length} of{" "}
          {articles.length} articles
        </p>
      )}

      {filteredArticles.length > 0 ? (
        <ArticleGrid
          articles={filteredArticles}
          basePath={basePath}
        />
      ) : (
        <div className="rounded-xl border border-forest/10 bg-cream px-6 py-12 text-center">
          <div className="mb-4 inline-flex rounded-full bg-white p-4 text-sage">
            <BookOpen
              size={30}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <h3 className="text-2xl">{emptyTitle}</h3>

          <p className="mx-auto mt-3 max-w-lg text-sm text-charcoal/75">
            {emptyMessage}
          </p>
        </div>
      )}
    </div>
  );
}

