import type { NextConfig } from "next";

// ORYVA studio site: static and front-end only. Everything the page shows comes from src/lib and assets/.
const nextConfig: NextConfig = {
  devIndicators: false,
  // phones get quality 50, desktop widths 85 (src/lib/image-loader.ts)
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts", qualities: [50, 85] },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};

export default nextConfig;
