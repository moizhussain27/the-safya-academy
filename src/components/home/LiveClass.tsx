"use client";

import { useEffect, useRef, useState } from "react";
import "./live.css";

const STEPS = [
  { title: "The teacher explains it live", text: "Never a recording. Your child can stop the class and ask.", who: "child", say: "What does “if” do?", reply: "It runs the next line only when something is true." },
  { title: "Your child writes the code", text: "On their own computer, in every class.", who: "child", say: "I’ll add one coin each time the player touches it.", reply: "" },
  { title: "A mistake? Fixed together", text: "Your child shares their screen. The teacher sees the problem and helps them fix it.", who: "teacher", say: "Look at the end of line 4. What is missing?", reply: "" },
  { title: "It works, and they know why", text: "They leave the class with something they built and can explain.", who: "child", say: "It needed a colon. Now it counts the coins!", reply: "" },
] as const;

/** One mistake, from the question to the working game, inside a class window. Plays once when seen;
    pointing at a step (or tapping it) shows that step and stops the autoplay. */
export default function LiveClass() {
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setAuto(true); io.disconnect(); } }, { threshold: 0.5 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || on === STEPS.length - 1) return;
    const t = window.setTimeout(() => setOn(on + 1), 4600);
    return () => window.clearTimeout(t);
  }, [auto, on]);

  const s = STEPS[on];
  return (
    <div className="lc" ref={box}>
      <ol className="lc-steps">
        {STEPS.map((x, i) => (
          <li key={x.title}>
            <button type="button" aria-pressed={i === on} onClick={() => { setAuto(false); setOn(i); }} onPointerEnter={(e) => { if (e.pointerType === "mouse") { setAuto(false); setOn(i); } }} onFocus={() => { setAuto(false); setOn(i); }}>
              <b>{x.title}</b><span>{x.text}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className={`lc-win at-${on}`} role="img" aria-label={`Example of a live Python class. ${s.title}. ${s.say}`}>
        <div className="lc-bar"><b>Live</b><span>Python class</span><i>Example</i></div>
        <div className="lc-body">
          <div className="lc-code">
            <p>coins.py</p>
            <ol>
              <li><code>coins = <em>0</em></code></li>
              <li><code> </code></li>
              <li><code><strong>while</strong> playing:</code></li>
              <li className={on === 2 ? "is-bad" : on === 3 ? "is-good" : undefined}>{on > 0 ? <code key={on === 1 ? "new" : "old"} className={on === 1 ? "is-new" : undefined}>{"    "}<strong>if</strong> player.touches(coin){on === 3 ? <mark>:</mark> : null}</code> : <code> </code>}</li>
              <li>{on > 0 ? <code key={on === 1 ? "new" : "old"} className={on === 1 ? "is-new is-late" : undefined}>{"        "}coins = coins + <em>1</em></code> : <code> </code>}</li>
            </ol>
            <p className="lc-out">{on === 2 ? <span>Line 4. SyntaxError: expected &apos;:&apos;</span> : on === 3 ? "Running. No errors." : "Not running yet"}</p>
          </div>
          <div className="lc-game">
            <img className="lc-world" src="/assets/camp/world-python.svg" alt="" loading="lazy" />
            <img className="lc-hero" src="/assets/camp/sheru-python-run.webp" alt="" loading="lazy" />
            <i className="lc-coin" />
            <p>{on === 3 ? <>Coins: <b>1</b></> : on === 2 ? "Stopped" : "Coins: 0"}</p>
          </div>
          <div className={`lc-face${s.who === "teacher" || s.reply ? " is-talking" : ""}`}><img src="/assets/logo-mark.webp" alt="" loading="lazy" /><span>Teacher</span></div>
          <div className={`lc-face is-kid${s.who === "child" ? " is-talking" : ""}`}><img src="/assets/home/hero-laptop-mobile-900.webp" alt="" loading="lazy" /><span>Your child</span></div>
        </div>
        <div className="lc-say" key={on}>
          <p><b>{s.who === "child" ? "Your child" : "Teacher"}</b> {s.say}</p>
          {s.reply ? <p><b>Teacher</b> {s.reply}</p> : null}
        </div>
      </div>
    </div>
  );
}
