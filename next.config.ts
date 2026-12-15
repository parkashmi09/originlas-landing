import type { NextConfig } from "next";

// ORYVA studio site: static and front-end only. Everything the page shows comes from src/lib and assets/.
const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};

export default nextConfig;
