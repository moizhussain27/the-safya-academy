import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { EARLY_BIRD_LABEL } from "@/lib/courses";
import { SAFYA_CONFIG, waLink } from "@/lib/config";
import "../courses/courses.css";
import "../info-pages.css";

export const metadata: Metadata = pageMeta(
  "/contact",
  "Contact Us | The Safya Academy",
  "Contact The Safya Academy on WhatsApp for questions about Scratch Programming, Computer Basics, class timings, fees or enrollment.",
);

const TOPICS = [
  { icon: "i-code", tone: "blue", title: "Scratch Programming Inquiry", sub: "Curriculum, ages 7–15, Sat & Sun timings", msg: "Hello The Safya Academy! I have a question about the Scratch Programming course (4 months)." },
  { icon: "i-laptop", tone: "orange", title: "Computer Basics Inquiry", sub: "2-month course, Tue & Thu, 3–4 PM or 8–9 PM", msg: "Hello The Safya Academy! I have a question about the Computer Basics course (Typing, MS Word, Excel & Canva)." },
  { icon: "i-star", tone: "green", title: "Fees & Payment Help", sub: "Early Bird offer, monthly vs one-time payment", msg: "Hello The Safya Academy! I would like help with fees, Early Bird discount, or Easypaisa payment." },
];

const TIMINGS = [
  { name: "Scratch Programming", days: "Saturday & Sunday", length: "4-month course" },
  { name: "Computer Basics", days: "Tuesday & Thursday", length: "2-month course" },
];

export default function ContactPage() {
  return (
    <PageShell
      active="contact"
      ebBar={
        <>
          <span className="eb-tag">Early Bird</span>
          <span>Save up to <strong>Rs. 5,000</strong> on your child&apos;s course. <b className="eb-count" data-eb-countdown="">Ends {EARLY_BIRD_LABEL}</b></span>
          <Link className="eb-bar-link" href="/enroll">Claim Early Bird Fee →</Link>
        </>
      }
    >
      {/* ============ HERO ============ */}
      <section className="oc-hero" aria-labelledby="ctTitle">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Contact</span></nav>
          <p className="oc-tag reveal">Contact Us</p>
          <h1 id="ctTitle" className="reveal">We&apos;re happy <span>to help</span></h1>
          <p className="oc-lead reveal">Have questions about Scratch Programming, Computer Basics, class timings, fees or enrollment? Message us directly on WhatsApp for a quick, clear response.</p>
        </div>
      </section>

      {/* ============ CONTACT CARDS ============ */}
      <section className="oc-section ip-contact-sec" aria-label="Ways to reach us">
        <div className="container ip-contact">
          <article className="oc-card ip-reach reveal">
            <div className="ip-reach-head">
              <span className="ip-reach-ico"><svg aria-hidden="true"><use href="#i-whatsapp" /></svg></span>
              <span className="oc-live is-green"><i aria-hidden="true" />Online</span>
            </div>
            <p className="oc-kind">Direct support</p>
            <h2>Chat with us on WhatsApp</h2>
            <p className="oc-desc">Reach The Safya Academy team directly for course guidance, class timings or payment verification.</p>
            <ul className="ip-details">
              <li><svg aria-hidden="true"><use href="#i-whatsapp" /></svg><span><small>WhatsApp Number</small><b>{SAFYA_CONFIG.whatsappDisplay}</b></span></li>
              <li><svg aria-hidden="true"><use href="#i-mail" /></svg><span><small>Email</small><b><a href={`mailto:${SAFYA_CONFIG.email}`}>{SAFYA_CONFIG.email}</a></b></span></li>
              <li><svg aria-hidden="true"><use href="#i-clock" /></svg><span><small>Online Classes</small><b>Pakistan Standard Time (PKT)</b></span></li>
            </ul>
            <a href={waLink("Hello The Safya Academy! I have a question about your courses.")} target="_blank" rel="noopener" className="btn btn-primary btn-lg btn-block ip-wa-btn"><svg className="btn-ico" aria-hidden="true"><use href="#i-whatsapp" /></svg> Chat on WhatsApp</a>
          </article>

          <article className="oc-card ip-topics-card reveal" style={{ "--d": "90ms" } as React.CSSProperties}>
            <p className="oc-kind">Quick inquiry</p>
            <h2>What would you like to ask?</h2>
            <p className="oc-desc">Select a topic to open WhatsApp with a pre-filled message.</p>
            <div className="ip-topics">
              {TOPICS.map((t) => (
                <a key={t.title} href={waLink(t.msg)} target="_blank" rel="noopener" className={`ip-topic is-${t.tone}`}>
                  <span className="ip-topic-ico"><svg aria-hidden="true"><use href={`#${t.icon}`} /></svg></span>
                  <span className="ip-topic-txt"><b>{t.title}</b><small>{t.sub}</small></span>
                  <svg className="ip-topic-go" aria-hidden="true"><use href="#i-arrow" /></svg>
                </a>
              ))}
              <Link href="/enroll" className="ip-topic is-red">
                <span className="ip-topic-ico"><svg aria-hidden="true"><use href="#i-check" /></svg></span>
                <span className="ip-topic-txt"><b>Ready to Register?</b><small>Go straight to the registration form</small></span>
                <svg className="ip-topic-go" aria-hidden="true"><use href="#i-arrow" /></svg>
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* ============ CLASS TIMINGS ============ */}
      <section className="oc-section oc-running" aria-labelledby="timeTitle">
        <div className="container">
          <div className="oc-head reveal">
            <p className="oc-tag">Class timings</p>
            <h2 id="timeTitle">When classes happen</h2>
            <p className="oc-sub">Every course has two time options. All times are Pakistan Standard Time (PKT).</p>
          </div>
          <div className="oc-batches">
            {TIMINGS.map((t, i) => (
              <article key={t.name} className="oc-batch ip-glass reveal" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <header className="oc-batch-top">
                  <div>
                    <p className="oc-batch-name">{t.length}</p>
                    <h3>{t.name}</h3>
                  </div>
                  <span className="ip-glass-ico"><svg aria-hidden="true"><use href="#i-calendar" /></svg></span>
                </header>
                <p className="ip-days">{t.days}</p>
                <ul className="oc-batch-mods">
                  <li><svg aria-hidden="true"><use href="#i-clock" /></svg><span><small>Slot 1</small>3:00 PM – 4:00 PM</span></li>
                  <li><svg aria-hidden="true"><use href="#i-clock" /></svg><span><small>Slot 2</small>8:00 PM – 9:00 PM</span></li>
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
