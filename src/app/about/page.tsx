// Converted from legacy-static/about.html. Content is unchanged from the static site.
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About Us | The Safya Academy",
  description: "Learn about The Safya Academy — our mission, teaching philosophy, and live online courses in Scratch Programming and Computer Basics.",
};

export default function AboutPage() {
  return (
    <PageShell
      active="about"
      ebBar={
      <>
        <span className="eb-tag">Early Bird Open</span>
        <span>Save on Scratch Programming &amp; Computer Basics when you register by <strong>19 December 2026</strong>.</span>
        <Link className="eb-bar-link" href="/enroll">Enroll Now →</Link>
      </>
    }
    >
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>About Us</span></nav>
          <h1>Practical learning, taught with patience.</h1>
          <p className="lead">The Safya Academy is an online educational institution built on a simple belief: students learn real digital skills by building, practising and presenting — never by passive memorization.</p>
        </div>
      </section>
      <section className="section">
        <div className="container about-grid">
          <figure className="about-media reveal">
            <img src="/assets/about-child-coding.webp" width="900" height="712" loading="lazy" decoding="async" alt="Illustration of a student learning in a live online class at The Safya Academy" />
          </figure>
          <div className="about-copy reveal">
            <p className="kicker">Our Mission</p>
            <h2>From first click to real confidence</h2>
            <p>We started The Safya Academy to give students live, attentive online instruction where every concept is explained clearly and practiced hands-on.</p>
            <p>Today, we offer two focused tracks — <strong>Scratch Programming</strong> for young learners building logical thinking through games and animations, and <strong>Computer Basics</strong> for practical fluency in English typing, Microsoft Word, Microsoft Excel, and Canva graphic design.</p>
            <ol className="tagline" aria-label="Our four-step approach">
              <li><span>01</span>Learn it.</li>
              <li><span>02</span>Understand it.</li>
              <li><span>03</span>Prepare it.</li>
              <li><span>04</span>Present it.</li>
            </ol>
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container">
          <div className="section-head reveal">
            <p className="kicker">How We Teach</p>
            <h2>What makes classes at The Safya Academy different</h2>
          </div>
          <div className="pillars-grid">
            <article className="pillar-card reveal">
              <span className="pillar-ico"><svg><use href="#i-video"></use></svg></span>
              <h3>Live Screen-by-Screen Guidance</h3>
              <p>Every session is live. Students ask questions on the spot, share their screens when stuck, and follow structured step-by-step demonstrations.</p>
            </article>
            <article className="pillar-card reveal">
              <span className="pillar-ico orange"><svg><use href="#i-seed"></use></svg></span>
              <h3>Encouraging, Beginner-Safe Space</h3>
              <p>Mistakes are treated as part of learning. We keep explanations clear, jargon-free and patient so beginners gain confidence quickly.</p>
            </article>
            <article className="pillar-card reveal">
              <span className="pillar-ico green"><svg><use href="#i-whatsapp"></use></svg></span>
              <h3>Support Beyond Class Hours</h3>
              <p>Students receive regular practice tasks and 24/7 WhatsApp learning support whenever they need help outside class time.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="final-cta" style={{ paddingTop: "48px" } as React.CSSProperties}>
        <div className="container final-inner reveal">
          <h2>Explore Our Two Live Courses</h2>
          <p>Start with Scratch Programming (4 months) or Computer Basics (2 months) — both with live teaching and dedicated support.</p>
          <div className="hero-ctas" style={{ justifyContent: "center", marginTop: "0" } as React.CSSProperties}><Link href="/courses/scratch" className="btn btn-accent btn-lg">Scratch Programming</Link> <Link href="/courses/computer-basics" className="btn btn-ghost btn-lg">Computer Basics</Link></div>
        </div>
      </section>
    </PageShell>
  );
}
