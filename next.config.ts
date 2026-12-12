import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Serve images as they are: the Vercel image optimization quota is used up.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  async redirects() {
    return [{ source: "/en/", destination: "/en/home/", statusCode: 301 }];
  },
};

export default createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
