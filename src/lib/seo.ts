import type { Metadata } from "next";

export const SITE_URL = "https://www.thesafyaacademy.com";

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
      images: [{ url: "/assets/og-home.jpg", width: 1200, height: 630, alt: "The Safya Academy: live online classes in Scratch, Python and Roblox for ages 7 to 15" }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description },
  };
}
