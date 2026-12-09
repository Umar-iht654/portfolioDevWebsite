import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components / Partial Prefetching are intentionally off: the site is
  // fully static (no runtime data), and leaving them off lets the case-study
  // route use `dynamicParams = false` for real 404s without a Proxy.
  // Note: Next.js plans to make Cache Components always-on in the next major
  // release, so revisit this when upgrading.
  // Don't generate AGENTS.md (AI-agent instructions) during `next dev`.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    // Serve AVIF to browsers that accept it (≈20–30% smaller), WebP otherwise.
    formats: ["image/avif", "image/webp"],
  },
  // Baseline security headers for every route. A full script CSP is omitted on
  // purpose: Next.js needs per-request nonces for that, which would make these
  // static pages dynamic. HSTS is added by Vercel on HTTPS domains.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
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
