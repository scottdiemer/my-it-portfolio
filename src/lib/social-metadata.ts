import type { Metadata } from "next";
import type { ArticleMetadata } from "@/types/article";

export const siteName = "Scott Diemer";
export const siteUrl = "https://scottdiemer.com";

export const defaultSocialImage = {
  url: "/images/social/social-preview.jpg",
  width: 1200,
  height: 630,
  alt: "Scott Diemer - A Retailer's Perspective. A Manufacturer's Advantage.",
};

export const defaultOpenGraph = {
  siteName,
  locale: "en_US",
  images: [defaultSocialImage],
};

export const defaultTwitter = {
  card: "summary_large_image" as const,
  images: [defaultSocialImage.url],
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  socialTitle?: string;
  socialDescription?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  socialTitle,
  socialDescription,
}: PageMetadataOptions): Metadata {
  const sharingTitle = socialTitle ?? `${title} | ${siteName}`;
  const sharingDescription = socialDescription ?? description;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      ...defaultOpenGraph,
      type: "website",
      title: sharingTitle,
      description: sharingDescription,
      url: path,
    },
    twitter: {
      ...defaultTwitter,
      title: sharingTitle,
      description: sharingDescription,
    },
  };
}

export function createArticleMetadata(
  article: ArticleMetadata,
  basePath: string,
): Metadata {
  const path = `${basePath.replace(/\/+$/, "")}/${article.slug}/`;

  return {
    title: article.title,
    description: article.summary,
    alternates: {
      canonical: path,
    },
    openGraph: {
      ...defaultOpenGraph,
      type: "article",
      title: article.title,
      description: article.summary,
      url: path,
      publishedTime: article.date,
      authors: [siteName],
      images: article.image
        ? [
            {
              url: article.image,
              alt: article.imageAlt ?? article.title,
            },
          ]
        : defaultOpenGraph.images,
    },
    twitter: {
      ...defaultTwitter,
      title: article.title,
      description: article.summary,
      images: article.image ? [article.image] : defaultTwitter.images,
    },
  };
}
