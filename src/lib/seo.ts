import type { Metadata } from "next";

export const SITE_URL = "https://the-safya-academy.vercel.app";

/* Per-page metadata with a canonical URL and matching Open Graph / Twitter
   tags (a page's openGraph replaces the root one, so each page sets its own). */
export function pageMeta(path: string, title: string, description: string, shareTitle = title): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "The Safya Academy",
      url: path,
      title: shareTitle,
      description,
      images: [{ url: "/assets/og-hero.jpg", width: 1200, height: 630, alt: "A student in a live online class at The Safya Academy" }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description },
  };
}
