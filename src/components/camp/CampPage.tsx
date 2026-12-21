import Link from "next/link";
import PageShell from "@/components/PageShell";
import { CAMPS, type CampId } from "@/lib/camps";
import { NEW_COURSES_START_LABEL, NEW_COURSES_EARLY_BIRD_LABEL, formatPKR, getCourse, getPlanPricing, enrollHref } from "@/lib/courses";
import { waLink } from "@/lib/config";
import CampPrice from "./CampPrice";
import CourseFacts from "./CourseFacts";
import CertTeaser from "@/components/home/CertTeaser";
import GameLevels from "./GameLevels";
import GrowGame from "./GrowGame";
import RobotCheck from "./RobotCheck";
import AiPlan from "./AiPlan";
import PyPlan from "./PyPlan";
import ReadyCheck from "./ReadyCheck";
import TeachMachine from "./TeachMachine";
import SectionNav from "@/components/scratch/SectionNav";
import StickyRegister from "@/components/scratch/StickyRegister";
import "@/app/courses/scratch/scratch.css";
import "./camp.css";

const NAV = {
  "game-creator": [
    { id: "curriculum", label: "6-Month Plan" },
    { id: "complete", label: "The Finished Game" },
    { id: "levels", label: "Game Ideas" },
    { id: "ten-months", label: "Certificate" },
    { id: "needs", label: "What You Need" },
    { id: "pricing", label: "Fees & Schedule" },
    { id: "faqs", label: "FAQs" },
  ],
  python: [
    { id: "curriculum", label: "4-Month Plan" },
    { id: "needs", label: "What You Need" },
    { id: "pricing", label: "Fees & Schedule" },
    { id: "faqs", label: "FAQs" },
  ],
  "young-ai-creators": [
    { id: "try", label: "Try It" },
    { id: "tools", label: "AI Tools" },
    { id: "curriculum", label: "4-Month Plan" },
    { id: "check", label: "Robot Check" },
    { id: "needs", label: "What You Need" },
    { id: "pricing", label: "Fees & Schedule" },
    { id: "faqs", label: "FAQs" },
  ],
};

const COMPLETE = ["Title screen", "Several levels", "Score and timer", "An enemy that chases", "A shop, no Robux", "Saved progress", "Music and effects", "Phone controls"];

export default function CampPage({ id }: { id: CampId }) {
  const camp = CAMPS[id];
  const course = getCourse(id)!;
  const otherId: CampId = id === "game-creator" ? "young-ai-creators" : "game-creator";
  const other = getCourse(otherId)!;
  const isGame = id === "game-creator";
  const isPy = id === "python";
  const art = isGame ? "/assets/camp/roblox-wide" : isPy ? "/assets/camp/python-wide" : "/assets/camp/ai-wide";
  const startShort = (course.startsOn ?? NEW_COURSES_START_LABEL).replace(/ \d{4}$/, "");
  const enroll = enrollHref(id);
  const times = course.schedule.batches;
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Course", name: course.name, description: camp.card,
    provider: { "@type": "EducationalOrganization", name: "The Safya Academy" }, inLanguage: "en",
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", startDate: isPy ? "2027-01-12" : "2027-01-11" },
  };

  return (
    <PageShell
      active="courses"
      cta={{ label: "Enroll Now", href: enroll, variant: "primary" }}
      waText={`Hello The Safya Academy! I have a question about the ${course.name} course.`}
      ebCourse={id}
      ebBar={
        <>
          <span className="eb-tag">Early Bird</span>
          <span>Save <strong><CampPrice id={id} part="savings" /></strong> a month on {course.name}. <b className="eb-count">Ends {NEW_COURSES_EARLY_BIRD_LABEL}</b></span>
          <Link className="eb-bar-link" href={enroll}>Claim Early Bird Fee →</Link>
        </>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={`cp is-${camp.tone}`}>
        <section className="cp-hero" aria-labelledby="cpTitle">
          <picture><source media="(max-width: 900px)" srcSet={`${art.replace("wide", "tall")}-1100.webp`} /><img className="cp-art" src={`${art}-1400.webp`} srcSet={`${art}-1400.webp 1400w, ${art}-2400.webp 2400w`} sizes="100vw" width={2400} height={1200} alt={isGame ? "Sheru Bhai leaping over lava, away from the Homework Monster, in a 3D block world" : "A robot looks at Sheru Bhai the lion and guesses: cat?"} fetchPriority="high" /></picture>
          <div className="container">
            <div className="cp-hero-copy">
              <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/courses">Courses</Link> <span aria-hidden="true">/</span> <span>{course.name}</span></nav>
              <h1 id="cpTitle">{camp.title[0]} <span>{camp.title[1]}</span></h1>
              <p className="cp-lead">{camp.lead}</p>
              <div className="cp-cta" id="heroCtas">
                <Link className="btn btn-lg cp-btn cp-go" href={enroll}>Enroll Now <svg className="btn-ico" aria-hidden="true"><use href="#i-arrow" /></svg></Link>
                <a className="cp-plan" href="#curriculum">{isGame ? "See the 6-month plan" : "See the 4-month plan"}</a>
              </div>
            </div>
          </div>
        </section>
        <div className="fx-bar"><div className="container"><CourseFacts id={id} /></div></div>

        <SectionNav links={NAV[id]} label={`${course.name} sections`} />

        {isGame ? (
          <>
            <section className="gg-section" id="curriculum" aria-labelledby="ggTitle">
              <div className="container">
                <h2 id="ggTitle">The complete <span className="nw">6-month</span> roadmap</h2>
                <p className="gg-intro">Twelve modules, each ending with something your child has built and tested: a chase, a race through the sky, a garden that grows, a shop with saved progress. By month six, they finish a complete Roblox game of their own.</p>
                <GrowGame />
              </div>
            </section>
            <section className="gc-done" id="complete" aria-labelledby="gcDoneTitle">
              <div className="container">
                <h2 id="gcDoneTitle">Not a demo. <span>A complete game.</span></h2>
                <p>By the end of month six, everything a player expects is there, and your child can explain how each part works.</p>
                <ul>{COMPLETE.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </section>
            <section className="gl-section" id="levels" aria-labelledby="cpDemoTitle">
              <div className="container">
                <h2 id="cpDemoTitle">Six games. One hero: Sheru Bhai.</h2>
                <p className="gl-intro">Steal a dragon’s egg. Race through the sky. Grow a pumpkin bigger than your house. These are the kinds of games your child learns to build in Roblox Studio.</p>
                <GameLevels />
              </div>
            </section>
          </>
        ) : isPy ? (
          <section className="py-section" id="curriculum" aria-labelledby="pyTitle">
            <div className="container">
              <h2 id="pyTitle">The <span className="nw">4-month</span> roadmap</h2>
              <p className="gg-intro">Two live classes a week. Every month ends with something your child has written, run and fixed themselves.</p>
              <PyPlan />
            </div>
          </section>
        ) : (
          <>
            <section className="cp-demo" id="try" aria-labelledby="cpDemoTitle">
              <div className="container">
                <div className="cp-demo-head">
                  <h2 id="cpDemoTitle">Teach this machine yourself</h2>
                  <p>It knows nothing until you show it. Give it one circle and one cross, then see if it can guess. This is how the course begins.</p>
                </div>
                <TeachMachine />
              </div>
            </section>
            <AiPlan />
            <section className="rc-section" id="check" aria-labelledby="rcTitle">
              <div className="container">
                <h2 id="rcTitle">The robot sounds sure. Is it right?</h2>
                <RobotCheck />
              </div>
            </section>
          </>
        )}

        {isGame ? <CertTeaser /> : null}
        <section className="cp-info" id="needs">
          <div className="container cp-info-grid">
            <div>
              <h2>Ready at home? Tick all three.</h2>
              <ReadyCheck needs={camp.needs} enroll={enroll} />
            </div>
            <aside className="cp-fee" id="pricing" aria-labelledby="cpFeeTitle">
              <img className="cp-fee-art" src={isGame ? "/assets/camp/sheru-roblox-stand.webp" : isPy ? "/assets/camp/sheru-python-stand.webp" : "/assets/camp/robot.webp"} width={isGame ? 420 : isPy ? 339 : 603} height={isGame ? 620 : isPy ? 609 : 1000} alt="" loading="lazy" decoding="async" />
              <h2 id="cpFeeTitle">Monthly fee</h2>
              <p className="cp-fee-now"><CampPrice id={id} /> <s data-early-bird-only="" data-eb-course={id}><CampPrice id={id} part="regular" /></s></p>
              <p data-early-bird-only="" data-eb-course={id}>Early Bird fee until {NEW_COURSES_EARLY_BIRD_LABEL}, 11:59 PM (PKT).</p>
              <ul>
                <li>2 live classes a week, 1 hour each</li>
                {times.length > 1 ? null : <li>{times[0].days}, {times[0].time}</li>}
                <li>{course.durationMonths} monthly payments, <span data-price-course={id} data-price-plan="monthly" data-price-part="course-total" suppressHydrationWarning>{formatPKR(getPlanPricing(id, "monthly")!.courseTotal)}</span> in total</li>
              </ul>
              {times.length > 1 ? (
                <div className="cp-times">
                  <h3>Pick your class time</h3>
                  {times.map((b) => (
                    <Link key={b.id} href={`${enroll}&batch=${b.id}`}><b>{b.days}</b><span>{b.time}</span><small>First class {b.startsOn}</small></Link>
                  ))}
                  <p>Neither time works? <a href={waLink(`Hello The Safya Academy! I am interested in ${course.name}, but I need a different class time.`)} target="_blank" rel="noopener">Ask us for another one</a>.</p>
                </div>
              ) : <Link className="btn btn-lg cp-btn" href={enroll}>Enroll Now</Link>}
              <p className="cp-fee-both">Also starting on {NEW_COURSES_START_LABEL}: <Link href={other.pagePath}>{other.name}</Link></p>
            </aside>
          </div>
        </section>

        <section className="cp-faq" id="faqs" aria-labelledby="cpFaqTitle">
          <div className="container">
            <h2 id="cpFaqTitle">Questions parents ask</h2>
            <div className="faq-list">
              {camp.faqs.map((f, i) => (
                <details className="faq" key={f.q} open={i === 0}>
                  <summary>{f.q}<span className="faq-ico" aria-hidden="true"></span></summary>
                  <div className="faq-body"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
            {isGame || isPy ? null : <p className="wc-legal">ChatGPT, Claude, Gemini and Antigravity are names of their own companies. This course is run by The Safya Academy and is not affiliated with them.</p>}
            {isPy ? <p className="wc-legal">Python is a trademark of the Python Software Foundation. This course is run by The Safya Academy and is not affiliated with it.</p> : null}
            {isGame ? <p className="wc-legal">Roblox and Roblox Studio are trademarks of Roblox Corporation. This course is run by The Safya Academy and is not affiliated with Roblox.</p> : null}
          </div>
        </section>

        <section className="cp-end" id="final-cta" aria-labelledby="cpEndTitle">
          <div className="container">
            <div>
              <h2 id="cpEndTitle">{isGame ? "Their first real game starts on 11 January." : isPy ? `Their first line of code: ${startShort}.` : "Smart about AI, from 11 January."}</h2>
              <div className="cp-cta">
                <Link className="btn btn-lg cp-btn" href={enroll}>Enroll Now</Link>
                <a className="cp-wa" href={waLink(`Hello The Safya Academy! I have a question about the ${course.name} course.`)} target="_blank" rel="noopener">Ask on WhatsApp</a>
              </div>
            </div>
            <img src={isGame ? "/assets/camp/sheru-roblox-power.webp" : isPy ? "/assets/camp/sheru-python-run.webp" : "/assets/camp/robot.webp"} width={isGame ? 1049 : isPy ? 757 : 603} height={isGame ? 1300 : isPy ? 1057 : 1000} alt="" loading="lazy" decoding="async" />
          </div>
        </section>
      </div>
      <StickyRegister title={course.name} note={`${course.duration} · starts ${startShort}`} href={enroll} />
    </PageShell>
  );
}
