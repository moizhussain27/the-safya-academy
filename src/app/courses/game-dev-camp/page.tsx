import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import CourseFacts from "@/components/camp/CourseFacts";
import CampClock from "@/components/camp/CampClock";
import CampPrice from "@/components/camp/CampPrice";
import ReadyCheck from "@/components/camp/ReadyCheck";
import ToolBoard from "@/components/camp/ToolBoard";
import ThreeWorlds from "@/components/camp/ThreeWorlds";
import { CAMP_DATES_LABEL, CAMP_EARLY_BIRD_LABEL, CAMP_ID, getCourse } from "@/lib/courses";
import { waLink } from "@/lib/config";
import { pageMeta } from "@/lib/seo";
import "@/components/camp/camp.css";

export const metadata: Metadata = pageMeta(
  "/courses/game-dev-camp",
  "Game Dev Winter Camp: Scratch, Python and Roblox | The Safya Academy",
  "A live online winter camp for ages 10–15. In seven days, children build a 3D Roblox game, with Python and Scratch games on the way, then present them at the Game Expo.",
);

const EXPO = [
  { title: "Show", text: "Each child shares their screen, plays all three games and explains how they were made." },
  { title: "Challenge", text: "A teacher or friend picks one of the games and tries to beat it live." },
  { title: "Awards", text: "Best Hero, Hardest Level, Funniest Game, Best Code. Every child receives an award and a certificate." },
];

const NEEDS = [
  { title: "A Windows or Mac computer", text: "Roblox Studio does not run on phones or tablets. Please check this before you pay." },
  { title: "Internet and a headset", text: "Classes are live, and your child will speak at the Game Expo." },
  { title: "A Roblox account", text: "It is free. A parent should set it up with the child’s real age and turn on parental controls." },
];

const FAQS = [
  { q: "My child has never coded. Can they join?", a: "Yes. The first two days are Scratch, where children build code from colourful blocks. Python coding starts on day three, when they already know how a game works." },
  { q: "My child already knows Scratch. Is it still useful?", a: "Yes. Scratch is only the first two days. Python and Roblox Studio will be new, and the Scratch game can be as hard as your child likes." },
  { q: "Will seven days make my child an expert?", a: "No. It gives them a real start in three tools and three finished small games. After that you will both know which one to continue." },
  { q: "What is the Game Expo?", a: "It is the last day of camp. Families join the online class, and every child presents the games they built." },
  { q: "Do we have to buy any software or Robux?", a: "No. Scratch, Python and Roblox Studio are free, and nothing in the camp needs Robux." },
];

export default function GameDevCampPage() {
  const course = getCourse(CAMP_ID)!;
  const enroll = `/enroll?course=${CAMP_ID}`;
  const ask = waLink("Hello The Safya Academy! I have a question about the Game Dev Camp.");
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Course", name: course.name, description: metadata.description,
    provider: { "@type": "EducationalOrganization", name: "The Safya Academy" }, inLanguage: "en",
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", startDate: "2026-12-28", endDate: course.lastClass },
  };

  return (
    <PageShell
      active="camp"
      cta={{ label: "Enroll Now", href: enroll }}
      waText="Hello The Safya Academy! I have a question about the Game Dev Camp."
      ebCourse={CAMP_ID}
      ebBar={
        <>
          <span className="eb-tag">Early Bird</span>
          <span>Save <strong><CampPrice id={CAMP_ID} part="savings" /></strong> on the Game Dev Camp. <b className="eb-count">Ends {CAMP_EARLY_BIRD_LABEL}</b></span>
          <Link className="eb-bar-link" href={enroll}>Claim Early Bird Fee →</Link>
        </>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="cp gd">
        <section className="cp-hero gd-top" aria-labelledby="gdTitle">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/courses">Courses</Link> <span aria-hidden="true">/</span> <span>{course.name}</span></nav>
            <p className="cp-name">Winter Camp: {course.name}</p>
            <p className="y27">Start <b>2027</b> by building your own game</p>
            <h1 id="gdTitle">Scratch, Python and <span>Roblox</span> in 7 days.</h1>
            <img className="gd-fly" src="/assets/camp/sheru-roblox-power.webp" width={1049} height={1300} alt="Sheru Bhai, the academy’s lion mascot" />
            <div className="gd-intro">
              <p className="cp-lead">A live online coding camp for ages 10 to 15. Your child builds three games, one with each tool, and presents them to the family on day 7.</p>
              <div className="gd-deal">
                <p className="gd-deal-tag"><b>Early Bird price</b> <span>Goes up to <CampPrice id={CAMP_ID} part="regular" /> after {CAMP_EARLY_BIRD_LABEL.replace(" 2026", "")}</span></p>
                <div className="cp-cta">
                  <Link className="btn btn-lg cp-btn gd-deal-btn" href={enroll}>Enroll for <s><CampPrice id={CAMP_ID} part="regular" /></s> <CampPrice id={CAMP_ID} /></Link>
                  <a className="btn btn-lg gd-wa" href={ask} target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-whatsapp" /></svg>Ask on WhatsApp</a>
                </div>
              </div>
            </div>
            <ToolBoard />
          </div>
        </section>

        <div className="fx-bar"><div className="container"><CourseFacts id={CAMP_ID} /></div></div>

        <section className="gd-try" aria-labelledby="gdTry">
          <div className="container">
            <h2 id="gdTry">See the code behind a game</h2>
            <p>The same small game, coded in Scratch, Python and Roblox. Play it, and the line of code that is running lights up.</p>
            <ThreeWorlds enroll={enroll} />
          </div>
        </section>

        <section className="gd-expo" aria-labelledby="gdExpo">
          <div className="container">
            <div className="gd-expo-top">
              <img className="gd-host" src="/assets/camp/sheru-stand.webp" width={464} height={600} alt="" loading="lazy" />
              <p className="gd-day">Day 7</p>
              <h2 id="gdExpo">Game Expo</h2>
              <p className="gd-expo-lead">Like a school annual day, but for the games your child built. Parents, brothers, sisters and friends join live online.</p>
            </div>
            <dl>{EXPO.map((e) => <div key={e.title}><dt>{e.title}</dt><dd>{e.text}</dd></div>)}</dl>
          </div>
        </section>

        <section className="cp-info">
          <div className="container cp-info-grid">
            <div>
              <h2>Ready at home? Tick all three.</h2>
              <ReadyCheck needs={NEEDS} enroll={enroll} />
            </div>
            <aside className="cp-fee" aria-labelledby="gdFee">
              <img className="cp-fee-art" src="/assets/camp/sheru-trophy.webp" width={900} height={1086} alt="" loading="lazy" decoding="async" />
              <h2 id="gdFee">One fee for the full camp</h2>
              <p className="cp-fee-now"><CampPrice id={CAMP_ID} /></p>
              <p className="gd-was" data-early-bird-only="" data-eb-course={CAMP_ID}>Regular fee <s><CampPrice id={CAMP_ID} part="regular" /></s></p>
              <div className="gd-eb" data-early-bird-only="" data-eb-course={CAMP_ID}>
                <p><b>Early Bird discount: <CampPrice id={CAMP_ID} part="savings" /> off</b> Last date {CAMP_EARLY_BIRD_LABEL}, 11:59 PM</p>
                <CampClock />
              </div>
              <ul>
                <li>14 hours of live teaching, every evening for 7 days</li>
                <li>Scratch, Python and Roblox Studio</li>
                <li>Three games your child keeps</li>
                <li>Game Expo, award and certificate</li>
              </ul>
              <Link className="btn btn-lg cp-btn" href={enroll}>Enroll Now</Link>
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
            <p className="wc-legal">Scratch, Python and Roblox names and logos belong to their owners. This camp is run by The Safya Academy and is not affiliated with Roblox, Scratch or Python.</p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
