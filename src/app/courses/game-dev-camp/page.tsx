import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import CampClock from "@/components/camp/CampClock";
import CampFees from "@/components/camp/CampFees";
import { CampFacts, CampFrom } from "@/components/camp/CampPrice";
import QuaidTicket from "@/components/camp/QuaidTicket";
import ReadyCheck from "@/components/camp/ReadyCheck";
import ToolBoard from "@/components/camp/ToolBoard";
import ThreeWorlds from "@/components/camp/ThreeWorlds";
import { CAMP_EARLY_BIRD_LABEL, CAMP_ID, getCourse } from "@/lib/courses";
import { pageMeta } from "@/lib/seo";
import "@/components/camp/camp.css";

export const metadata: Metadata = pageMeta(
  "/courses/game-dev-camp",
  "Game Dev Winter Camp: Scratch, Python, Roblox and AI | The Safya Academy",
  "A live online winter camp for ages 10–15, 28 December to 3 January. Choose any two courses, or all three: Scratch, Python and Roblox. Each course has its own fee and ends with a game your child built, with characters designed using AI.",
);

const EXPO = [
  { title: "Show", text: "Each child shares their screen, plays all three games and explains how they were made." },
  { title: "Challenge", text: "A teacher or friend picks one of the games and tries to beat it live." },
  { title: "Awards", text: "Best Character Design, Best Level Design, Most Creative Game, Best Programming. Every child at the Expo receives an award and a printed certificate." },
];

const NEEDS = [
  { title: "A Windows or Mac computer", text: "The camp cannot be done on a phone or tablet. Please check this before you pay." },
  { title: "Internet and a headset", text: "Classes are live, and your child talks with the teacher." },
  { title: "A Roblox account, for the Roblox course", text: "It is free. A parent should set it up with the child’s real age and turn on parental controls." },
];

const FAQS = [
  { q: "How does the fee work?", a: "Each course has its own fee, shown on its card. You choose at least two courses and pay once, for those courses only. All three together is the full camp." },
  { q: "Can my child take just one course?", a: "No. Enrollment opens with two courses. Pick the two that suit your child, or take all three." },
  { q: "My child has never coded. Which courses should we pick?", a: "Include Scratch. It uses colourful blocks and is the easiest place to start. Python and Roblox are taught from the beginning too, so no experience is needed for any of them." },
  { q: "My child already knows Scratch. Is it still useful?", a: "Then choose Python and Roblox. Both will be new." },
  { q: "What is the Game Expo?", a: "It is the last day of camp, 3 January, for children who take all three courses. Families join the online class, each child presents their games, and receives an award and a printed certificate." },
  { q: "Will a few days make my child an expert?", a: "No. Each course gives a real start in one tool and one finished small game. After the camp you will both know which one to continue." },
  { q: "How is AI used in the camp?", a: "In every course, children use AI image tools such as ChatGPT and Gemini to design the heroes and enemies for their game, then put those characters into the game they are building." },
  { q: "Does my child need their own ChatGPT or Gemini account?", a: "No. Children use a parent’s ChatGPT or Gemini account during class. Please sign in to it on the computer before the class starts." },
  { q: "Do we have to buy any software or Robux?", a: "No. Scratch, Python and Roblox Studio are free, and nothing in the camp needs Robux." },
];

export default function GameDevCampPage() {
  const course = getCourse(CAMP_ID)!;
  const choose = "#choose-courses";
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Course", name: course.name, description: metadata.description,
    provider: { "@type": "EducationalOrganization", name: "The Safya Academy" }, inLanguage: "en",
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", startDate: "2026-12-28", endDate: course.lastClass },
  };

  return (
    <PageShell
      active="camp"
      certBand={false}
      cta={{ label: "Enroll Now", href: choose }}
      waText="Hello The Safya Academy! I have a question about the Game Dev Camp."
      ebCourse={CAMP_ID}
      ebBar={
        <>
          <span className="eb-tag">Early Bird</span>
          <span>Camp courses from <strong><CampFrom /></strong>. <b className="eb-count">Ends {CAMP_EARLY_BIRD_LABEL}</b></span>
          <Link className="eb-bar-link" href={choose}>Choose your courses →</Link>
        </>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="cp gd">
        <section className="cp-hero gd-top" aria-labelledby="gdTitle">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/courses">Courses</Link> <span aria-hidden="true">/</span> <span>{course.name}</span></nav>
            <p className="y27">Start <b>2027</b> by building your own game</p>
            <h1 id="gdTitle">Scratch, Python, Roblox and <span>AI</span> in 7 days.</h1>
            {/* Lazy: hidden on phones, so it is not downloaded there. */}
            <img className="gd-fly" src="/assets/camp/sheru-roblox-power-780.webp" width={1049} height={1300} alt="Sheru Bhai, the academy’s lion mascot" loading="lazy" />
            <div className="gd-intro">
              <p className="cp-lead">A live online coding camp for ages 10 to 15. Pick the courses you want, and your child finishes each one with a game they built.</p>
              <CampFacts />
              <div className="gd-go">
                <Link className="btn btn-lg cp-btn" href={choose}>Choose your courses <span aria-hidden="true">↓</span></Link>
                <div className="gd-ends" data-early-bird-only="" data-eb-course={CAMP_ID}><span>Early Bird fees end in</span><CampClock /></div>
              </div>
            </div>
            <QuaidTicket id={CAMP_ID} />
            <ToolBoard />
          </div>
        </section>

        <section className="gd-expo" aria-labelledby="gdExpo">
          <div className="container">
            <div className="gd-expo-top">
              <img className="gd-host" src="/assets/camp/sheru-stand.webp" width={464} height={600} alt="" loading="lazy" />
              <p className="gd-day">With all three courses · 3 January</p>
              <h2 id="gdExpo">Game Expo</h2>
              <p className="gd-expo-lead">Like a school annual day, but for the games your child built. Parents, brothers, sisters and friends join live online.</p>
            </div>
            <dl>{EXPO.map((e) => <div key={e.title}><dt>{e.title}</dt><dd>{e.text}</dd></div>)}</dl>
          </div>
        </section>

        <section className="gd-try" aria-labelledby="gdTry">
          <div className="container">
            <h2 id="gdTry">See the code behind a game</h2>
            <p>The same small game, coded in Scratch, Python and Roblox. Play it, and the line of code that is running lights up.</p>
            <ThreeWorlds enroll={choose} />
          </div>
        </section>

        <section className="cp-info">
          <div className="container cp-info-grid">
            <div>
              <h2>Ready at home? Tick all three.</h2>
              <ReadyCheck needs={NEEDS} enroll={choose} />
            </div>
            <aside className="cp-fee" aria-labelledby="gdFee">
              <img className="cp-fee-art" src="/assets/camp/sheru-trophy.webp" width={900} height={1086} alt="" loading="lazy" decoding="async" />
              <h2 id="gdFee">Fees, course by course</h2>
              <CampFees />
              <Link className="btn btn-lg cp-btn" href={choose}>Choose your courses</Link>
            </aside>
          </div>
        </section>

        <section className="cp-faq" aria-labelledby="gdFaq">
          <div className="container">
            <h2 id="gdFaq">Questions parents ask</h2>
            <div className="faq-list">
              {FAQS.map((f, i) => (
                <details className="faq" key={f.q} open={i === 0}>
                  <summary>{f.q}<span className="faq-ico" aria-hidden="true"></span></summary>
                  <div className="faq-body"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
