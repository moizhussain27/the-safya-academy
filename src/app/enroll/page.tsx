import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import EnrollForm from "@/components/enroll/EnrollForm";
import "./enroll.css";

export const metadata: Metadata = pageMeta(
  "/enroll",
  "Enroll Now | The Safya Academy",
  "Enroll in the Winter Camp, Scratch, Python, Roblox, Young AI Creators or Computer Basics at The Safya Academy. Choose the course and class time, then pay with Easypaisa.",
);

export default function EnrollPage() {
  return (
    <PageShell
      active="enroll"
      waText="Hello The Safya Academy! I need help with course registration."
      ebBar={
      <>
        <span className="eb-tag">Early Bird</span>
        <span>Early Bird prices are already applied below. Save up to <strong>Rs. 5,000</strong>. <b className="eb-count" data-eb-countdown="">Ends 20 December 2026</b></span>
      </>
    }
    >
      <EnrollForm />
    </PageShell>
  );
}
