import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import TenMonths from "@/components/home/TenMonths";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/courses/certified-game-developer",
  "Safya Academy Certified Game Developer (TSACGD) | The Safya Academy",
  "A 10-month path for ages 9–15: Scratch first, then Roblox game development. See every month, the certificate and the fee.",
);

export default function CertifiedGameDeveloperPage() {
  return (
    <PageShell active="courses" certBand={false} waText="Hello The Safya Academy! I have a question about the 10-month path (TSACGD).">
      <TenMonths />
    </PageShell>
  );
}
