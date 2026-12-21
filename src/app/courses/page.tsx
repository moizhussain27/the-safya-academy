import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import ScratchLanes from "@/components/ScratchLanes";
import MakePicker from "@/components/MakePicker";
import PageShell from "@/components/PageShell";
import WinterCamps, { NewCourses } from "@/components/camp/WinterCamps";
import SeatsSticker from "@/components/SeatsSticker";
import { PROJECT_RANGE } from "@/lib/scratchProgram";
import { CAMP_DATES_LABEL, CAMP_EARLY_BIRD_LABEL, NEW_COURSES_EARLY_BIRD_LABEL, NEW_COURSES_START_LABEL, SCRATCH_BATCH_START_LABEL, EARLY_BIRD_LABEL, getPlanPricing, enrollHref } from "@/lib/courses";
import "./courses.css";

export const metadata: Metadata = pageMeta(
  "/courses",
  "Our Courses | The Safya Academy",
  "Live online Scratch Programming and Computer Basics courses for ages 7–15, plus Roblox and AI courses and the Game Dev Winter Camp. See the batches running now and the courses open for enrollment.",
);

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
  details: string;
};

const OPEN: Open[] = [
  {
    id: "scratch", tone: "blue", title: "Scratch Programming", kind: "Course 01 · Programming",
    desc: `Children learn real programming ideas by building their own games, animations and stories. ${PROJECT_RANGE} projects, ending with a 2D platformer of their own.`,
    img: "course-scratch-2k", chips: ["Ages 7–15", "4 months", "Sat & Sun", "Live online"],
    starts: `New batch starts ${SCRATCH_BATCH_START_LABEL}`, offMonthly: 16, details: "/courses/scratch",
  },
  {
    id: "computer-basics", tone: "orange", title: "Computer Basics", kind: "Course 02 · Practical skills",
    desc: "Hands-on everyday computer skills: typing with speed and accuracy, Microsoft Word and Excel, plus graphic design with Canva.",
    img: "course-computer-basics-2k", chips: ["Ages 7–15", "2 months", "Tue & Thu", "Live online"],
    starts: "Enrollment open now", offMonthly: 14, details: "/courses/computer-basics",
  },
];

const FAQS: { q: string; a: React.ReactNode }[] = [
  { q: "Which course should my child start with?", a: <>If your child already uses a computer comfortably, start with <b>Scratch Programming</b>. If typing, Word or Excel are new, <b>Computer Basics</b> is the better first step. For ages 10 to 15, the <b>Game Dev Camp</b> covers Scratch, Python, Roblox and AI in seven days. <b>Roblox Game Development</b> (ages 9 to 15), <b>Python Programming</b> (ages 10 to 15) and <b>Young AI Creators</b> (ages 7 to 15) start in January. Not sure? Send us a message on WhatsApp and we will help you decide.</> },
  { q: "Can my child join a batch that is already running?", a: <>No. Each batch moves through the course month by month, so new students join a <b>new batch</b>. The next Scratch batch starts on <b>{SCRATCH_BATCH_START_LABEL}</b>.</> },
  { q: "What are the class days and times?", a: <>Scratch runs every <b>Saturday and Sunday</b>, Computer Basics every <b>Tuesday and Thursday</b>. Both have two time options: <b>3:00 PM – 4:00 PM</b> or <b>8:00 PM – 9:00 PM</b> (PKT). Roblox Game Development has two options: <b>Monday and Wednesday, 8:00 PM – 9:00 PM</b>, or <b>Saturday and Sunday, 5:00 PM – 6:00 PM</b>. Young AI Creators runs every <b>Monday and Wednesday, 6:30 PM – 7:30 PM</b>. Both start from {NEW_COURSES_START_LABEL}. The Game Dev Camp runs <b>every day, Monday to Sunday, 6:00 PM – 8:00 PM</b>, {CAMP_DATES_LABEL}.</> },
  { q: "How do the fees and Early Bird discount work?", a: <>For Scratch and Computer Basics, pay monthly or once for the full course. Early Bird fees apply to registrations completed by <b>{EARLY_BIRD_LABEL}</b>. After that, regular fees apply. In the Game Dev Camp each course has its own fee: choose at least two and pay once, with Early Bird fees until <b>{CAMP_EARLY_BIRD_LABEL}</b>. Roblox Game Development and Young AI Creators are paid monthly, with Early Bird until <b>{NEW_COURSES_EARLY_BIRD_LABEL}</b>.</> },
  { q: "Do students get a certificate?", a: <>Yes. Scratch Programming and Computer Basics end with a final exam, and students scoring <b>75% or above</b> receive a certificate. Two retests are allowed.</> },
];

export default function CoursesPage() {
  return (
    <PageShell active="courses">
      <MakePicker />

      <WinterCamps compact />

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
                  <SeatsSticker course={c.id} className={`oc-seats${c.tone === "orange" ? " is-warm" : ""}`} />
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
                    <Link className={`btn ${c.tone === "blue" ? "btn-primary" : "btn-accent"}`} href={enrollHref(c.id)}>Enroll Now <svg className="btn-ico" aria-hidden="true"><use href="#i-arrow" /></svg></Link>
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      <NewCourses />

      <ScratchLanes />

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
