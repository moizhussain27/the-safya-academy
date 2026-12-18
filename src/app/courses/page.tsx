import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { MONTHS, PROJECT_RANGE } from "@/lib/scratchProgram";
import { SCRATCH_BATCH_START_LABEL, EARLY_BIRD_LABEL, getPlanPricing } from "@/lib/courses";
import "./courses.css";

export const metadata: Metadata = {
  title: "Our Courses | The Safya Academy",
  description: "Live online Scratch Programming and Computer Basics courses for ages 7–15. See the batches running now and the courses open for enrollment.",
};

/* Scratch batches already in class. Month is the month of the 4-month course
   the batch is in now. */
const RUNNING = [
  { name: "Batch 1", started: "September 2026", month: 4 as const, note: "Students are now building and presenting their own platformer game." },
  { name: "Batch 2", started: "November 2026", month: 2 as const, note: "Keyboard controls this month, then their first complete game." },
];

type Open = {
  id: "scratch" | "computer-basics";
  tone: "blue" | "orange";
  title: string;
  kind: string;
  desc: string;
  img: string;
  chips: string[];
  starts: string;
  offMonthly: number;
  seats: number;
  details: string;
};

const OPEN: Open[] = [
  {
    id: "scratch", tone: "blue", title: "Scratch Programming", kind: "Course 01 · Programming",
    desc: `Children learn real programming ideas by building their own games, animations and stories. ${PROJECT_RANGE} projects, ending with a 2D platformer of their own.`,
    img: "course-scratch-2k", chips: ["Ages 7–15", "4 months", "Sat & Sun", "Live online"],
    starts: `New batch starts ${SCRATCH_BATCH_START_LABEL}`, offMonthly: 16, seats: 3, details: "/courses/scratch",
  },
  {
    id: "computer-basics", tone: "orange", title: "Computer Basics", kind: "Course 02 · Practical skills",
    desc: "Hands-on everyday computer skills: typing with speed and accuracy, Microsoft Word and Excel, plus graphic design with Canva.",
    img: "course-computer-basics-2k", chips: ["Ages 7–15", "2 months", "Tue & Thu", "Live online"],
    starts: "Enrollment open now", offMonthly: 14, seats: 5, details: "/courses/computer-basics",
  },
];

const FAQS: { q: string; a: React.ReactNode }[] = [
  { q: "Which course should my child start with?", a: <>If your child already uses a computer comfortably, start with <b>Scratch Programming</b>. If typing, Word or Excel are new, <b>Computer Basics</b> is the better first step. Not sure? Send us a message on WhatsApp and we will help you decide.</> },
  { q: "Can my child join a batch that is already running?", a: <>No. Each batch moves through the course month by month, so new students join a <b>new batch</b>. The next Scratch batch starts on <b>{SCRATCH_BATCH_START_LABEL}</b>.</> },
  { q: "What are the class days and times?", a: <>Scratch runs every <b>Saturday and Sunday</b>, Computer Basics every <b>Tuesday and Thursday</b>. Both have two time options: <b>3:00 PM – 4:00 PM</b> or <b>8:00 PM – 9:00 PM</b> (PKT).</> },
  { q: "How do the fees and Early Bird discount work?", a: <>Pay monthly or once for the full course. Early Bird fees apply to registrations completed by <b>{EARLY_BIRD_LABEL}</b>. After that, regular fees apply.</> },
  { q: "Do students get a certificate?", a: <>Yes. Both courses end with a final exam, and students scoring <b>75% or above</b> receive a certificate. Two retests are allowed.</> },
];

export default function CoursesPage() {
  return (
    <PageShell
      active="courses"
      ebBar={
        <>
          <span className="eb-tag">Early Bird</span>
          <span>Save up to <strong>Rs. 5,000</strong> on your child&apos;s course. <b className="eb-count" data-eb-countdown="">Ends {EARLY_BIRD_LABEL}</b></span>
          <Link className="eb-bar-link" href="/enroll">Claim Early Bird Fee →</Link>
        </>
      }
    >
      {/* ============ HERO ============ */}
      <section className="oc-hero" aria-labelledby="ocTitle">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Our Courses</span></nav>
          <p className="oc-tag reveal">Our Courses</p>
          <h1 id="ocTitle" className="reveal">Live classes your child <span>actually finishes</span></h1>
          <p className="oc-lead reveal">Small live batches, a clear month-by-month plan, and real projects at the end of every module.</p>
          <ul className="oc-perks reveal">
            <li><svg aria-hidden="true"><use href="#i-gamepad" /></svg><span><b>{PROJECT_RANGE} real projects</b>games, stories &amp; apps</span></li>
            <li><svg aria-hidden="true"><use href="#i-video" /></svg><span><b>Live teacher</b>never pre-recorded</span></li>
            <li><svg aria-hidden="true"><use href="#i-award" /></svg><span><b>Certificate</b>after the final exam</span></li>
            <li><svg aria-hidden="true"><use href="#i-clock" /></svg><span><b>Two time slots</b>3 PM or 8 PM</span></li>
          </ul>
        </div>
      </section>

      {/* ============ OPEN FOR ENROLLMENT ============ */}
      <section className="oc-section" id="open" aria-labelledby="openTitle">
        <div className="container">
          <div className="oc-head reveal">
            <p className="oc-tag">Enrollment open</p>
            <h2 id="openTitle">Pick a course and reserve a seat</h2>
          </div>
          <div className="oc-open">
            {OPEN.map((c, i) => {
              const mo = getPlanPricing(c.id, "monthly");
              const one = getPlanPricing(c.id, "onetime");
              return (
              <article key={c.id} className={`oc-card is-${c.tone} reveal`} style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <div className="oc-frame">
                  <span className="oc-dots" aria-hidden="true"><i /><i /><i /></span>
                  <span className="oc-live"><i aria-hidden="true" />Enrolling</span>
                  <Link href={c.details} className="oc-media" tabIndex={-1} aria-hidden="true">
                    <img src={`/assets/home/${c.img}-1200.webp`} srcSet={`/assets/home/${c.img}-700.webp 700w, /assets/home/${c.img}-1200.webp 1200w, /assets/home/${c.img}-2000.webp 2000w`} sizes="(max-width: 900px) 100vw, 560px" width={1200} height={675} alt="" loading="lazy" decoding="async" />
                  </Link>
                  <span className="oc-seats" aria-label={`Only ${c.seats} seats left`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 3.2 4.8 5.4 4.8 10.2A4.8 4.8 0 0 1 12 17a4.8 4.8 0 0 1-4.8-4.8c0-2 1-3.4 2-4.4.2 1.6 1 2.6 2.2 2.6C11 7.6 11.2 4.6 12 2z" fill="#FFE27A" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" /><path d="M12 22a6 6 0 0 0 6-6c0 1-1 2-2 2-.3-2-2-3.2-4-5 0 2.4-4 3.2-4 6a4 4 0 0 0 4 3z" fill="#fff" opacity=".9" /></svg>
                    <b>{c.seats}</b>
                    <span>seats<br />left</span>
                  </span>
                </div>
                <div className="oc-body">
                  <ul className="oc-chips">{c.chips.map((t) => <li key={t}>{t}</li>)}</ul>
                  <p className="oc-kind">{c.kind}</p>
                  <h3><Link href={c.details}>{c.title}</Link></h3>
                  <p className="oc-desc">{c.desc}</p>
                  <p className="oc-starts"><svg aria-hidden="true"><use href="#i-calendar" /></svg>{c.starts}</p>
                  <div className="oc-price">
                    <div>
                      <strong><span data-price-course={c.id} data-price-plan="monthly" data-price-part="active">{mo?.formattedActive}</span><em>/ month</em></strong>
                      <span className="oc-was" data-early-bird-only=""><s data-price-course={c.id} data-price-plan="monthly" data-price-part="regular">{mo?.formattedRegular}</s></span>
                      <small>or <span data-price-course={c.id} data-price-plan="onetime" data-price-part="active">{one?.formattedActive}</span> for the full course</small>
                    </div>
                    <span className="oc-off" data-early-bird-only="">{c.offMonthly}% OFF</span>
                  </div>
                  <div className="oc-actions">
                    <Link className="btn btn-ghost" href={c.details}>Course Details</Link>
                    <Link className={`btn ${c.tone === "blue" ? "btn-primary" : "btn-accent"}`} href={`/enroll?course=${c.id}`}>Enroll Now <svg className="btn-ico" aria-hidden="true"><use href="#i-arrow" /></svg></Link>
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ RUNNING BATCHES ============ */}
      <section className="oc-section oc-running" id="running" aria-labelledby="runTitle">
        <div className="container">
          <div className="oc-head reveal">
            <p className="oc-tag">In class now</p>
            <h2 id="runTitle">Scratch batches in full swing</h2>
            <p className="oc-sub">Two Scratch batches are in progress. These batches are full; new students join the batch starting {SCRATCH_BATCH_START_LABEL}.</p>
          </div>
          <div className="oc-batches">
            {RUNNING.map((b, i) => {
              const now = MONTHS[b.month - 1];
              return (
                <article key={b.name} className="oc-batch reveal" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                  <header className="oc-batch-top">
                    <div>
                      <p className="oc-batch-name">Scratch Programming · {b.name}</p>
                      <h3>Started {b.started}</h3>
                    </div>
                    <span className="oc-live is-on"><i aria-hidden="true" />Running</span>
                  </header>
                  <div className="oc-progress" aria-label={`Month ${b.month} of 4`}>
                    {MONTHS.map((m) => (
                      <span key={m.n} className={m.n < b.month ? "is-done" : m.n === b.month ? "is-now" : ""} style={{ "--i": m.n - 1 } as React.CSSProperties}>
                        <b>M{m.n}</b>
                        <em>{m.theme}</em>
                      </span>
                    ))}
                  </div>
                  <p className="oc-batch-status"><b>Month {b.month} of 4</b>{b.month === 4 ? " · Final month" : ""}</p>
                  <p className="oc-batch-note">{b.note}</p>
                  <ul className="oc-batch-mods">
                    {now.modules.map((m) => (
                      <li key={m.n}><svg aria-hidden="true"><use href={`#${m.icon}`} /></svg><span><small>Module {m.n}</small>{m.title}</span></li>
                    ))}
                  </ul>
                  <p className="oc-full">Batch full · Sat &amp; Sun</p>
                </article>
              );
            })}
          </div>
          <div className="oc-next reveal">
            <p><b>Want your child in the next batch?</b> The new Scratch batch starts {SCRATCH_BATCH_START_LABEL}.</p>
            <Link className="btn btn-primary" href="/enroll?course=scratch">Reserve a Seat <svg className="btn-ico" aria-hidden="true"><use href="#i-arrow" /></svg></Link>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="oc-section oc-faq" id="faqs" aria-labelledby="ocFaqTitle">
        <div className="container">
          <div className="oc-head reveal">
            <p className="oc-tag">FAQs</p>
            <h2 id="ocFaqTitle">Questions parents ask us</h2>
          </div>
          <div className="oc-faq-list reveal">
            {FAQS.map((f, i) => (
              <details key={f.q} className="faq" open={i === 0}>
                <summary>{f.q}<span className="faq-ico" aria-hidden="true"></span></summary>
                <div className="faq-body"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
