import type { NextConfig } from "next";

// Static export: `npm run build` writes the whole site to ./out,
// which is what Cloudflare serves.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
