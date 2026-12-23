"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CAMP_ID, CAMP_MIN_PARTS, CAMP_PARTS, campPartPrice, formatPKR, getPlanPricing, isEarlyBirdActive, parseCampParts, type CampPartId } from "@/lib/courses";
import { isPromoLive, promoDiscount, PUBLIC_PROMO } from "@/lib/promo";
import { useEarlyBird } from "@/lib/useEarlyBird";
import LazyVideo from "@/components/LazyVideo";
import "./tools.css";

const A = "/assets/camp/";
const KEY = "safya-camp-parts";
const ART: Record<CampPartId, { w: number; h: number; what: string; learn: string; make: string; world: string; hero: string; foe: string }> = {
  scratch: { w: 586, h: 638, what: "Coding with blocks", learn: "How a program works: steps, loops, conditions and scores. The right first step for a beginner.", make: "A 2D game with score and lives", world: "world-scratch.svg", hero: "sheru-scratch-run.svg", foe: "monster-scratch.svg" },
  python: { w: 480, h: 480, what: "Real written code", learn: "Variables, loops and if/else, in a language used by professional programmers.", make: "A space shooter game", world: "space-python.svg", hero: "", foe: "" },
  roblox: { w: 480, h: 480, what: "3D game development", learn: "Building maps and coding in Lua, inside Roblox Studio, where Roblox games are made.", make: "Their own 3D Roblox game", world: "stage-8-700.webp", hero: "", foe: "" },
};

/** The Winter Camp, course by course. Each card shows the game a child makes and its own fee; tapping a card
    adds it. The bar below keeps the count and the total, and opens enrollment once two courses are chosen. */
export default function ToolBoard() {
  const { now } = useEarlyBird();
  const at = now ?? new Date("2026-12-01T12:00:00+05:00"); // before mount: same as the server render
  const early = isEarlyBirdActive(at, CAMP_ID);
  const [picked, setPicked] = useState<CampPartId[]>([]);
  const [nudge, setNudge] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  /* A choice made on one page is still there on the next. */
  useEffect(() => {
    try { setPicked(parseCampParts(sessionStorage.getItem(KEY) ?? "")); } catch { /* private mode */ }
  }, []);
  function save(next: CampPartId[]) {
    const ordered = parseCampParts(next);
    setPicked(ordered);
    try { sessionStorage.setItem(KEY, ordered.join(",")); } catch { /* private mode */ }
  }
  const toggle = (id: CampPartId) => save(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id]);

  /* The floating camp badge and the WhatsApp button step aside while the summary bar is on screen. */
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => root.classList.toggle("cb-on", e.isIntersecting), { rootMargin: "-30% 0px 0px 0px" });
    if (box.current) io.observe(box.current);
    return () => { io.disconnect(); root.classList.remove("cb-on"); };
  }, []);

  const n = picked.length;
  const ok = n >= CAMP_MIN_PARTS;
  const full = n === CAMP_PARTS.length;
  const fee = n ? getPlanPricing(CAMP_ID, "onetime", at, picked)! : null;
  const promo = now !== null && isPromoLive(now.getTime());
  const off = fee && promo ? promoDiscount(PUBLIC_PROMO, fee) : 0;
  const days = CAMP_PARTS.filter((p) => picked.includes(p.id)).reduce((d, p) => d + p.dayCount, 0);
  const missing = CAMP_PARTS.find((p) => !picked.includes(p.id));
  const head = n === 0 ? "Pick any 2 courses, or all 3" : n === 1 ? "1 chosen. Add one more to enroll" : full ? "Full camp · 7 days" : `${n} courses · ${days} days`;
  const sub = n === 0 ? "Tap a card to add it." : n === 1 ? "Enrollment opens with two courses." : full ? "Game Expo, award and certificate included." : `Add ${missing!.name} to finish with the Game Expo, an award and a certificate.`;

  return (
    <div className="cb" id="choose-courses" ref={box}>
      <div className="cb-head">
        <p className="cb-title">Choose your courses</p>
        <p className="cb-how">Pick any two, or take all three. Each course has its own fee, and your child finishes each one with a game they built.</p>
        <button type="button" className="cb-all" aria-pressed={full} onClick={() => save(full ? [] : CAMP_PARTS.map((p) => p.id))}>{full ? "Full camp selected" : "Select all three"}</button>
      </div>

      <ol className={`tb${nudge ? " is-nudge" : ""}`} onAnimationEnd={(e) => { if (e.animationName === "tb-nudge") setNudge(false); }}>
        {CAMP_PARTS.map((p) => {
          const t = ART[p.id];
          const on = picked.includes(p.id);
          return (
            <li key={p.id} className={`is-${p.id}${on ? " is-on" : ""}`}>
              <input className="tb-check" type="checkbox" checked={on} onChange={() => toggle(p.id)} aria-label={`${p.name}, ${p.dates}, ${formatPKR(campPartPrice(p.id, at))}`} />
              <div className="tb-game" aria-hidden="true">
                {p.id === "roblox"
                  ? <LazyVideo className="tb-world" src={`${A}roblox-game.mp4`} poster={A + t.world} />
                  : <img className="tb-world" src={A + t.world} alt="" loading="lazy" decoding="async" />}
                {t.hero ? (
                  <>
                    <img className="tb-hero" src={A + t.hero} alt="" loading="lazy" decoding="async" />
                    <img className="tb-foe" src={A + t.foe} alt="" loading="lazy" decoding="async" />
                    <i /><i /><i />
                    <b className="tb-score">Score 3</b>
                  </>
                ) : null}
                {p.id === "python" ? <><img className="tb-lives" src={`${A}arcade-hearts.svg`} alt="" loading="lazy" /><b className="tb-score">SCORE 120</b></> : null}
              </div>
              <div className="tb-body">
                <img className="tb-logo" src={`/assets/tools/sm/${p.id}.webp`} width={t.w} height={t.h} alt="" loading="lazy" decoding="async" />
                <span className="tb-tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
                <p className="tb-days">{p.days} · {p.dates}</p>
                <h3>{p.name}</h3>
                <p className="tb-what">{t.what}</p>
                <p>{t.learn}</p>
                <p className="tb-make">Your child makes <b>{t.make}</b></p>
                <p className="tb-fee"><b>{formatPKR(campPartPrice(p.id, at))}</b>{early ? <s>{formatPKR(p.regular)}</s> : null}<span>{p.dayCount} days · {p.hours} hours live</span></p>
                <span className="tb-add" aria-hidden="true">{on ? "Added" : "Add this course"}</span>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="tb-ai">
        <div className="tb-ai-copy">
          <p className="tb-ai-tag"><img className="tb-ai-logo" src="/assets/tools/sm/ai.webp" width={200} height={200} alt="AI" loading="lazy" decoding="async" /><span><b>AI</b>Included in every course</span></p>
          <h3>They design their own characters with AI</h3>
          <p>Using AI image tools like ChatGPT and Gemini, your child creates the heroes and enemies for each game, then puts them into it.</p>
        </div>
        <div className="tb-ai-demo" aria-hidden="true">
          <p className="tb-ai-prompt"><span>a student, a hero and a teacher</span></p>
          <div className="tb-ai-out">
            <img src={`${A}ai-lion-student.webp`} width={284} height={480} alt="" loading="lazy" decoding="async" />
            <img src={`${A}sheru-python-stand.webp`} alt="" loading="lazy" decoding="async" />
            <img src={`${A}ai-teacher.webp`} width={429} height={480} alt="" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>

      <div className={`cb-bar${ok ? " is-ok" : ""}${full ? " is-full" : ""}`}>
        <div className="cb-dots" aria-hidden="true">
          {CAMP_PARTS.map((p) => <i key={p.id} className={picked.includes(p.id) ? "is-on" : ""}><img src={`/assets/tools/sm/${p.id}.webp`} width={48} height={48} alt="" loading="lazy" decoding="async" /></i>)}
        </div>
        <p className="cb-msg" aria-live="polite"><b>{head}</b><span>{sub}</span></p>
        <p className="cb-total">
          {fee
            ? <>{off ? <small>{PUBLIC_PROMO.percent}% off</small> : null}<b>{formatPKR(fee.activeAmount - off)}</b>{off ? <s>{fee.formattedActive}</s> : fee.isEarlyBird ? <s>{fee.formattedRegular}</s> : null}</>
            : <><small>from</small><b>{formatPKR(Math.min(...CAMP_PARTS.map((p) => campPartPrice(p.id, at))))}</b><small>a course</small></>}
        </p>
        {ok
          ? <Link className="btn btn-lg cb-go" href={`/enroll?course=${CAMP_ID}&parts=${picked.join(",")}${promo ? `&code=${PUBLIC_PROMO.code}` : ""}`}>Enroll now <span aria-hidden="true">→</span></Link>
          : <button type="button" className="btn btn-lg cb-go" aria-disabled="true" onClick={() => { setNudge(true); box.current?.querySelector("li:not(.is-on)")?.scrollIntoView({ block: "center", behavior: "smooth" }); }}>{n === 1 ? "Add 1 more course" : "Choose 2 courses"}</button>}
      </div>
    </div>
  );
}
