import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { EARLY_BIRD_LABEL } from "@/lib/courses";
import "../courses/courses.css";
import "../info-pages.css";

export const metadata: Metadata = pageMeta(
  "/about",
  "About Us | The Safya Academy",
  "Learn about The Safya Academy: our mission, teaching philosophy, and live online courses in Scratch Programming and Computer Basics.",
);

const STEPS = [
  { n: "01", t: "Learn it.", d: "A clear live demo of each new idea." },
  { n: "02", t: "Understand it.", d: "Questions answered on the spot." },
  { n: "03", t: "Prepare it.", d: "Students build it themselves." },
  { n: "04", t: "Present it.", d: "They show their work with confidence." },
];

const PILLARS = [
  { icon: "i-video", title: "Live Screen-by-Screen Guidance", text: "Every session is live. Students ask questions on the spot, share their screens when stuck, and follow structured step-by-step demonstrations." },
  { icon: "i-seed", title: "Encouraging, Beginner-Safe Space", text: "Mistakes are treated as part of learning. We keep explanations clear, jargon-free and patient so beginners gain confidence quickly." },
  { icon: "i-whatsapp", title: "Support Beyond Class Hours", text: "Students receive regular practice tasks and 24/7 WhatsApp learning support whenever they need help outside class time." },
];

export default function AboutPage() {
  return (
    <PageShell
      active="about"
      ebBar={
        <>
          <span className="eb-tag">Early Bird</span>
          <span>Save up to <strong>Rs. 5,000</strong> on your child&apos;s course. <b className="eb-count" data-eb-countdown="">Ends {EARLY_BIRD_LABEL}</b></span>
          <Link className="eb-bar-link" href="/enroll">Claim Early Bird Fee →</Link>
        </>
      }
    >
      {/* ============ HERO ============ */}
      <section className="oc-hero" aria-labelledby="abTitle">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>About Us</span></nav>
          <p className="oc-tag reveal">About Us</p>
          <h1 id="abTitle" className="reveal">Practical learning, <span>taught with patience</span></h1>
          <p className="oc-lead reveal">The Safya Academy is an online academy where students learn digital skills by building, practising and presenting their own work, not by memorising.</p>
          <ul className="oc-perks reveal">
            <li><svg aria-hidden="true"><use href="#i-video" /></svg><span><b>100% live</b>never pre-recorded</span></li>
            <li><svg aria-hidden="true"><use href="#i-code" /></svg><span><b>Two focused tracks</b>Scratch &amp; Computer Basics</span></li>
            <li><svg aria-hidden="true"><use href="#i-award" /></svg><span><b>Certificate</b>after the final exam</span></li>
            <li><svg aria-hidden="true"><use href="#i-whatsapp" /></svg><span><b>WhatsApp support</b>outside class time</span></li>
          </ul>
        </div>
      </section>

      {/* ============ MISSION ============ */}
      <section className="oc-section" aria-labelledby="missionTitle">
        <div className="container ip-split">
          <div className="ip-media reveal">
            <div className="oc-frame">
              <span className="oc-dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="oc-live"><i aria-hidden="true" />Live class</span>
              <div className="oc-media ip-photo">
                <img src="/assets/about-child-coding.webp" width={900} height={712} loading="lazy" decoding="async" alt="Illustration of a student learning in a live online class at The Safya Academy" />
              </div>
            </div>
          </div>
          <div className="ip-copy reveal">
            <p className="oc-tag">Our Mission</p>
            <h2 id="missionTitle">From first click to <span>real confidence</span></h2>
            <p>We started The Safya Academy to give students live, attentive online instruction where every concept is explained clearly and practiced hands-on.</p>
            <p>Today, we offer two focused tracks: <strong>Scratch Programming</strong> for young learners building logical thinking through games and animations, and <strong>Computer Basics</strong> for practical fluency in English typing, Microsoft Word, Microsoft Excel, and Canva graphic design.</p>
          </div>
        </div>

        <div className="container">
          <ol className="ip-steps" aria-label="Our four-step approach">
            {STEPS.map((s, i) => (
              <li key={s.n} className="reveal" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <span className="ip-step-n">{s.n}</span>
                <b>{s.t}</b>
                <small>{s.d}</small>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ HOW WE TEACH ============ */}
      <section className="oc-section oc-running" aria-labelledby="teachTitle">
        <div className="container">
          <div className="oc-head reveal">
            <p className="oc-tag">How We Teach</p>
            <h2 id="teachTitle">What makes our classes different</h2>
          </div>
          <div className="ip-glass-grid">
            {PILLARS.map((p, i) => (
              <article key={p.title} className="oc-batch ip-glass reveal" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <span className="ip-glass-ico"><svg aria-hidden="true"><use href={`#${p.icon}`} /></svg></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ COURSES CTA ============ */}
      <section className="oc-section" aria-labelledby="abCtaTitle">
        <div className="container">
          <div className="ip-cta reveal">
            <div>
              <p className="oc-tag">Our Courses</p>
              <h2 id="abCtaTitle">Explore our two live courses</h2>
              <p>Start with Scratch Programming (4 months) or Computer Basics (2 months), both with live teaching and dedicated support.</p>
            </div>
            <div className="ip-cta-actions">
              <Link className="btn btn-primary btn-lg" href="/courses/scratch">Scratch Programming <svg className="btn-ico" aria-hidden="true"><use href="#i-arrow" /></svg></Link>
              <Link className="btn btn-accent btn-lg" href="/courses/computer-basics">Computer Basics <svg className="btn-ico" aria-hidden="true"><use href="#i-arrow" /></svg></Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
