import type { Metadata } from "next";
import CampPage from "@/components/camp/CampPage";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/courses/python", "Python Programming for Ages 10–15 | The Safya Academy", "A live online course where children aged 10–15 learn Python programming: variables, loops, lists, functions and problem solving, with their own programs and a game. Four months, starting 12 January 2027.");

export default function PythonPage() {
  return <CampPage id="python" />;
}
