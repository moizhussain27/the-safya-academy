import { enrollHref } from "@/lib/courses";
// Converted from legacy-static/index.html. Content is unchanged from the static site.
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Fragment } from "react";
import PageShell from "@/components/PageShell";
import WinterCamps, { NewCourses } from "@/components/camp/WinterCamps";
import { waLink } from "@/lib/config";
import LiveClass from "@/components/home/LiveClass";
import AgePicker from "@/components/home/AgePicker";
import CertTeaser from "@/components/home/CertTeaser";
import PremiumNote from "@/components/home/PremiumNote";
import SkillPanels from "@/components/home/SkillPanels";
import CampPrice from "@/components/camp/CampPrice";
import "./home.css";

export const metadata: Metadata = pageMeta(
  "/",
  "The Safya Academy | Live Online Scratch, Roblox, Python, AI & Computer Classes",
  "Live online classes in Scratch, Python, Roblox game making, AI and Computer Basics. Students learn with a live teacher and build real projects.",
  "The Safya Academy | Live Scratch, Roblox, AI & Computer Classes",
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "The Safya Academy",
  "description": "Live online academy offering practical courses in Scratch Programming, Python, Roblox game making, AI and Computer Basics.",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Courses at The Safya Academy",
    "itemListElement": [
      {
        "@type": "Course",
        "name": "Scratch Programming",
        "description": "4-month live online Scratch programming course for kids aged 7–15 covering game development, animations, and logical thinking."
      },
      {
        "@type": "Course",
        "name": "Computer Basics",
        "description": "2-month live online practical computer skills course covering English typing, MS Word, MS Excel, and Canva graphic design."
      },
      {
        "@type": "Course",
        "name": "Game Dev Winter Camp",
        "description": "7-day live online camp for ages 10–15 covering Scratch, Python and Roblox Studio."
      },
      {
        "@type": "Course",
        "name": "Roblox Game Development",
        "description": "6-month live online Roblox Studio course for ages 9–15. Students build and code a complete game."
      },
      {
        "@type": "Course",
        "name": "Young AI Creators",
        "description": "4-month live online course for ages 10–15 on how AI works and how to use it safely and honestly."
      }
    ]
  }
};

/** What a child finishes each course with. Only Scratch, Computer Basics and the camp give a certificate. */
const FINISH = [
  { course: "Winter Camp", href: "/courses/game-dev-camp", get: "An award and a certificate", how: "Every child gets both at the Game Expo, where the family plays their game." },
  { course: "Scratch Programming", href: "/courses/scratch", get: "A certificate they earn", how: "Score 75% or above in the final exam. Two retests are allowed." },
  { course: "Computer Basics", href: "/courses/computer-basics", get: "A certificate they earn", how: "The same final exam rule: 75% or above, with two retests." },
  { course: "Roblox Game Development", href: "/courses/game-creator", get: "A complete Roblox game", how: "Levels, an enemy, sound and saved progress. Tested, polished and ready to publish." },
  { course: "Young AI Creators", href: "/courses/young-ai-creators", get: "A working app, presented", how: "Planned by your child, built with AI agents and tested in class." },
];

const FIRST = [
  { id: "scratch", name: "Scratch Programming", href: "/courses/scratch", img: "/assets/home/course-scratch-2k-700.webp", text: "First games and animations, built with colourful code blocks.", when: "Ages 7–15. 4 months, Sat & Sun." },
  { id: "computer-basics", name: "Computer Basics", href: "/courses/computer-basics", img: "/assets/home/course-computer-basics-2k-700.webp", text: "Typing, Word, Excel and Canva, from the very beginning.", when: "All beginners. 2 months, Tue & Thu." },
];

const STARTS = [
  { id: "game-dev-camp", name: "Game Dev Winter Camp", from: "28 December" },
  { id: "scratch", name: "Scratch Programming", from: "26 December" },
  { id: "game-creator", name: "Roblox Game Development", from: "11 January" },
  { id: "young-ai-creators", name: "Young AI Creators", from: "11 January" },
  { id: "computer-basics", name: "Computer Basics", from: "26 December" },
];

const TOOLS = [
  { id: "scratch", name: "Scratch", what: "Coding with blocks", href: "/courses/game-dev-camp", w: 586, h: 638 },
  { id: "python", name: "Python", what: "Real written code", href: "/courses/game-dev-camp", w: 480, h: 480 },
  { id: "roblox", name: "Roblox", what: "Building 3D games", href: "/courses/game-creator", w: 480, h: 480 },
];

export default function HomePage() {
  return (
    <PageShell active="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* ============ ACADEMY HERO ============ */}
      <section className="hm" aria-labelledby="heroTitle">
        <div className="container hm-top">
          <div>
            <h1 id="heroTitle">{["Practical", "Digital Skills,"].map((w, i) => <Fragment key={w}>{i ? " " : ""}<span className="hm-w" style={{ "--d": i } as React.CSSProperties}>{w}</span></Fragment>)}<br /><span className="hm-w hm-care" style={{ "--d": 2 } as React.CSSProperties}>Taught With Care.</span></h1>
            <p className="hm-in">Live online classes in <b>Scratch, Python and Roblox</b> for <span style={{ whiteSpace: "nowrap" }}>ages 7–15</span>, plus <b>AI</b> and <b>Computer Basics</b>. Every class is taught live by an instructor, with practice in every session.</p>
            <ul className="hm-facts hm-in">
              <li><span className="is-live"><svg aria-hidden="true"><use href="#i-video" /></svg></span>Live Interactive Classes</li>
              <li><span className="is-new"><svg aria-hidden="true"><use href="#i-seed" /></svg></span>Beginner Friendly</li>
              <li><span className="is-wa"><svg aria-hidden="true"><use href="#i-whatsapp" /></svg></span>24/7 Learning Support</li>
            </ul>
            <div className="hm-ctas hm-in">
              <Link href="#winter-camp" className="btn btn-lg hm-btn">See the Winter Camp</Link>
              <a href="#courses" className="btn btn-lg hm-btn2">See all courses <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            </div>
          </div>
          <ul className="hm-tools">
            {TOOLS.map((t) => (
              <li key={t.id}><Link href={t.href}><img src={`/assets/tools/${t.id}.webp`} width={t.w} height={t.h} alt="" fetchPriority="high" decoding="async" /><b>{t.name}</b><span>{t.what}</span></Link></li>
            ))}
          </ul>
        </div>
        <AgePicker />
        <PremiumNote />
      </section>

      <WinterCamps />

      <div id="courses"><NewCourses /></div>
      {/* ============ SCRATCH AND COMPUTER BASICS ============ */}
      <section className="fs" aria-labelledby="fsTitle">
        <div className="container">
          <h2 id="fsTitle" className="reveal">New to computers or coding? Start here.</h2>
          <ul className="fs-list">
            {FIRST.map((c) => (
              <li key={c.id} className="reveal">
                <img src={c.img} width={700} height={394} alt="" loading="lazy" decoding="async" />
                <div className="fs-copy">
                  <h3><Link href={c.href}>{c.name}</Link></h3>
                  <p>{c.text}</p>
                  <p className="fs-when">{c.when}</p>
                </div>
                <div className="fs-buy">
                  <p><strong><CampPrice id={c.id} /></strong> a month <s data-early-bird-only=""><CampPrice id={c.id} part="regular" /></s></p>
                  <Link className="btn btn-primary" href={enrollHref(c.id)}>Enroll<span className="sr-only"> in {c.name}</span></Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CertTeaser />
      {/* ============ WHAT EACH COURSE ENDS WITH ============ */}
      <section className="fin" aria-labelledby="finTitle">
        <div className="container fin-grid">
          <img className="fin-sheru reveal" src="/assets/camp/sheru-trophy.webp" width={900} height={1086} alt="Sheru Bhai holding up a trophy and a certificate" loading="lazy" decoding="async" />
          <div className="fin-copy">
            <h2 id="finTitle" className="reveal">Every course ends with something to show</h2>
            <ul className="fin-list">
              {FINISH.map((x) => (
                <li key={x.href} className="reveal"><Link href={x.href}><span>{x.course}</span><b>{x.get}</b></Link><p>{x.how}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/* ============ WHY CHOOSE THE SAFYA ACADEMY ============ */}
      <section className="lv" aria-labelledby="whyAcademyTitle">
        <div className="container">
          <h2 id="whyAcademyTitle" className="reveal">Your child doesn&apos;t watch. They build, live.</h2>
          <LiveClass />
          <p className="lv-after">Stuck after class? <a href={waLink("Hello The Safya Academy! I have a question about the classes.")} target="_blank" rel="noopener">Message us on WhatsApp</a>, 24/7.</p>
        </div>
      </section>
      {/* ============ LEARNING OUTCOMES ============ */}
      <section className="sk-section" aria-labelledby="outcomesTitle">
        <div className="container">
          <h2 id="outcomesTitle" className="reveal">Real skills your child will take home</h2>
          <SkillPanels />
        </div>
      </section>
      {/* ============ FINAL CTA ============ */}
      <section className="jn" aria-labelledby="ctaTitle">
        <div className="container jn-grid">
          <div>
            <h2 id="ctaTitle">Ready to start learning with us?</h2>
            <p className="jn-lead">Five live courses, from a first Scratch game to a finished Roblox one. Pick a course to register.</p>
            <ul className="jn-starts">
              {STARTS.map((x) => <li key={x.id}><Link href={`/enroll?course=${x.id}`}><b>{x.name}</b><span>{x.from}</span></Link></li>)}
            </ul>
            <div className="jn-ctas">
              <Link href="/enroll" className="btn btn-lg">Enroll Now <svg className="btn-ico" aria-hidden="true"><use href="#i-arrow" /></svg></Link>
              <Link href="/contact">Ask a question</Link>
            </div>
          </div>
          <div className="jn-pals">
            <p aria-hidden="true">Let&apos;s code!</p>
            <img src="/assets/camp/sheru-and-cat.webp" width={1369} height={1200} alt="Sheru Bhai and the Scratch cat running across a block island" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
