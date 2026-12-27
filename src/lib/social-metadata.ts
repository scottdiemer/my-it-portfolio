export const defaultSocialImage = {
  url: "/images/social/social-preview.jpg",
  width: 1200,
  height: 630,
  alt: "Scott Diemer - A Retailer's Perspective. A Manufacturer's Advantage.",
};

export const defaultOpenGraph = {
  siteName: "Scott Diemer",
  locale: "en_US",
  images: [defaultSocialImage],
};

export const defaultTwitter = {
  card: "summary_large_image" as const,
  images: [defaultSocialImage.url],
};
