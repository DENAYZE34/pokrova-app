import type { NextConfig } from "next";

// Content-Security-Policy is set per-request in src/middleware.ts instead of
// here: script-src needs a fresh nonce on every request (so inline hydration
// scripts can run without 'unsafe-inline'), which a static header() can't do.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  /* config options here */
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
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
