import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import SectionNav from "@/components/scratch/SectionNav";
import Roadmap from "@/components/scratch/Roadmap";
import ProjectShowcase from "@/components/scratch/ProjectShowcase";
import LiveClasses from "@/components/scratch/LiveClasses";
import Certification from "@/components/scratch/Certification";
import StickyRegister from "@/components/scratch/StickyRegister";
import { FirstMonth, FirstMonthAmount, NewYearTicket } from "@/components/camp/FirstMonth";
import QuaidTicket from "@/components/camp/QuaidTicket";
import { PromoAmount, PromoEnroll, PromoFee, PromoNote, PromoPrice } from "@/components/camp/PromoFee";
import MotionRoot from "@/components/scratch/MotionRoot";
import { PROJECT_RANGE } from "@/lib/scratchProgram";
import { COURSES, SCRATCH_BATCH_START_LABEL, formatPKR } from "@/lib/courses";
import { DEMO_LINK, SAFYA_CONFIG, waLink } from "@/lib/config";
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

// The Early Bird offer ended on 20 December 2026: Scratch is at its regular fees everywhere.
const SCRATCH_PLANS = COURSES.scratch.pricing;
const MONTHLY_FEE = formatPKR(SCRATCH_PLANS.monthly!.regular);
const ONETIME_FEE = formatPKR(SCRATCH_PLANS.onetime!.regular);
// Paying month by month for the whole course, and what paying once saves.
const MONTHLY_TOTAL_AMOUNT = SCRATCH_PLANS.monthly!.regular * COURSES.scratch.durationMonths;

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
    q: "What are the fees?",
    a: <><b><PromoAmount usual={SCRATCH_PLANS.monthly!.regular} /></b> a month, or <b><PromoAmount usual={SCRATCH_PLANS.onetime!.regular} /></b> paid once for all 4 months.</>,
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

export default function ScratchCoursePage() {
  return (
    <PageShell
      active="courses"
      certBand={false}
      cta={{ label: "Enroll Now", href: ENROLL, variant: "primary" }}
      waText={WA_TEXT}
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
                <a className="cp-plan" href={DEMO_LINK} target="_blank" rel="noopener">Book a free demo class</a>
                <a className="cp-plan" href="#curriculum">See the 4-month plan</a>
              </div>
            </div>
            <figure className="sc-hero-art" aria-hidden="true">
              <div className="sc-window">
                <div className="sc-window-bar"><span className="sc-flag"><svg><use href="#i-flag" /></svg></span><span className="sc-stop" /><b>my-first-game.sb3</b></div>
                <img src="/assets/camp/world-scratch.svg" width={800} height={500} alt="" fetchPriority="high" />
              </div>
              <img className="sc-hero-cat" src="/images/scratch-cat.webp" width={320} height={320} alt="" />
            </figure>
          </div>
        </section>

        {/* ============ FACTS ============ */}
        <div className="fx-bar">
          <div className="container">
            <div className="fx">
              <QuaidTicket id="scratch" />
              <NewYearTicket id="scratch" />
              <dl>
                <div><dt>Age</dt><dd>7 to 15 <small>years old</small></dd></div>
                <div><dt>Course length</dt><dd>4 months <small>starts {SCRATCH_BATCH_START_LABEL}</small></dd></div>
                <div className="fx-time"><dt>Live classes, pick one</dt><dd>Sat &amp; Sun, 3–4 PM</dd><dd>Sat &amp; Sun, 8–9 PM</dd></div>
                <div className="fx-fee"><dt>Fee</dt><PromoFee id="scratch" /><dd>{MONTHLY_FEE} <small>a month</small><FirstMonth id="scratch" /></dd></div>
              </dl>
              <PromoEnroll id="scratch" />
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

        <LiveClasses />
        <Certification />


        {/* ============ FEES & TIMES ============ */}
        <section className="cp-info sc-fees" id="pricing" aria-labelledby="priceTitle">
          <div className="container">
            <div className="sc-fees-head">
              <h2 id="priceTitle">One course, two ways to pay.</h2>
              <p className="sc-fees-sub">Both cover the complete 4 months. Paying once costs less.</p>
            </div>
            <div className="sc-fees-grid">
              <div className="sc-plans">
                <article className="sc-plan">
                  <h3>Pay monthly</h3>
                  <PromoPrice id="scratch" className="sc-plan-now" />
                  <p className="sc-plan-now">{MONTHLY_FEE} <small>a month</small></p>
                  <FirstMonth id="scratch" />
                  <PromoNote />
                  <p className="sc-plan-note"><PromoAmount usual={MONTHLY_TOTAL_AMOUNT}><FirstMonthAmount id="scratch" usual={MONTHLY_TOTAL_AMOUNT} /></PromoAmount> in total</p>
                  <Link className="btn btn-lg sc-plan-btn" href={`${ENROLL}&plan=monthly`}>Pay monthly</Link>
                </article>
                <article className="sc-plan is-best">
                  <span className="sc-plan-tag">Best value</span>
                  <h3>Pay once</h3>
                  <PromoPrice id="scratch" plan="onetime" per="for all 4 months" className="sc-plan-now" />
                  <p className="sc-plan-now">{ONETIME_FEE} <small>for all 4 months</small></p>
                  <PromoNote />
                  <p className="sc-plan-note is-save">You save <PromoAmount usual={MONTHLY_TOTAL_AMOUNT - SCRATCH_PLANS.onetime!.regular}><FirstMonthAmount id="scratch" usual={MONTHLY_TOTAL_AMOUNT - SCRATCH_PLANS.onetime!.regular} /></PromoAmount></p>
                  <Link className="btn btn-lg sc-plan-btn" href={`${ENROLL}&plan=onetime`}>Pay once</Link>
                </article>
              </div>
              <div className="sc-both">
                <h3>Included both ways</h3>
                <ul>
                  <li>2 live classes a week, 1 hour each</li>
                  <li><b>{PROJECT_RANGE}</b> practical projects</li>
                  <li>24/7 learning support on WhatsApp</li>
                  <li>Homework and practice after every class</li>
                  <li>Final exam, with a certificate for students who pass</li>
                </ul>
              </div>
              <aside className="cp-fee sc-times" aria-labelledby="timesTitle">
                <img className="cp-fee-art sc-fee-cat" src="/images/scratch-cat.webp" width={320} height={320} alt="" loading="lazy" decoding="async" />
                <h2 id="timesTitle">Pick your class time</h2>
                <div className="cp-times">
                  <Link href={`${ENROLL}&batch=afternoon`}><b>Afternoon</b><span>3–4 PM</span><small>Saturday &amp; Sunday · Pakistan time</small></Link>
                  <Link href={`${ENROLL}&batch=evening`}><b>Evening</b><span>8–9 PM</span><small>Saturday &amp; Sunday · Pakistan time</small></Link>
                </div>
                <p className="cp-fee-both">First class on {SCRATCH_BATCH_START_LABEL}. Questions? <a href={waLink(WA_TEXT)} target="_blank" rel="noopener">Ask on WhatsApp</a></p>
              </aside>
            </div>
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
            <img className="sc-end-cat" src="/images/scratch-cat.webp" width={320} height={320} alt="" loading="lazy" decoding="async" />
          </div>
        </section>
      </div>
      </MotionRoot>
      <StickyRegister />
    </PageShell>
  );
}
