import { CalendarDays, Clock } from "lucide-react";
import type { ArticleMetadata } from "@/types/article";

interface ArticleDetailsProps {
  article: Pick<ArticleMetadata, "date" | "readingTime">;
  variant?: "light" | "dark" | "compact";
}

export function formatArticleDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export default function ArticleDetails({
  article,
  variant = "light",
}: ArticleDetailsProps) {
  if (variant === "compact") {
    return (
      <p className="text-xs text-charcoal/70">
        <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
        {" · "}
        {article.readingTime} min read
      </p>
    );
  }

  const isDark = variant === "dark";
  const iconSize = isDark ? 16 : 14;

  return (
    <div
      className={
        isDark
          ? "flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/80"
          : "flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-charcoal/70"
      }
    >
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays size={iconSize} aria-hidden="true" />
        <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
      </span>

      <span className="inline-flex items-center gap-1.5">
        <Clock size={iconSize} aria-hidden="true" />
        {article.readingTime} min read
      </span>
    </div>
  );
}
