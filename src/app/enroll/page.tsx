import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import EnrollForm from "@/components/enroll/EnrollForm";
import "./enroll.css";

export const metadata: Metadata = pageMeta(
  "/enroll",
  "Enroll Now | The Safya Academy",
  "Enroll in Scratch Programming (4 months) or Computer Basics (2 months) at The Safya Academy. Choose your course, preferred class time, and payment plan.",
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
