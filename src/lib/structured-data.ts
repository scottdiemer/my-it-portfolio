import type { ArticleMetadata } from "@/types/article";
import { siteName, siteUrl, defaultSocialImage } from "@/lib/social-metadata";
import { siteConfig } from "@/lib/site-config";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

export function createWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteName,
        url: siteUrl,
        image: `${siteUrl}/images/personal/scott-portrait.webp`,
        jobTitle: siteConfig.title,
        description:
          "Pet industry professional with over three decades of experience in independent retail, purchasing, consultative sales and brand development.",
        sameAs: [siteConfig.linkedin],
        knowsAbout: [
          "Pet Food",
          "Animal Nutrition",
          "Independent Retail",
          "Purchasing and Distribution",
          "Account Management",
          "Consultative Sales",
          "Brand Development",
          "Category Management",
          "Product Education",
          "Business Development",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteName,
        url: siteUrl,
        inLanguage: "en-US",
        publisher: {
          "@id": personId,
        },
      },
    ],
  };
}

export function createArticleSchema(
  article: ArticleMetadata,
  basePath: string,
) {
  const path = `${basePath.replace(/\/+$/, "")}/${article.slug}/`;
  const url = `${siteUrl}${path}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.summary,
    url,
    datePublished: article.date,
    image: new URL(article.image ?? defaultSocialImage.url, siteUrl).href,
    author: {
      "@type": "Person",
      "@id": personId,
      name: siteName,
      url: siteUrl,
    },
    publisher: {
      "@id": personId,
    },
    isPartOf: {
      "@id": websiteId,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: article.categories,
    inLanguage: "en-US",
  };
}
