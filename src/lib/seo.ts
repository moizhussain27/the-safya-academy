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
      images: [{ url: "/assets/og-image.jpg", alt: "The Safya Academy: live online courses" }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description },
  };
}
