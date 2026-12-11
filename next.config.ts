import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

// Static files in /public are served with no long cache by default. A day of
// caching + background revalidation keeps repeat visits fast, and replaced
// images (same file name) still show up within a day.
const staticCache = [
  {
    key: "Cache-Control",
    value: "public, max-age=86400, stale-while-revalidate=604800",
  },
];

const nextConfig: NextConfig = {
  images: {
    // Gallery screenshots use quality 80 (75 is the default).
    qualities: [75, 80],
    // Keep resized images cached for 31 days (default is only 4 hours), so a
    // screenshot is generated once and then served instantly.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/projects/:path*", headers: staticCache },
      { source: "/icons/:path*", headers: staticCache },
      { source: "/my_image.jpg", headers: staticCache },
    ];
  },
};

export default nextConfig;
