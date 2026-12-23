import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Basic security headers for every page.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
      // Pictures and clips stay on the visitor's device, so the next page and the next visit do not ask again.
      // A changed picture shows after a day at most; for an instant change, give the file a new name.
      ...["/assets/:path*", "/images/:path*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      })),
    ];
  },
  // Old static URLs (e.g. /courses/scratch.html) keep working after the move to Next.js.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/enroll.html", destination: "/enroll", permanent: true },
      { source: "/courses/scratch.html", destination: "/courses/scratch", permanent: true },
      { source: "/courses/computer-basics.html", destination: "/courses/computer-basics", permanent: true },
    ];
  },
};

export default nextConfig;
