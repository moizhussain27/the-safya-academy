import Link from "next/link";

export const metadata = { title: "Page Not Found | The Safya Academy" };

export default function NotFound() {
  return (
    <main id="main" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 32, background: "var(--sky-50)" }}>
      <div style={{ textAlign: "center", maxWidth: 480, background: "#fff", padding: "44px 32px", borderRadius: 28, boxShadow: "0 0 0 1px var(--line), var(--shadow-md)" }}>
        <p className="kicker" style={{ marginBottom: 12 }}>404 · Page Not Found</p>
        <h1 style={{ fontSize: "2.2rem", marginBottom: 12 }}>We couldn’t find that page</h1>
        <p style={{ color: "var(--muted)", marginBottom: 28 }}>Head back to The Safya Academy homepage to explore Scratch Programming, Computer Basics, or enroll.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
          <Link href="/" className="btn btn-primary">Go to Homepage</Link>
          <Link href="/enroll" className="btn btn-ghost">Enroll Now</Link>
        </div>
      </div>
    </main>
  );
}
