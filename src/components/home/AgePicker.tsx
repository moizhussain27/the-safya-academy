"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { EARLY_BIRD_DEADLINE, EARLY_BIRD_LABEL, getCourse, getKarachiDateString, enrollHref } from "@/lib/courses";
import CampPrice, { CampFrom } from "@/components/camp/CampPrice";
import Seal from "./Seal";
import { AGE_EVENT, DEFAULT_AGE } from "./AgeJump";
import "./ten.css";

type Id = "certified-game-developer" | "game-dev-camp" | "game-creator" | "python" | "young-ai-creators" | "scratch" | "computer-basics";
const A = "/assets/camp/";
const INFO: Record<Id, { name: string; tone: string; date: string; label: string; per: string; img: string; w: number; h: number }> = {
  "certified-game-developer": { name: "Certified Game Developer", tone: "cert", date: "2027-01-09", label: "9 January", per: "paid once, all 10 months", img: "", w: 0, h: 0 },
  "game-dev-camp": { name: "Winter Camp", tone: "camp", date: "2026-12-28", label: "28 December", per: "a course", img: "sheru-roblox-power.webp", w: 1049, h: 1300 },
  "game-creator": { name: "Roblox Game Development", tone: "roblox", date: "2027-01-11", label: "11 January", per: "a month", img: "sheru-roblox-power.webp", w: 1049, h: 1300 },
  python: { name: "Python Programming", tone: "python", date: "2027-01-12", label: "12 January", per: "a month", img: "sheru-python-stand.webp", w: 339, h: 609 },
  "young-ai-creators": { name: "Young AI Creators", tone: "ai", date: "2027-01-11", label: "11 January", per: "a month", img: "robot.webp", w: 603, h: 1000 },
  scratch: { name: "Scratch Programming", tone: "scratch", date: "2026-12-26", label: "26 December", per: "a month", img: "sheru-scratch-stand.svg", w: 300, h: 400 },
  "computer-basics": { name: "Computer Basics", tone: "cb", date: "", label: "Enrollment open now", per: "a month", img: "sheru-stand.webp", w: 287, h: 575 },
};
const TOOLS: Partial<Record<Id, string[]>> = { "game-dev-camp": ["scratch", "python", "roblox"], "game-creator": ["roblox"], python: ["python"], scratch: ["scratch"] };
const CERT: Id = "certified-game-developer";
const AGES = [7, 8, 9, 10, 11, 12, 13, 14, 15];

const takes = (id: Id, age: number) => {
  const e = getCourse(id)!.enrollment;
  return age >= e.minAge && age <= e.maxAge;
};
/* Which course comes first for an age: the camp while it is open, then games, then the rest. */
const ORDER: Id[] = ["game-dev-camp", "game-creator", "scratch", "python", "young-ai-creators", CERT, "computer-basics"];

const ABOUT: Record<Id, string> = {
  "certified-game-developer": "10 months: Scratch first, then Roblox, ending with the title Certified Game Developer.",
  "game-dev-camp": "Scratch, Python, Roblox and AI in 7 days. No coding experience needed.",
  "game-creator": "They build one complete Roblox game. No coding experience needed.",
  python: "Python, a real programming language: variables, loops and functions, then programs and a game of their own.",
  "young-ai-creators": "They write a story with AI, turn it into pictures and a short video, then build an app.",
  scratch: "They build games by joining colourful blocks. Made for complete beginners.",
  "computer-basics": "Typing, Word, Excel and Canva from the very beginning.",
};

function Pick({ id, today, best, age }: { id: Id; today: string | null; best: boolean; age: number }) {
  const c = INFO[id];
  const course = getCourse(id)!;
  const deadline = course.earlyBirdDeadline ?? EARLY_BIRD_DEADLINE;
  const early = !today || today <= deadline;
  const lastDay = today === deadline ? "Ends tonight, 11:59 PM" : `Last date ${course.earlyBirdLabel ?? EARLY_BIRD_LABEL}`;
  const classDays = [...new Set(course.schedule.batches.map((b) => b.shortDays))].join(" or ");
  const camp = id === "game-dev-camp";
  return (
    <div className={`ap-pick is-${c.tone}`} key={id}>
      <div className="ap-art">
        {id === CERT ? <Seal id="ap-seal" />
          : TOOLS[id] ? TOOLS[id]!.map((t) => <span key={t}><img src={`/assets/tools/${t}.webp`} width={480} height={480} alt="" decoding="async" /></span>)
          : <img className="ap-mascot" src={A + c.img} width={c.w} height={c.h} alt="" decoding="async" />}
      </div>
      <p className="ap-label">{id === CERT ? <span className="ap-prem">Premium</span> : null}{best ? `Best fit for age ${age}` : `Also fits age ${age}`}</p>
      <h3>{c.name}</h3>
      <p className="ap-why">{ABOUT[id]}</p>
      <dl>
        <div><dt>Starts</dt><dd>{c.label}</dd></div>
        <div><dt>Live classes</dt><dd>{classDays}</dd></div>
        {id === CERT
          ? <div><dt>Length</dt><dd>10 months <small>100+ projects</small></dd></div>
          : camp ? <div><dt>Fee</dt><dd>From <CampFrom /> <small>{c.per}</small></dd></div>
          : <div><dt>Fee</dt><dd><CampPrice id={id} /> {early ? <s><CampPrice id={id} part="regular" /></s> : null} <small>{c.per}</small></dd></div>}
      </dl>
      {id === CERT ? <p className="ap-eb"><b>Scratch + Roblox in one plan</b> <span>Certificate: Certified Game Developer (TSACGD)</span></p>
        : early ? <p className="ap-eb"><b>{camp ? "Early Bird fees on every camp course" : <>Early Bird: <CampPrice id={id} part="savings" /> off every month</>}</b> <span>{lastDay}</span></p> : null}
      <div className="ap-go">
        <Link className="btn btn-lg" href={camp ? `${course.pagePath}#choose-courses` : enrollHref(id)}>{camp ? "Choose your courses" : "Enroll Now"}</Link>
        <Link href={course.pagePath}>See the course</Link>
      </div>
    </div>
  );
}

/** One tap on an age, and every course that takes that age is listed: the suggested one first.
    On a computer the chosen course sits beside the list. On a phone the list is all there is at first,
    and a tap opens that course right under its name. */
export default function AgePicker() {
  const [age, setAge] = useState(DEFAULT_AGE);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false); // phones only: is the chosen course unfolded
  const [today, setToday] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => setToday(getKarachiDateString(new Date())), []);
  /* An age tapped at the top of the page arrives here already chosen. */
  useEffect(() => {
    const on = (e: Event) => { const n = (e as CustomEvent<number>).detail; if (AGES.includes(n)) { setAge(n); setAt(0); setOpen(false); } };
    window.addEventListener(AGE_EVENT, on);
    return () => window.removeEventListener(AGE_EVENT, on);
  }, []);
  /* The floating camp badge steps aside while the finder is on screen. */
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => root.classList.toggle("ap-on", e.isIntersecting), { rootMargin: "0px 0px -10% 0px" });
    if (box.current) io.observe(box.current);
    return () => { io.disconnect(); root.classList.remove("ap-on"); };
  }, []);

  const fits = ORDER.filter((id) => takes(id, age));
  const now = Math.min(at, fits.length - 1);
  /* A second tap on the open course folds it again (phones). The tapped name stays on screen. */
  function choose(i: number, btn: HTMLElement) {
    setOpen(i === now ? !open : true);
    setAt(i);
    requestAnimationFrame(() => btn.scrollIntoView({ block: "nearest" }));
  }

  return (
    <div className="ap" ref={box}>
      <div className="container">
        <fieldset className="ap-ask">
          <legend>How old is your child?</legend>
          <div className="ap-ages">
            {AGES.map((n) => (
              <label key={n}><input type="radio" name="child-age" value={n} checked={age === n} onChange={() => { setAge(n); setAt(0); setOpen(false); }} /><span>{n}</span></label>
            ))}
          </div>
        </fieldset>
        <div className={`ap-grid${open ? "" : " is-shut"}`} style={{ "--n": fits.length } as React.CSSProperties}>
          <p className="ap-count" aria-live="polite">{fits.length} courses fit age {age}</p>
          {fits.map((id, i) => (
            <Fragment key={id}>
              <button type="button" className={`ap-tab is-${INFO[id].tone}`} aria-pressed={i === now} onClick={(e) => choose(i, e.currentTarget)}>
                <i aria-hidden="true" />{INFO[id].name}{i === 0 ? <small>Best fit</small> : null}<span className="ap-chev" aria-hidden="true" />
              </button>
              {i === now ? <Pick id={id} today={today} best={i === 0} age={age} /> : null}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
