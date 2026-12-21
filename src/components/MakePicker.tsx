"use client";

import Link from "next/link";
import { useState } from "react";
import { getCourse } from "@/lib/courses";

const A = "/assets/camp/";
const MAKES = [
  { id: "game-dev-camp", make: "Scratch, Python, Roblox and AI in 7 days", name: "Winter Camp", tone: "camp", img: "sheru-roblox-power.webp", w: 1049, h: 1300 },
  { id: "game-creator", make: "Build a complete 3D game in 6 months", name: "Roblox Game Development", tone: "roblox", img: "sheru-trophy.webp", w: 900, h: 1086 },
  { id: "python", make: "Real programming in Python, the language behind apps and AI", name: "Python Programming", tone: "python", img: "sheru-python-stand.webp", w: 339, h: 609 },
  { id: "young-ai-creators", make: "Stories, pictures and videos made with AI", name: "Young AI Creators", tone: "ai", img: "robot.webp", w: 603, h: 1000 },
  { id: "scratch", make: "Coding with blocks, for beginners", name: "Scratch Programming", tone: "scratch", img: "sheru-scratch-stand.svg", w: 300, h: 400 },
  { id: "computer-basics", make: "Typing, Word, Excel and Canva", name: "Computer Basics", tone: "cb", img: "sheru-stand.webp", w: 287, h: 575 },
];

const TOOLS: Record<string, string[]> = { "game-dev-camp": ["scratch", "python", "roblox"], "game-creator": ["roblox"], python: ["python"], scratch: ["scratch"] };

/** First screen of /courses: six answers to one question. Pointing at one changes the whole scene; tapping opens the course. */
export default function MakePicker() {
  const [on, setOn] = useState(0);
  const now = MAKES[on];
  return (
    <section className={`mk is-${now.tone}`} aria-labelledby="ocTitle">
      <div className="container">
        <div className="mk-side">
          <h1 id="ocTitle">What do you want your child to learn?</h1>
          {TOOLS[now.id]
            ? <div className="mk-tools" key={now.id}>{TOOLS[now.id].map((t) => <span key={t}><img src={`/assets/tools/${t}.webp`} width={480} height={480} alt="" /></span>)}</div>
            : <img key={now.id} src={A + now.img} width={now.w} height={now.h} alt="" />}
        </div>
        <ul>
          {MAKES.map((m, i) => {
            const c = getCourse(m.id)!;
            return (
              <li key={m.id} className={i === on ? "is-on" : undefined}>
                <Link href={c.pagePath} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }} onFocus={() => setOn(i)}>
                  <b>{m.name}</b>
                  <span>{m.make}. {m.id === "computer-basics" ? "For all beginners" : `Ages ${c.enrollment.minAge} to ${c.enrollment.maxAge}`}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
