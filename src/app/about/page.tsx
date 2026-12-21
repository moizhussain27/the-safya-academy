import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { waLink } from "@/lib/config";
import { getCourse } from "@/lib/courses";
import "../info-pages.css";

export const metadata: Metadata = pageMeta(
  "/about",
  "About Us | The Safya Academy",
  "The Safya Academy teaches children online, live, by building: Scratch, Roblox game development, AI, Computer Basics and a Game Dev Winter Camp.",
);

const COURSES = [
  { id: "game-dev-camp", tone: "camp", name: "Game Dev Winter Camp", img: "/assets/camp/game-dev-camp-1200.webp", text: "Scratch, Python and Roblox in seven days. It ends with a Game Expo for the family." },
  { id: "game-creator", tone: "roblox", name: "Roblox Game Development", img: "/assets/camp/game-creator-1200.webp", text: "Real code in Lua, and one complete 3D game of their own." },
  { id: "young-ai-creators", tone: "ai", name: "Young AI Creators", img: "/assets/camp/young-ai-creators-1200.webp", text: "Storytelling, image generation and video generation with AI, then building an app." },
  { id: "scratch", tone: "scratch", name: "Scratch Programming", img: "/assets/home/course-scratch-2k-1200.webp", text: "First games, animations and stories, built with code blocks." },
  { id: "computer-basics", tone: "cb", name: "Computer Basics", img: "/assets/home/course-computer-basics-2k-1200.webp", text: "Typing, Microsoft Word, Microsoft Excel and Canva." },
];

const STEPS = [
  { img: 1, t: "The teacher shows", d: "One new idea at a time, live on screen." },
  { img: 4, t: "Your child asks", d: "Questions are answered on the spot." },
  { img: 8, t: "They build it", d: "On their own computer, with the teacher watching." },
  { img: 12, t: "They present it", d: "The class sees it and plays it." },
];

function CourseTiles({ list }: { list: typeof COURSES }) {
  return (
    <ul>
      {list.map((c) => {
        const d = getCourse(c.id)!;
        return (
          <li key={c.id} className={`is-${c.tone}`}>
            <Link href={d.pagePath}>
              <img src={c.img} width={1200} height={675} alt="" loading="lazy" decoding="async" />
              <span className="ab-c"><b>{c.name}</b><span>{c.text}</span><span className="ab-meta">{c.id === "computer-basics" ? "All beginners" : `Ages ${d.enrollment.minAge}–${d.enrollment.maxAge}`}, {d.duration}</span></span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <PageShell active="about">
      <section className="ab-hero" aria-labelledby="abTitle">
        <div className="container">
          <div className="ab-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>About Us</span></nav>
            <h1 id="abTitle">Children learn it here by building it.</h1>
            <p>The Safya Academy is an online academy. Students build, practise and present their own work in live classes with a teacher.</p>
          </div>
          <img src="/assets/camp/sheru-live-class.webp" width={1600} height={1091} alt="Sheru Bhai, the academy's lion, stepping out of a live class on a laptop with the things students build" fetchPriority="high" decoding="async" />
        </div>
      </section>

      <section className="ab-why" aria-labelledby="missionTitle">
        <div className="container">
          <h2 id="missionTitle">Why we started</h2>
          <p className="ab-say">To give students live, attentive teaching online, where every idea is explained clearly and then practised by hand.</p>
          <p>We began with Scratch and Computer Basics. Today there are five live courses, and a child can go from a first code block to a finished Roblox game. <Link href="/courses/certified-game-developer">See the 10-month path</Link></p>
        </div>
      </section>

      <section className="ab-courses" aria-labelledby="abCourses">
        <div className="container"><h2 id="abCourses">What we teach</h2></div>
        <CourseTiles list={COURSES.slice(0, 3)} />
      </section>

      <section className="ab-first" aria-labelledby="abFirst">
        <div className="container">
          <h2 id="abFirst">New to computers or coding? Start here.</h2>
          <CourseTiles list={COURSES.slice(3)} />
        </div>
      </section>

      <section className="ab-steps" aria-labelledby="teachTitle">
        <div className="container">
          <h2 id="teachTitle">How a class works</h2>
          <p>The same four steps in every course. Here they are with one Roblox game as it grows.</p>
          <ol>
            {STEPS.map((s) => (
              <li key={s.t}>
                <img src={`/assets/camp/stage-${s.img}.webp`} width={1200} height={752} alt="" loading="lazy" decoding="async" />
                <h3>{s.t}</h3><p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ab-count" aria-labelledby="abCount">
        <div className="container">
          <h2 id="abCount">What you can count on</h2>
          <dl>
            <div><dt>It is always live</dt><dd>Lessons are never recordings. Students can ask at any moment, and share their screen when they get stuck.</dd></div>
            <div><dt>Mistakes are fine</dt><dd>Getting it wrong is part of learning. We explain again, in simple words and with patience.</dd></div>
            <div><dt>Help after class</dt><dd>Students get practice tasks, and can ask for help on WhatsApp 24/7.</dd></div>
          </dl>
        </div>
      </section>

      <section className="ab-end" aria-labelledby="abCtaTitle">
        <div className="container">
          <img src="/assets/camp/sheru-and-cat.webp" width={1369} height={1200} alt="Sheru Bhai with the Scratch cat" loading="lazy" decoding="async" />
          <div>
            <h2 id="abCtaTitle">Not sure where your child should start?</h2>
            <p>Tell us their age and what they enjoy. We will suggest a course.</p>
            <div className="ab-ctas">
              <a className="btn btn-lg" href={waLink("Hello The Safya Academy! Which course is right for my child? Their age is: ")} target="_blank" rel="noopener">Ask on WhatsApp</a>
              <Link href="/courses">See all courses</Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
