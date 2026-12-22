import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
  images: {
    remotePatterns: [
      // new URL("https://pub-56989421c96a4a83a6c1e963a31939e6.r2.dev/**"),
      // new URL("https://images.unsplash.com/**"),

      {
        protocol: "https",
        hostname: "**.r2.dev",
        port: "",
        search: "",
      },
      {
        protocol: "https",
        hostname: "kickboxingmorocco.club",
        port: "",
        search: "",
      },
      {
        protocol: "https",
        hostname: "**.unsplash.com",
        port: "",
        search: "",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com/**",
      },
      {
        protocol: "https",
        hostname: "pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/**"
      }
    ],
  },
  output: "standalone",
};

export default nextConfig;
