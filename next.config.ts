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
