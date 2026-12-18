import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import "./courses/courses.css";

export const metadata: Metadata = { title: "Page Not Found | The Safya Academy", robots: { index: false } };

export default function NotFound() {
  return (
    <PageShell>
      <section className="oc-hero" aria-labelledby="nfTitle" style={{ paddingBottom: "clamp(72px, 9vw, 120px)" }}>
        <div className="container">
          <p className="oc-tag" style={{ marginTop: "clamp(24px, 5vw, 56px)" }}>404 · Page not found</p>
          <h1 id="nfTitle">We couldn&apos;t find <span>that page</span></h1>
          <p className="oc-lead">The link may be old or mistyped. Explore our live courses or go back to the homepage.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 32 }}>
            <Link href="/" className="btn btn-primary btn-lg">Go to Homepage</Link>
            <Link href="/courses" className="btn btn-ghost btn-lg">View Courses</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
