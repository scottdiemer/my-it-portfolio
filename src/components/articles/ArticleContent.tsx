import Image from "next/image";
import type { ReactNode } from "react";
import type { Article } from "@/types/article";

interface ArticleContentProps {
  article: Article;
  children?: ReactNode;
}

export default function ArticleContent({
  article,
  children,
}: ArticleContentProps) {
  return (
    <section className="bg-white py-8 sm:py-12 md:py-16">
      <div className="site-container">
        <article className="mx-auto max-w-3xl">
          {/* Optional Cover Image */}
          {article.image && (
            <figure className="mb-9 md:mb-12">
              <div className="relative aspect-3/2 overflow-hidden rounded-xl">
                <Image
                  src={article.image}
                  alt={article.imageAlt ?? article.title}
                  fill
                  loading="eager"
                  sizes="(max-width: 767px) 90vw, 768px"
                  className="object-cover"
                />
              </div>
            </figure>
          )}

          {/* Markdown Content */}
          <div
            className="
              prose prose-lg max-w-none
              prose-headings:font-display
              prose-headings:font-semibold
              prose-headings:text-forest
              prose-p:text-charcoal/90
              prose-p:leading-relaxed
              prose-a:font-medium
              prose-a:text-sage
              hover:prose-a:text-forest
              prose-strong:text-forest
              [--tw-prose-bullets:var(--color-sage)]
              prose-blockquote:border-gold
              prose-blockquote:text-forest
              prose-blockquote:font-display
              prose-blockquote:not-italic
              prose-hr:border-forest/15
              prose-img:rounded-lg
              prose-code:font-mono
              prose-code:text-forest
              prose-code:break-words
              prose-code:before:content-none
              prose-code:after:content-none
              [&_:not(pre)>code]:rounded
              [&_:not(pre)>code]:bg-cream
              [&_:not(pre)>code]:px-1.5
              [&_:not(pre)>code]:py-0.5
              prose-pre:rounded-lg
              prose-pre:bg-forest
              prose-pre:text-cream
              prose-pre:overflow-x-auto
              [&_pre_code]:text-cream
              [&_pre_code]:break-normal
              prose-table:text-sm
              prose-th:text-forest
              prose-td:text-charcoal
            "
            dangerouslySetInnerHTML={{
              __html: article.content,
            }}
          />

          {children}
        </article>
      </div>
    </section>
  );
}
