import {
  imageSizes,
  deviceSizes,
  imageQuality,
} from "./src/lib/image-config.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.mjs",
    imageSizes,
    deviceSizes,
    qualities: [imageQuality],
  },
  allowedDevOrigins: ["192.168.1.145"],
};

export default nextConfig;
