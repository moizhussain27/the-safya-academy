"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { COURSES, EARLY_BIRD_DEADLINE, EARLY_BIRD_LABEL, getCourse, getKarachiDateString, enrollHref } from "@/lib/courses";
import CampPrice from "@/components/camp/CampPrice";
import Seal from "./Seal";
import "./ten.css";

type Id = "certified-game-developer" | "game-dev-camp" | "game-creator" | "young-ai-creators" | "scratch" | "computer-basics";
type Wish = "games" | "ai" | "school";

const A = "/assets/camp/";
const INFO: Record<Id, { name: string; tone: string; date: string; label: string; per: string; img: string; w: number; h: number }> = {
  "certified-game-developer": { name: "Certified Game Developer", tone: "cert", date: "2027-01-09", label: "9 January", per: "paid once, all 10 months", img: "", w: 0, h: 0 },
  "game-dev-camp": { name: "Winter Camp", tone: "camp", date: "2026-12-28", label: "28 December", per: "for the full camp", img: "sheru-roblox-power.webp", w: 1049, h: 1300 },
  "game-creator": { name: "Roblox Game Development", tone: "roblox", date: "2027-01-11", label: "11 January", per: "a month", img: "sheru-roblox-power.webp", w: 1049, h: 1300 },
  "young-ai-creators": { name: "Young AI Creators", tone: "ai", date: "2027-01-11", label: "11 January", per: "a month", img: "robot.webp", w: 603, h: 1000 },
  scratch: { name: "Scratch Programming", tone: "scratch", date: "2026-12-26", label: "26 December", per: "a month", img: "sheru-scratch-stand.svg", w: 300, h: 400 },
  "computer-basics": { name: "Computer Basics", tone: "cb", date: "2026-12-26", label: "26 December", per: "a month", img: "sheru-stand.webp", w: 287, h: 575 },
};
const TOOLS: Partial<Record<Id, string[]>> = { "game-dev-camp": ["scratch", "python", "roblox"], "game-creator": ["roblox"], scratch: ["scratch"] };
const IDS = Object.keys(INFO) as Id[];
const CERT: Id = "certified-game-developer";
/* Both courses bought separately, and what the 10-month plan saves. */
const AGES = [7, 8, 9, 10, 11, 12, 13, 14, 15];
const WISHES: { id: Wish; label: string }[] = [
  { id: "games", label: "Make games" },
  { id: "ai", label: "Learn AI" },
  { id: "school", label: "Use a computer for school" },
];

const takes = (id: Id, age: number) => {
  const e = getCourse(id)!.enrollment;
  return age >= e.minAge && age <= e.maxAge;
};

/** One course to suggest, and the reason in plain words. */
function suggest(age: number, wish: Wish): [Id, string] {
  if (wish === "school") return ["computer-basics", "Typing, Word, Excel and Canva from the very beginning. No computer experience needed."];
  if (wish === "ai") {
    return takes("young-ai-creators", age)
      ? ["young-ai-creators", "They write a story with AI, turn it into pictures and a short video, then build an app."]
      : ["scratch", "The AI course starts at age 10. Until then, Scratch teaches the thinking behind every app."];
  }
  if (takes(CERT, age)) return [CERT, "10 months: Scratch first, then Roblox, ending with a finished game and the title Certified Game Developer."];
  if (takes("game-dev-camp", age)) return ["game-dev-camp", "Scratch, Python and Roblox in 7 days. No coding experience needed."];
  if (takes("game-creator", age)) return ["game-creator", "They build one complete Roblox game. No coding experience needed."];
  return ["scratch", "They build games by joining colourful blocks. Made for complete beginners."];
}

const ABOUT: Record<Id, string> = {
  "certified-game-developer": "10 months: Scratch first, then Roblox, ending with the title Certified Game Developer.",
  "game-dev-camp": "Scratch, Python and Roblox in 7 days. No coding experience needed.",
  "game-creator": "They build one complete Roblox game. No coding experience needed.",
  "young-ai-creators": "They write a story with AI, turn it into pictures and a short video, then build an app.",
  scratch: "They build games by joining colourful blocks. Made for complete beginners.",
  "computer-basics": "Typing, Word, Excel and Canva from the very beginning.",
};

function Slide({ id, today, label, why, off }: { id: Id; today: string | null; label: string; why: string; off: boolean }) {
  const c = INFO[id];
  const course = getCourse(id)!;
  const deadline = course.earlyBirdDeadline ?? EARLY_BIRD_DEADLINE;
  const early = !today || today <= deadline;
  const lastDay = today === deadline ? "Ends tonight, 11:59 PM" : `Last date ${course.earlyBirdLabel ?? EARLY_BIRD_LABEL}`;
  const classDays = [...new Set(course.schedule.batches.map((b) => b.shortDays))].join(" or ");
  return (
    <div className={`ap-pick is-${c.tone}`} inert={off}>
      <div className="container">
        {id === CERT
          ? <div className="ap-tools ap-cert-art"><Seal id={`ap-seal-${label.length}`} /><span><img src="/assets/tools/scratch.webp" width={480} height={480} alt="" decoding="async" /></span><span><img src="/assets/tools/roblox.webp" width={480} height={480} alt="" decoding="async" /></span></div>
          : TOOLS[id]
          ? <div className="ap-tools">{TOOLS[id]!.map((t) => <span key={t}><img src={`/assets/tools/${t}.webp`} width={480} height={480} alt="" decoding="async" /></span>)}</div>
          : <img src={A + c.img} width={c.w} height={c.h} alt="" decoding="async" />}
        <div className="ap-why">
          <p>{id === CERT ? <span className="ap-prem">Premium</span> : null}{label}</p>
          <h2>{c.name}</h2>
          <p>{why}</p>
        </div>
        <dl>
          <div><dt>Starts</dt><dd>{c.label}</dd></div>
          <div><dt>Live classes</dt><dd>{classDays}</dd></div>
          {id === CERT
            ? <div><dt>Length</dt><dd>10 months <small>100+ projects</small></dd></div>
            : <div><dt>Fee</dt><dd><CampPrice id={id} /> {early ? <s><CampPrice id={id} part="regular" /></s> : null} <small>{c.per}</small></dd></div>}
        </dl>
        {id === CERT ? <p className="ap-eb"><b>Scratch + Roblox in one plan</b> <span>Certificate: Certified Game Developer (TSACGD)</span></p> : early ? <p className="ap-eb"><b>Early Bird discount: <CampPrice id={id} part="savings" /> off{id === "game-dev-camp" ? "" : " every month"}</b> <span>{lastDay}</span></p> : null}
        <div className="ap-go">
          <Link className="btn btn-lg" href={enrollHref(id)}>Enroll Now</Link>
          <Link href={course.pagePath}>See the course</Link>
        </div>
      </div>
    </div>
  );
}

const AUTO_MS = 5500;
const AFTER_TAP_MS = 10000;

/** Two taps, then every course that fits: the suggested one first, the rest one slide away. */
export default function AgePicker() {
  const [age, setAge] = useState(9);
  const [wish, setWish] = useState<Wish>("games");
  const [today, setToday] = useState<string | null>(null);
  const [slide, setSlide] = useState(0);
  const [auto, setAuto] = useState(false);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const [wait, setWait] = useState(AUTO_MS);
  const track = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => setToday(getKarachiDateString(new Date())), []);
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => root.classList.toggle("ap-on", e.isIntersecting), { rootMargin: "0px 0px -10% 0px" });
    const screen = box.current?.closest("section") ?? box.current;
    if (screen) io.observe(screen);
    return () => { io.disconnect(); root.classList.remove("ap-on"); };
  }, []);

  const [pick, why] = suggest(age, wish);
  const fits: Id[] = [pick, ...IDS.filter((x) => x !== pick && takes(x, age))];
  const at = Math.min(slide, fits.length - 1);

  /* A new answer always brings the suggested course back to the front. */
  useEffect(() => {
    setSlide(0);
    track.current?.scrollTo({ left: 0, behavior: "instant" });
  }, [age, wish]);

  /* Slides move on by themselves while on screen; never for people who ask for less motion. */
  useEffect(() => {
    if (!track.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAuto(true);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.5 });
    io.observe(track.current);
    return () => io.disconnect();
  }, []);
  const playing = auto && seen && !held && fits.length > 1;
  const count = fits.length;
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      const el = track.current;
      setWait(AUTO_MS);
      el?.scrollTo({ left: ((at + 1) % count) * el.clientWidth, behavior: "smooth" });
    }, wait);
    return () => window.clearTimeout(t);
  }, [playing, at, count, wait, age, wish]);

  function go(i: number) {
    setWait(AFTER_TAP_MS);
    const el = track.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: still ? "instant" : "smooth" });
  }

  const bar = <i className="ap-time" key={`${at}-${wait}-${age}-${wish}`} style={{ animationDuration: `${wait}ms` }} />;

  return (
    <div className="ap" ref={box}>
      <div className="container ap-ask">
        <fieldset>
          <legend>How old is your child?</legend>
          <div className="ap-ages">
            {AGES.map((n) => (
              <label key={n}><input type="radio" name="child-age" value={n} checked={age === n} onChange={() => setAge(n)} /><span>{n}</span></label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>What should they learn?</legend>
          <div className="ap-wish">
            {WISHES.map((w) => (
              <label key={w.id}><input type="radio" name="child-wish" value={w.id} checked={wish === w.id} onChange={() => setWish(w.id)} /><span>{w.label}</span></label>
            ))}
          </div>
        </fieldset>
      </div>
      <div
        className="ap-track"
        ref={track}
        onTouchStart={() => setWait(AFTER_TAP_MS)}
        onMouseOver={(e) => setHeld(!!(e.target as HTMLElement).closest(".ap-go"))}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {fits.map((id, i) => (
          <Slide key={id} id={id} today={today} label={i === 0 ? `Best choice for a ${age}-year-old` : `Also a good fit at ${age}`} why={i === 0 ? why : ABOUT[id]} off={i !== at} />
        ))}
      </div>
      <p className="sr-only" aria-live={playing ? "off" : "polite"}>{INFO[fits[at]].name}, course {at + 1} of {fits.length} for age {age}</p>
      <div className="container ap-nav">
        <button type="button" className="ap-arrow" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous course"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg></button>
        <div className="ap-tabs">
          {fits.map((id, i) => <button type="button" key={id} aria-pressed={i === at} onClick={() => go(i)}>{INFO[id].name}{i === at && playing ? bar : null}</button>)}
        </div>
        <p>{at + 1} of {fits.length} for age {age}{playing ? bar : null}</p>
        <button type="button" className="ap-arrow" onClick={() => go(at + 1)} disabled={at === fits.length - 1} aria-label="Next course"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg></button>
      </div>
    </div>
  );
}
