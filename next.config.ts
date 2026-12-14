import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // imagens servidas em AVIF/WebP (bem mais leves que PNG/JPG)
  images: { formats: ["image/avif", "image/webp"] },
  // CSS embutido no <head>: a página não espera baixar um arquivo de CSS para aparecer
  experimental: { inlineCss: true },
  cacheComponents: true,
  partialPrefetching: true,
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
