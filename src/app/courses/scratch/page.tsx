import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import SectionNav from "@/components/scratch/SectionNav";
import Roadmap from "@/components/scratch/Roadmap";
import ProjectShowcase from "@/components/scratch/ProjectShowcase";
import CertTeaser from "@/components/home/CertTeaser";
import StickyRegister from "@/components/scratch/StickyRegister";
import MotionRoot from "@/components/scratch/MotionRoot";
import { CERT_PASS_MARK, PROJECT_RANGE } from "@/lib/scratchProgram";
import { SCRATCH_BATCH_START_LABEL } from "@/lib/courses";
import { SAFYA_CONFIG, waLink } from "@/lib/config";
import "./scratch.css";
import "@/components/camp/camp.css";
import "./scratch-page.css";

export const metadata: Metadata = pageMeta(
  "/courses/scratch",
  "Scratch Coding Classes for Kids (Ages 7–15) | Live Online | The Safya Academy",
  "Live online Scratch coding classes for kids aged 7–15. A 4-month course with 50–70 practical projects, and a final exam certificate.",
  "Scratch Coding Classes for Kids | The Safya Academy",
);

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

const FAQS = [
  {
    q: "Is Scratch suitable for complete beginners?",
    a: <>Yes. Scratch is made for first-time programmers. Children drag and snap visual blocks instead of typing code, so they can focus on ideas and logic from day one. No previous coding experience is needed.</>,
    open: true,
  },
  {
    q: "How long is the course, and how do payments work?",
    a: <>The course runs for <b>4 months</b> and the new batch starts on <b>26 December 2026</b>. You can pay monthly, or pay once for all 4 months and save compared with paying month by month.</>,
  },
  {
    q: "How does Early Bird pricing work?",
    a: <>Registrations completed by <b>20 December 2026</b> (Pakistan time) qualify for Early Bird fees: <b>Rs. 10,000</b> one-time for all 4 months, or <b>Rs. 4,200/month</b>. After 20 December 2026, regular fees apply automatically: Rs. 15,000 one-time, or Rs. 5,000/month.</>,
  },
  {
    q: "Is support available outside class hours?",
    a: <>Yes. Students get 24/7 learning support on WhatsApp, so they can ask for help with homework or projects whenever they need it.</>,
  },
];

const NAV = [
  { id: "curriculum", label: "4-Month Plan" },
  { id: "projects", label: "Projects" },
  { id: "live-classes", label: "Live Classes" },
  { id: "certificate", label: "Certificate" },
  { id: "pricing", label: "Fees & Times" },
  { id: "faqs", label: "FAQs" },
];

const ENROLL = "/enroll?course=scratch";
const WA_TEXT = "Hello The Safya Academy! I have a question about the Scratch Programming course.";

const CLASS_POINTS = [
  { title: "Live, never recorded", text: "Two 1-hour classes every Saturday and Sunday, with an instructor who sees your child’s work and answers back." },
  { title: "Show and tell, every class", text: "Children present what they built, explain how their code works and ask questions. Speaking up becomes normal." },
  { title: "Help between classes", text: "Homework after every class, and 24/7 learning support on WhatsApp when a sprite will not move." },
  { title: "Student of the Month", text: "Every month one student is recognised for growing the most as a learner, not for being the fastest coder." },
];

/** Monthly fee with its Early Bird price; SiteEffects keeps the numbers right after the deadline. */
function Price({ plan, part }: { plan: "monthly" | "onetime"; part: string }) {
  const fallback: Record<string, string> = {
    "monthly:active": "Rs. 4,200", "monthly:regular": "Rs. 5,000", "monthly:course-total": "Rs. 16,800",
    "onetime:active": "Rs. 10,000", "onetime:regular": "Rs. 15,000", "onetime:per-month": "Rs. 2,500", "onetime:bundle-savings": "Rs. 6,800",
  };
  return <span data-price-course="scratch" data-price-plan={plan} data-price-part={part} suppressHydrationWarning>{fallback[`${plan}:${part}`]}</span>;
}

export default function ScratchCoursePage() {
  return (
    <PageShell
      active="courses"
      cta={{ label: "Enroll Now", href: ENROLL, variant: "primary" }}
      waText={WA_TEXT}
      ebBar={
      <>
        <span className="eb-tag">Early Bird</span>
        <span>Full 4-month course for <strong>Rs. 10,000</strong> <s>Rs. 15,000</s>. You save <strong>Rs. 5,000</strong>. <b className="eb-count" data-eb-countdown="">Ends 20 December 2026</b></span>
        <Link className="eb-bar-link" href={ENROLL}>Register Now →</Link>
      </>
    }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MotionRoot>
      <div className="cp is-scratch">
        {/* ============ HERO ============ */}
        <section className="cp-hero sc-hero" aria-labelledby="heroTitle">
          <div className="container sc-hero-grid">
            <div className="cp-hero-copy">
              <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/courses">Courses</Link> <span aria-hidden="true">/</span> <span>Scratch Programming</span></nav>
              <h1 id="heroTitle">Scratch <span>Programming</span></h1>
              <p className="cp-lead">Your child snaps code blocks together and builds real games, animations and stories, live with an instructor. The first step into coding for ages 7 to 15.</p>
              <div className="cp-cta" id="heroCtas">
                <Link className="btn btn-lg cp-btn cp-go" href={ENROLL}>Enroll Now <svg className="btn-ico" aria-hidden="true"><use href="#i-arrow" /></svg></Link>
                <a className="cp-plan" href="#curriculum">See the 4-month plan</a>
              </div>
            </div>
            <figure className="sc-hero-art" aria-hidden="true">
              <div className="sc-window">
                <div className="sc-window-bar"><span className="sc-flag"><svg><use href="#i-flag" /></svg></span><span className="sc-stop" /><b>my-first-game.sb3</b></div>
                <img src="/assets/camp/world-scratch.svg" width={800} height={500} alt="" fetchPriority="high" />
              </div>
              <img className="sc-hero-sheru" src="/assets/camp/sheru-scratch-run.svg" width={346} height={440} alt="" />
            </figure>
          </div>
        </section>

        {/* ============ FACTS ============ */}
        <div className="fx-bar">
          <div className="container">
            <div className="fx">
              <dl>
                <div><dt>Age</dt><dd>7 to 15 <small>years old</small></dd></div>
                <div><dt>Course length</dt><dd>4 months <small>starts {SCRATCH_BATCH_START_LABEL}</small></dd></div>
                <div className="fx-time"><dt>Live classes, pick one</dt><dd>Sat &amp; Sun, 3–4 PM</dd><dd>Sat &amp; Sun, 8–9 PM</dd></div>
                <div className="fx-fee"><dt>Fee</dt><dd><Price plan="monthly" part="active" /> <s data-early-bird-only=""><Price plan="monthly" part="regular" /></s> <small>a month</small></dd></div>
              </dl>
              <Link className="btn btn-lg" href={ENROLL}>Enroll Now</Link>
            </div>
          </div>
        </div>

        <SectionNav links={NAV} label="Scratch course sections" />

        <Roadmap />

        {/* ============ PROJECTS ============ */}
        <section className="sc-proj" id="projects" aria-labelledby="projTitle">
          <div className="container">
            <div className="sc-proj-head">
              <h2 id="projTitle"><span className="sc-big">{PROJECT_RANGE}</span> projects, <span className="nw">step by step.</span> <span className="sc-pop">Try two of them here.</span></h2>
              <p>From a first talking character to a full platformer game. Each project is a little harder than the last, and every one is something your child made and can show.</p>
            </div>
            <ProjectShowcase />
            <p className="sx-disclaimer">Example projects created by The Safya Academy to show the types of work students build. They are not student submissions.</p>
          </div>
        </section>

        {/* ============ HOW CLASSES WORK ============ */}
        <section className="sc-class" id="live-classes" aria-labelledby="classTitle">
          <div className="container">
            <h2 id="classTitle">A real teacher. <span>Every class live.</span></h2>
            <ol className="sc-points">
              {CLASS_POINTS.map((p, i) => (
                <li key={p.title}><b>0{i + 1}</b><h3>{p.title}</h3><p>{p.text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ CERTIFICATE ============ */}
        <section className="sc-cert" id="certificate" aria-labelledby="certTitle">
          <div className="container sc-cert-grid">
            <p className="sc-cert-mark" aria-hidden="true">{CERT_PASS_MARK}<small>%</small></p>
            <div>
              <h2 id="certTitle">A certificate they earn, not one they are given.</h2>
              <p>The course ends with a final exam. A score of <b>{CERT_PASS_MARK}% or above</b> earns The Safya Academy certificate of course completion.</p>
              <ol className="sc-tries">
                <li><b>Final exam</b><span>First attempt</span></li>
                <li><b>Retest 1</b><span>One week later, if below {CERT_PASS_MARK}%</span></li>
                <li><b>Retest 2</b><span>One more week to prepare</span></li>
              </ol>
            </div>
          </div>
        </section>

        <CertTeaser />

        {/* ============ FEES & TIMES ============ */}
        <section className="cp-info sc-fees" id="pricing" aria-labelledby="priceTitle">
          <div className="container cp-info-grid">
            <div>
              <h2 id="priceTitle">One course, two ways to pay.</h2>
              <p className="sc-fees-sub">Both cover the complete 4 months. Paying once costs less.</p>
              <div className="sc-plans">
                <article className="sc-plan">
                  <h3>Pay monthly</h3>
                  <p className="sc-plan-now"><Price plan="monthly" part="active" /> <small>a month</small></p>
                  <p className="sc-plan-was" data-early-bird-only=""><s><Price plan="monthly" part="regular" /></s> Early Bird price</p>
                  <p>4 payments, <Price plan="monthly" part="course-total" /> in total.</p>
                  <Link className="btn btn-lg sc-plan-btn" href={`${ENROLL}&plan=monthly`}>Pay monthly</Link>
                </article>
                <article className="sc-plan is-best">
                  <span className="sc-plan-tag">Best value</span>
                  <h3>Pay once</h3>
                  <p className="sc-plan-now"><Price plan="onetime" part="active" /> <small>for 4 months</small></p>
                  <p className="sc-plan-was" data-early-bird-only=""><s><Price plan="onetime" part="regular" /></s> Early Bird price</p>
                  <p>Works out to <Price plan="onetime" part="per-month" /> a month, <Price plan="onetime" part="bundle-savings" /> less than monthly.</p>
                  <Link className="btn btn-lg sc-plan-btn" href={`${ENROLL}&plan=onetime`}>Pay once</Link>
                </article>
              </div>
            </div>
            <aside className="cp-fee sc-times" aria-labelledby="timesTitle">
              <img className="cp-fee-art" src="/assets/camp/sheru-scratch-stand.svg" width={312} height={440} alt="" loading="lazy" decoding="async" />
              <h2 id="timesTitle">Pick your class time</h2>
              <div className="cp-times">
                <Link href={`${ENROLL}&batch=afternoon`}><b>Afternoon</b><span>3–4 PM</span><small>Saturday &amp; Sunday · Pakistan time</small></Link>
                <Link href={`${ENROLL}&batch=evening`}><b>Evening</b><span>8–9 PM</span><small>Saturday &amp; Sunday · Pakistan time</small></Link>
              </div>
              <ul>
                <li>2 live classes a week, 1 hour each</li>
                <li><b>{PROJECT_RANGE}</b> practical projects</li>
                <li>24/7 learning support on WhatsApp</li>
                <li>Homework and practice after every class</li>
                <li>Final exam, with a certificate for students who pass</li>
              </ul>
              <p className="cp-fee-both">First class on {SCRATCH_BATCH_START_LABEL}. Questions? <a href={waLink(WA_TEXT)} target="_blank" rel="noopener">Ask on WhatsApp</a></p>
            </aside>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="cp-faq" id="faqs" aria-labelledby="faqTitle">
          <div className="container">
            <h2 id="faqTitle">Questions parents ask</h2>
            <div className="faq-list">
              {FAQS.map((f) => (
                <details className="faq" key={f.q} open={f.open}>
                  <summary>{f.q}<span className="faq-ico" aria-hidden="true"></span></summary>
                  <div className="faq-body"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
            <a className="sc-faq-wa" href={waLink(WA_TEXT)} target="_blank" rel="noopener">Another question? Ask on WhatsApp: {SAFYA_CONFIG.whatsappDisplay}</a>
          </div>
        </section>

        {/* ============ FINAL CTA ============ */}
        <section className="cp-end" id="final-cta" aria-labelledby="ctaTitle">
          <div className="container">
            <div>
              <h2 id="ctaTitle">Their first game starts 26 December.</h2>
              <div className="cp-cta">
                <Link className="btn btn-lg cp-btn" href={ENROLL}>Enroll Now</Link>
                <a className="cp-wa" href={waLink(WA_TEXT)} target="_blank" rel="noopener">Ask on WhatsApp</a>
              </div>
            </div>
            <img src="/assets/camp/sheru-scratch-fly.svg" width={346} height={440} alt="" loading="lazy" decoding="async" />
          </div>
        </section>
      </div>
      </MotionRoot>
      <StickyRegister />
    </PageShell>
  );
}
