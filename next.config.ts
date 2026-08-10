import type { NextConfig } from "next";

/**
 * Security headers. A trust centre that leaks a permissive header profile
 * undermines its own argument, so these are set deliberately rather than
 * left to defaults.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

/**
 * HSTS is opt-in via ENABLE_HSTS=1, and must only be switched on where the
 * site is genuinely served over HTTPS.
 *
 * It is NOT sent by default because `next start` runs in production mode
 * locally over plain HTTP. Chrome treats `localhost` as a trustworthy
 * origin, so it can latch an HSTS entry from a local run and thereafter
 * force https://localhost:<port> — which a plain-HTTP dev server cannot
 * answer, producing a browser error page before any request reaches the
 * app. Set ENABLE_HSTS=1 in the hosting environment, or let the CDN or
 * reverse proxy in front of the real domain emit the header instead.
 */
if (process.env.ENABLE_HSTS === "1") {
  securityHeaders.push({
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  });
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "www.zilkee.com", pathname: "/cdn/**" },
      { protocol: "https", hostname: "cdn.shopify.com", pathname: "/**" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
