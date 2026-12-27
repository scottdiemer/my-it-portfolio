import sharp from "sharp";
import path from "node:path";
import { readdir, mkdir, stat } from "node:fs/promises";

import {
  responsiveWidths,
  imageQuality,
  optimizedDirectories,
  optimizedImageDirectory,
  isOptimizableImage,
} from "../src/lib/image-config.mjs";

const publicDirectory = path.resolve("public");

let generated = 0;
let skipped = 0;
let totalBytes = 0;

async function optimizeImage(sourcePath) {
  const relativePath = path
    .relative(publicDirectory, sourcePath)
    .split(path.sep)
    .join("/");

  const sourceUrl = `/${relativePath}`;

  if (!isOptimizableImage(sourceUrl)) {
    return;
  }

  const metadata = await sharp(sourcePath).metadata();
  const sourceStats = await stat(sourcePath);

  const imageName = sourceUrl
    .replace(/^\/images\//, "")
    .replace(/\.webp$/i, "");

  console.log(`\n${sourceUrl} (${metadata.width}x${metadata.height})`);

  for (const width of responsiveWidths) {
    if (width > metadata.width) {
      continue;
    }
    const outputUrl =
      `${optimizedImageDirectory}${imageName}` +
      `-${width}w-q${imageQuality}.webp`;

    const outputPath = path.join(publicDirectory, outputUrl.replace(/^\//, ""));

    await mkdir(path.dirname(outputPath), {
      recursive: true,
    });

    try {
      const outputStats = await stat(outputPath);

      if (outputStats.mtimeMs >= sourceStats.mtimeMs) {
        skipped++;
        totalBytes += outputStats.size;
        continue;
      }
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }

    const result = await sharp(sourcePath)
      .resize({
        width,
        withoutEnlargement: true,
      })
      .webp({
        quality: imageQuality,
        effort: 6,
      })
      .toFile(outputPath);

    generated++;
    totalBytes += result.size;

    console.log(
      `  ${width}w: ${result.width}x${result.height}` +
        ` | ${(result.size / 1024).toFixed(1)} KiB`,
    );
  }
}

async function processDirectory(directory) {
  const entries = await readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await processDirectory(entryPath);
    } else if (entry.isFile()) {
      await optimizeImage(entryPath);
    }
  }
}

async function main() {
  console.log("Generating responsive WebP images...");

  for (const directory of optimizedDirectories) {
    await processDirectory(
      path.join(publicDirectory, directory.replace(/^\//, "")),
    );
  }

  console.log("\nImage optimization complete.");
  console.log(`Generated: ${generated}`);
  console.log(`Unchanged: ${skipped}`);
  console.log(`Total storage: ${(totalBytes / 1024 / 1024).toFixed(2)} MiB`);
}

main().catch((error) => {
  console.error("Image optimization failed:", error);
  process.exitCode = 1;
});
