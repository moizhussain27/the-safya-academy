import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/courses", priority: 0.9 },
  { path: "/courses/scratch", priority: 0.9 },
  { path: "/courses/computer-basics", priority: 0.9 },
  { path: "/courses/game-dev-camp", priority: 0.9 },
  { path: "/courses/game-creator", priority: 0.9 },
  { path: "/courses/python", priority: 0.9 },
  { path: "/courses/young-ai-creators", priority: 0.9 },
  { path: "/courses/certified-game-developer", priority: 0.7 },
  { path: "/enroll", priority: 0.8 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: `${SITE_URL}${p.path === "/" ? "" : p.path}`, changeFrequency: "weekly", priority: p.priority }));
}
