import {
  isOptimizableImage,
  optimizedImageDirectory,
  imageQuality,
} from "./image-config.mjs";

export default function imageLoader({ src, width, quality }) {
  if (!isOptimizableImage(src)) {
    return src;
  }

  const relativePath = src.replace(/^\/images\//, "").replace(/\.webp$/i, "");

  return `${optimizedImageDirectory}${relativePath}-${width}w-q${quality ?? imageQuality}.webp`;
}
