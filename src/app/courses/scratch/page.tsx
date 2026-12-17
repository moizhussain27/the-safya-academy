import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import HeroVisual from "@/components/scratch/HeroVisual";
import SectionNav from "@/components/scratch/SectionNav";
import Roadmap from "@/components/scratch/Roadmap";
import ProjectShowcase from "@/components/scratch/ProjectShowcase";
import LiveClasses from "@/components/scratch/LiveClasses";
import Confidence from "@/components/scratch/Confidence";
import Certification from "@/components/scratch/Certification";
import StickyRegister from "@/components/scratch/StickyRegister";
import MotionRoot from "@/components/scratch/MotionRoot";
import { PROJECT_RANGE } from "@/lib/scratchProgram";
import { SAFYA_CONFIG, waLink } from "@/lib/config";
import "./scratch.css";

export const metadata: Metadata = {
  title: "Scratch Coding Classes for Kids (Ages 7–15) | Live Online | The Safya Academy",
  description:
    "Live online Scratch coding classes for kids aged 7–15. A 4-month course with 50–70 practical projects, and a final exam certificate.",
  openGraph: {
    title: "Scratch Coding Classes for Kids | The Safya Academy",
    description: "100% live, interactive online Scratch classes for ages 7–15. Build games, animations and interactive apps in a 4-month course.",
    images: ["/assets/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Scratch Programming",
  description:
    "A 4-month live online Scratch programming course for children aged 7–15. Students learn programming fundamentals by creating games, animations and interactive projects.",
  provider: { "@type": "EducationalOrganization", name: "The Safya Academy" },
  educationalLevel: "Beginner",
  typicalAgeRange: "7-15",
  inLanguage: "en",
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "online",
    courseSchedule: { "@type": "Schedule", byDay: ["https://schema.org/Saturday", "https://schema.org/Sunday"], duration: "PT1H", repeatFrequency: "P1W" },
  },
};

const WHY = [
  { icon: "i-code", title: "Real programming ideas", text: "Loops, events, variables and conditions, the same ideas professional programmers use." },
  { icon: "i-bulb", title: "Logical thinking", text: "Planning step by step and thinking in “if this, then that”." },
  { icon: "i-repeat", title: "Problem-solving", text: "Finding and fixing bugs builds patience and confidence." },
  { icon: "i-sparkle", title: "Creativity", text: "Their own characters, sounds, stories and worlds." },
];

const FAQS = [
  {
    q: "Is Scratch suitable for complete beginners?",
    a: <>Yes. Scratch is made for first-time programmers. Children drag and snap visual blocks instead of typing code, so they can focus on ideas and logic from day one. No previous coding experience is needed.</>,
    open: true,
  },
  {
    q: "How long is the course, and how do payments work?",
    a: <>The course runs for <b>4 months</b> and the new batch starts on <b>19 December 2026</b>. You can pay monthly, or pay once for all 4 months and save compared with paying month by month.</>,
  },
  {
    q: "How does Early Bird pricing work?",
    a: <>Registrations completed by <b>19 December 2026</b> (Pakistan time) qualify for Early Bird fees: <b>Rs. 10,000</b> one-time for all 4 months, or <b>Rs. 4,200/month</b>. After 19 December 2026, regular fees apply automatically: Rs. 15,000 one-time, or Rs. 5,000/month.</>,
  },
  {
    q: "Is support available outside class hours?",
    a: <>Yes. Students get 24/7 learning support on WhatsApp, so they can ask for help with homework or projects whenever they need it.</>,
  },
];

export default function ScratchCoursePage() {
  return (
    <PageShell
      active="courses"
      cta={{ label: "Register Now", href: "/enroll?course=scratch" }}
      waText="Hello The Safya Academy! I have a question about the Scratch Programming course."
      ebBar={
        <>
          <span className="eb-tag">Early Bird Offer</span>
          <span>Early Bird: <strong>Rs. 10,000 for the full 4-month course</strong> <s>Rs. 15,000</s> until <strong>19 December 2026</strong> (<span data-eb-countdown="">Limited-time offer</span>). New batch starts <strong>19 December 2026</strong>.</span>
          <Link className="eb-bar-link" href="/enroll?course=scratch">Register Now →</Link>
        </>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MotionRoot>
        {/* ============ HERO ============ */}
        <section className="hero sx-hero" aria-labelledby="heroTitle">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/#courses">Our Courses</Link> <span aria-hidden="true">/</span> <span>Scratch Programming</span>
            </nav>
          </div>
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow sx-eyebrow">
                <span className="sx-live-tag"><span className="sx-live-dot" />LIVE ONLINE</span>
                Ages 7–15 · Turn screen time into creative time
              </p>
              <h1 id="heroTitle">Scratch Coding Classes <span className="hl">for Kids</span></h1>
              <p className="lead">Your child learns to code by building real games, animations and interactive apps in live online classes with an instructor.</p>

              {/* Key facts, kept to one quiet list. The duration detail lives in the roadmap. */}
              <ul className="sx-hero-points" aria-label="Course highlights">
                <li><svg><use href="#i-check" /></svg><span><b>4-month course</b> · new batch starts <b>19 Dec 2026</b></span></li>
                <li><svg><use href="#i-check" /></svg><span><b>{PROJECT_RANGE}</b> practical projects</span></li>
                <li><svg><use href="#i-check" /></svg><span><b>100% live</b> online classes · Sat &amp; Sun</span></li>
              </ul>

              <div className="hero-ctas" id="heroCtas">
                <Link href="/enroll?course=scratch" className="btn btn-accent btn-lg">Register Now <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
                <a href="#curriculum" className="btn btn-ghost btn-lg">Explore Curriculum</a>
              </div>
              <p className="sx-hero-price">
                From <b data-price-course="scratch" data-price-plan="monthly" data-price-part="active">Rs. 4,200</b> / month
                <span data-early-bird-only=""> · Early Bird until 19 Dec 2026</span>
              </p>
            </div>

            <HeroVisual />
          </div>
        </section>

        <SectionNav />

        {/* ============ WHY SCRATCH (compact) ============ */}
        <section className="sx-why" aria-labelledby="whyTitle">
          <div className="container">
            <h2 id="whyTitle" className="sr-only">Why learn Scratch?</h2>
            <ul className="sx-why-grid">
              {WHY.map((w) => (
                <li key={w.title} className="reveal">
                  <span className="sx-why-ico"><svg><use href={`#${w.icon}`} /></svg></span>
                  <span><b>{w.title}</b><small>{w.text}</small></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Roadmap />

        {/* ============ PROJECTS ============ */}
        <section className="section section-tint sx-proj-section" id="projects" aria-labelledby="projTitle">
          <div className="container">
            <div className="sx-proj-head reveal">
              <div className="sx-proj-count" aria-hidden="true"><b>{PROJECT_RANGE}</b><small>practical projects</small></div>
              <div>
                <p className="kicker">Learning by making</p>
                <h2 id="projTitle">Every concept becomes something your child built</h2>
                <p className="section-sub">Across the course, students complete about <b>{PROJECT_RANGE} practical projects</b>. Here are the kinds of things they make. Two of them you can play right here.</p>
                <ul className="sx-kinds" aria-label="Project types">
                  <li className="sx-kind k-game">Games</li>
                  <li className="sx-kind k-anim">Animations</li>
                  <li className="sx-kind k-app">Interactive apps</li>
                  <li className="sx-kind k-story">Stories</li>
                  <li className="sx-kind k-exp">Creative coding &amp; experiments</li>
                </ul>
              </div>
            </div>
            <ProjectShowcase />
            <p className="sx-disclaimer">Example projects created by The Safya Academy to show the types of work students build. They are not student submissions.</p>
          </div>
        </section>

        <LiveClasses />
        <Confidence />
        <Certification />

        {/* ============ MID-PAGE REGISTRATION CTA ============ */}
        <section className="sx-mid-cta" aria-labelledby="midCtaTitle">
          <div className="container">
            <div className="sx-mid-inner reveal">
              <div>
                <h2 id="midCtaTitle">Ready to start coding?</h2>
                <p>4 months · live online · Sat &amp; Sun · ages 7–15 · new batch starts 19 December 2026.</p>
              </div>
              <div className="sx-mid-actions">
                <Link href="/enroll?course=scratch" className="btn btn-accent btn-lg">Register Now <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
                <Link href="/contact" className="btn sx-btn-glass btn-lg" data-wa-link="Hello The Safya Academy! I have a question about the Scratch Programming course.">
                  <svg className="btn-ico"><use href="#i-whatsapp" /></svg> Ask a question
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PRICING ============ */}
        <section className="section" id="pricing" aria-labelledby="priceTitle">
          <div className="container">
            <div className="section-head reveal">
              <p className="kicker">Fees</p>
              <h2 id="priceTitle">One 4-month course, two ways to pay</h2>
              <p className="section-sub">Both options cover the complete course. Paying for all 4 months upfront simply costs less.</p>
            </div>

            <div className="eb-notice reveal" data-early-bird-only="">
              <span className="eb-tag">Early Bird Discount</span>
              <span>Register by <strong>19 December 2026</strong> to lock in Early Bird pricing. Regular fees apply automatically after the deadline.</span>
            </div>

            <div className="price-grid sx-price-grid">
              <article className="price-card sx-plan reveal" aria-labelledby="planMonthly">
                <p className="sx-plan-kicker">Flexible</p>
                <h3 id="planMonthly">Pay monthly</h3>
                <p className="price">
                  <span className="cur">Rs.</span>{" "}
                  <span data-price-course="scratch" data-price-plan="monthly" data-price-part="active-number">4,200</span>{" "}
                  <span className="per">/ month</span>
                </p>
                <p className="price-compare" data-early-bird-only="">
                  <s data-price-course="scratch" data-price-plan="monthly" data-price-part="regular">Rs. 5,000</s>
                  <span className="eb-save-chip">Early Bird · Save <span data-price-course="scratch" data-price-plan="monthly" data-price-part="savings">Rs. 800</span>/mo</span>
                </p>
                <div className="sx-plan-total">
                  <span>4 monthly payments</span>
                  <b><span data-price-course="scratch" data-price-plan="monthly" data-price-part="course-total">Rs. 16,800</span> <small>total</small></b>
                </div>
                <ul className="price-list">
                  <li><svg><use href="#i-check" /></svg>Spread the fee across the 4 months</li>
                  <li><svg><use href="#i-check" /></svg>Same complete 4-month course</li>
                  <li><svg><use href="#i-check" /></svg>Live weekend classes (Sat &amp; Sun) + 24/7 support</li>
                </ul>
                <Link href="/enroll?course=scratch&plan=monthly" className="btn btn-outline btn-block">Register · Pay monthly</Link>
              </article>

              <article className="price-card sx-plan featured reveal" aria-labelledby="planOnetime">
                <span className="ribbon">Recommended</span>
                <p className="sx-plan-kicker">Best value</p>
                <h3 id="planOnetime">Pay once for all 4 months</h3>
                <p className="price">
                  <span className="cur">Rs.</span>{" "}
                  <span data-price-course="scratch" data-price-plan="onetime" data-price-part="active-number">10,000</span>{" "}
                  <span className="per">/ 4 months</span>
                </p>
                <p className="price-compare" data-early-bird-only="">
                  <s data-price-course="scratch" data-price-plan="onetime" data-price-part="regular">Rs. 15,000</s>
                  <span className="eb-save-chip">Early Bird · Save <span data-price-course="scratch" data-price-plan="onetime" data-price-part="savings">Rs. 5,000</span></span>
                </p>
                <div className="sx-plan-total is-save">
                  <span>Works out to <span data-price-course="scratch" data-price-plan="onetime" data-price-part="per-month">Rs. 2,500</span> / month</span>
                  <b>You save <span data-price-course="scratch" data-price-plan="onetime" data-price-part="bundle-savings">Rs. 6,800</span></b>
                </div>
                <ul className="price-list">
                  <li><svg><use href="#i-check" /></svg>Lowest total cost for the full course</li>
                  <li><svg><use href="#i-check" /></svg>Same complete 4-month course</li>
                  <li><svg><use href="#i-check" /></svg>One payment, nothing to remember each month</li>
                </ul>
                <Link href="/enroll?course=scratch&plan=onetime" className="btn btn-accent btn-block">Register · Pay once</Link>
              </article>
            </div>

            {/* Side-by-side totals so parents can see the difference at a glance */}
            <div className="sx-price-compare reveal" role="group" aria-label="Total cost for the full 4 months">
              <div><span>Monthly × 4</span><b><span data-price-course="scratch" data-price-plan="monthly" data-price-part="course-total">Rs. 16,800</span></b></div>
              <div className="is-best"><span>One-time, all 4 months</span><b><span data-price-course="scratch" data-price-plan="onetime" data-price-part="active">Rs. 10,000</span></b></div>
              <div className="is-save"><span>Saving when you pay upfront</span><b><span data-price-course="scratch" data-price-plan="onetime" data-price-part="bundle-savings">Rs. 6,800</span></b></div>
            </div>

            <div className="sx-included reveal" aria-labelledby="includedTitle">
              <h3 id="includedTitle">Included in the 4-month course</h3>
              <div className="sx-included-stages" style={{ gridTemplateColumns: "1fr" }}>
                <div><span className="sx-inc-tag">Months 1–4 · starts 19 Dec 2026</span><b>Scratch Fundamentals</b><small>From the first block to their own 2D adventure game.</small></div>
              </div>
              <ul className="sx-included-list">
                <li><svg><use href="#i-video" /></svg>2 live classes a week, 1 hour each (Sat &amp; Sun)</li>
                <li><svg><use href="#i-code" /></svg><span><b>{PROJECT_RANGE}</b> practical projects</span></li>
                <li><svg><use href="#i-chat" /></svg>24/7 learning support on WhatsApp</li>
                <li><svg><use href="#i-repeat" /></svg>Homework and practice after every class</li>
                <li><svg><use href="#i-trophy" /></svg>Final exam, with a certificate for students who pass</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="section section-tint" id="faqs" aria-labelledby="faqTitle">
          <div className="container faq-grid">
            <div className="faq-intro reveal">
              <p className="kicker">FAQs</p>
              <h2 id="faqTitle">A few more questions</h2>
              <p className="section-sub">Course length, projects, live classes and the certificate are explained above. Here are the other questions parents often ask.</p>
              <a href={waLink("Hello The Safya Academy! I have a question about the Scratch Programming course.")} target="_blank" rel="noopener" className="btn btn-ghost" data-wa-link="Hello The Safya Academy! I have a question about the Scratch Programming course."><svg className="btn-ico"><use href="#i-whatsapp" /></svg> Ask on WhatsApp: {SAFYA_CONFIG.whatsappDisplay}</a>
            </div>
            <div className="faq-list reveal">
              {FAQS.map((f) => (
                <details className="faq" key={f.q} open={f.open}>
                  <summary>{f.q}<span className="faq-ico" aria-hidden="true"></span></summary>
                  <div className="faq-body"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============ FINAL CTA ============ */}
        <section className="final-cta" id="final-cta" aria-labelledby="ctaTitle">
          <div className="container final-inner reveal">
            <div className="final-blocks" aria-hidden="true">
              <div className="blk hat events">when <svg className="flag-ico"><use href="#i-flag" /></svg> clicked</div>
              <div className="blk looks">say <span className="pill">I made this!</span></div>
            </div>
            <h2 id="ctaTitle">Your Child’s Coding Journey Starts Here.</h2>
            <p>Give your child the opportunity to explore, create and build something of their own, live with an instructor, from home.</p>
            <Link href="/enroll?course=scratch" className="btn btn-accent btn-lg">Register for Scratch Coding <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
          </div>
        </section>
      </MotionRoot>
      <StickyRegister />
    </PageShell>
  );
}
