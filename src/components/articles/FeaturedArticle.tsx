import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ArticleMetadata } from "@/types/article";
import ArticleDetails from "./ArticleDetails";

interface FeaturedArticleProps {
  article: ArticleMetadata;
  basePath: string;
}

export default function FeaturedArticle({
  article,
  basePath,
}: FeaturedArticleProps) {
  const href = `${basePath.replace(/\/+$/, "")}/${article.slug}/`;

  return (
    <article
      className={`overflow-hidden rounded-xl border border-forest/10 bg-white shadow-sm ${
        article.image ? "grid lg:grid-cols-2" : ""
      }`}
    >
      {article.image && (
        <div className="relative aspect-3/2 overflow-hidden lg:aspect-auto lg:min-h-[340px]">
          <Image
            src={article.image}
            alt={article.imageAlt ?? article.title}
            fill
            sizes="(max-width: 1023px) 90vw, 550px"
            className="object-cover"
          />
        </div>
      )}

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <div className="mb-4 flex flex-wrap gap-x-3 gap-y-1">
          {article.categories.map((category) => (
            <span
              key={category}
              className="text-xs font-semibold uppercase tracking-wider text-sage"
            >
              {category}
            </span>
          ))}
        </div>

        <h2 className="text-2xl leading-tight sm:text-3xl md:text-4xl">
          <Link href={href} className="hover:text-sage">
            {article.title}
          </Link>
        </h2>

        <div className="mt-4">
          <ArticleDetails article={article} />
        </div>

        <p className="mt-5 leading-relaxed text-charcoal/80">
          {article.summary}
        </p>

        <div className="mt-7">
          <Link href={href} className="btn-primary gap-2">
            Read Article
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
