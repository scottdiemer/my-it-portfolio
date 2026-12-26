import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ArticleMetadata } from "@/types/article";
import ArticleDetails from "./ArticleDetails";

interface ArticleCardProps {
  article: ArticleMetadata;
  basePath: string;
  variant?: "default" | "related";
}

export default function ArticleCard({
  article,
  basePath,
  variant = "default",
}: ArticleCardProps) {
  const href = `${basePath.replace(/\/+$/, "")}/${article.slug}/`;
  const isRelated = variant === "related";

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-xl border border-forest/10 transition-shadow hover:shadow-md ${
        isRelated ? "bg-white" : "bg-cream"
      }`}
    >
      {article.image && (
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block aspect-3/2 overflow-hidden"
        >
          <Image
            src={article.image}
            alt={article.imageAlt ?? ""}
            fill
            sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 350px"
            className="object-cover"
          />
        </Link>
      )}

      <div className="flex grow flex-col p-6">
        <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1">
          {article.categories.map((category) => (
            <span
              key={category}
              className="text-xs font-semibold uppercase tracking-wider text-sage"
            >
              {category}
            </span>
          ))}
        </div>

        <h3
          className={`text-xl leading-snug ${isRelated ? "" : "sm:text-2xl"}`}
        >
          <Link href={href} className="hover:text-sage">
            {article.title}
          </Link>
        </h3>

        <div className={isRelated ? "mt-3" : "mt-4"}>
          <ArticleDetails
            article={article}
            variant={isRelated ? "compact" : "light"}
          />
        </div>

        <p className="mt-4 mb-6 grow text-sm leading-relaxed text-charcoal/80">
          {article.summary}
        </p>

        <Link
          href={href}
          className="inline-flex items-center gap-2 self-start text-sm font-semibold text-forest hover:text-sage"
        >
          Read Article
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
