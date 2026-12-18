import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import RegistrationDone from "@/components/enroll/RegistrationDone";
import "../../courses/courses.css";

export const metadata: Metadata = {
  title: "Registration Complete | The Safya Academy",
  robots: { index: false },
};

export default function EnrollSuccessPage() {
  return (
    <PageShell active="enroll">
      <RegistrationDone />
    </PageShell>
  );
}
