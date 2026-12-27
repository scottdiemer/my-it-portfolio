import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/social-metadata";
import { getAllInsights } from "@/lib/insights";
import { getJournalPosts } from "@/lib/markdown";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about/",
    "/experience/",
    "/insights/",
    "/technology/",
    "/journal/",
    "/contact/",
  ];

  const staticPages = pages.map((path) => ({
    url: `${siteUrl}${path}`,
  }));

  const insightPages = getAllInsights().map((article) => ({
    url: `${siteUrl}/insights/${article.slug}/`,
  }));

  const journalPages = getJournalPosts().map((article) => ({
    url: `${siteUrl}/journal/${article.slug}/`,
  }));

  return [...staticPages, ...insightPages, ...journalPages];
}
