import type { Metadata } from "next";
import CampPage from "@/components/camp/CampPage";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/courses/young-ai-creators", "Young AI Creators: AI for Ages 10–15 | The Safya Academy", "A live online course where children aged 10–15 learn storytelling, image generation and video generation with AI, then build an app, safely and honestly. Four months, starting 11 January 2027.");

export default function YoungAiCreatorsPage() {
  return <CampPage id="young-ai-creators" />;
}
