import type { Metadata } from "next";
import CampPage from "@/components/camp/CampPage";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/courses/game-creator", "Roblox Game Development for Ages 9–15 | The Safya Academy", "A live online course where children aged 9–15 build, code and finish a complete 3D game in Roblox Studio. Six months, starting 11 January 2027.");

export default function GameCreatorPage() {
  return <CampPage id="game-creator" />;
}
