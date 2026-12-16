import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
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
