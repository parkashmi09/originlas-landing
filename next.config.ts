import type { NextConfig } from "next";

// ORYVA studio site: static and front-end only. Everything the page shows comes from src/lib and assets/.
const nextConfig: NextConfig = {
  devIndicators: false,
  // phones get quality 50, desktop widths 85 (src/lib/image-loader.ts, passed per image by src/components/Img.tsx).
  // The default loader stays on: loader "custom" switches the /_next/image optimizer off in production.
  images: { qualities: [50, 85] },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};

export default nextConfig;
