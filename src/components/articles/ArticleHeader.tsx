import { siteConfig } from "@/lib/site-config";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ArticleMetadata } from "@/types/article";
import ArticleDetails from "./ArticleDetails";

interface ArticleHeaderProps {
  article: ArticleMetadata;
  basePath: string;
  backLabel: string;
  author?: string;
}

export default function ArticleHeader({
  article,
  basePath,
  backLabel,
  author = siteConfig.name,
}: ArticleHeaderProps) {
  return (
    <header className="bg-forest text-white">
      <div className="site-container py-10 sm:py-14 md:py-16">
        <div className="mx-auto max-w-4xl">
          <Link
            href={basePath}
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-gold"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            {backLabel}
          </Link>

          <div className="mb-4 flex flex-wrap gap-x-4 gap-y-2">
            {article.categories.map((category) => (
              <span
                key={category}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-gold"
              >
                {category}
              </span>
            ))}
          </div>

          <h1 className="text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
            {article.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
            {article.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/80">
            <span className="font-semibold text-white">By {author}</span>

            <ArticleDetails article={article} variant="dark" />
          </div>
        </div>
      </div>
    </header>
  );
}
