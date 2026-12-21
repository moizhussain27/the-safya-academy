import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import AskComposer from "@/components/AskComposer";
import Timetable from "@/components/Timetable";
import { SAFYA_CONFIG, waLink } from "@/lib/config";
import "../info-pages.css";

export const metadata: Metadata = pageMeta(
  "/contact",
  "Contact Us | The Safya Academy",
  "Ask The Safya Academy on WhatsApp about the Winter Camp, Roblox, AI, Scratch or Computer Basics: fees, class times and enrollment.",
);

/* Questions parents can send with one tap. WhatsApp opens with the text ready; nothing is sent by itself. */
const QUESTIONS = [
  "Which course is right for my child?",
  "When does the Winter Camp start?",
  "What do we need at home?",
  "How do I pay the fee?",
];

export default function ContactPage() {
  const { facebook, instagram } = SAFYA_CONFIG.social;
  return (
    <PageShell active="contact">
      <section className="ct-hero" aria-labelledby="ctTitle">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Contact</span></nav>
          <h1 id="ctTitle">Ask us anything.</h1>
          <ul className="ct-qs" aria-label="Ask one of these on WhatsApp">
            {QUESTIONS.map((q) => <li key={q}><a href={waLink(`Hello The Safya Academy! ${q}`)} target="_blank" rel="noopener">{q}</a></li>)}
          </ul>
          <a className="ct-num" href={waLink("Hello The Safya Academy! I have a question about your courses.")} target="_blank" rel="noopener"><span>WhatsApp</span>{SAFYA_CONFIG.whatsappDisplay}<b>Open chat <i aria-hidden="true">→</i></b></a>
          <ul className="ct-more">
            <li><a href={`mailto:${SAFYA_CONFIG.email}`}>{SAFYA_CONFIG.email}</a></li>
            {instagram ? <li><a href={instagram} target="_blank" rel="noopener">Instagram</a></li> : null}
            {facebook ? <li><a href={facebook} target="_blank" rel="noopener">Facebook</a></li> : null}
          </ul>
        </div>
      </section>

      <section className="ct-ask" aria-labelledby="askTitle">
        <div className="container">
          <h2 id="askTitle">Two taps, and your message is written</h2>
          <AskComposer />
        </div>
      </section>

      <section className="ct-week" aria-labelledby="timeTitle">
        <div className="container">
          <h2 id="timeTitle">When every class runs</h2>
          <p>All times are Pakistan time. Tap a class to see the course.</p>
          <Timetable />
          <div className="ab-ctas"><Link className="btn btn-lg" href="/enroll">Enroll your child</Link></div>
        </div>
      </section>
    </PageShell>
  );
}
