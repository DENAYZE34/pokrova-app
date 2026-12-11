import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Static export for the marketing-only GitHub Pages demo build
  // (branch: static-demo). The full app (auth, DB-backed routes) is not
  // exportable and stays on the real deployment (see CLAUDE.md / README).
  output: "export",
  basePath: "/pokrova-app",
  assetPrefix: "/pokrova-app",
  images: { unoptimized: true },
  // Cache Components assumes a mostly-static app; this app is session/cookie-driven
  // on every authenticated route (/discover, /profile, /messages), so disable it
  // (and the partialPrefetching flag that depends on it) rather than fighting
  // the prerenderer with per-page opt-outs.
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
