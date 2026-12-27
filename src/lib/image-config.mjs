export const imageSizes = [96, 192];

export const deviceSizes = [320, 480, 640, 768, 960, 1200, 1500];

export const responsiveWidths = [...imageSizes, ...deviceSizes].sort(
  (a, b) => a - b,
);

export const imageQuality = 80;

export const optimizedDirectories = [
  "/images/personal/",
  "/images/industry/",
  "/images/case-studies/",
  "/images/insights/",
];

export const optimizedImageDirectory = "/images/optimized/";

export function isOptimizableImage(src) {
  return (
    optimizedDirectories.some((directory) => src.startsWith(directory)) &&
    /\.webp$/i.test(src)
  );
}
