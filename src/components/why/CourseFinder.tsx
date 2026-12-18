"use client";

import Link from "next/link";
import { useState } from "react";

type Pick = "new" | "ready" | "both" | null;

const OPTIONS: { id: Exclude<Pick, null>; label: string; sub: string }[] = [
  { id: "new", label: "Still finding their way around a computer", sub: "Slow typing, unsure about files, Word or Excel" },
  { id: "ready", label: "Comfortable with a computer and loves games", sub: "Ready to make things, not just use them" },
  { id: "both", label: "I want them to have both", sub: "Everyday skills first, then creating" },
];

const RESULT: Record<Exclude<Pick, null>, { tone: string; title: string; text: string; href: string; cta: string }> = {
  new: {
    tone: "cb",
    title: "Start with Computer Basics",
    text: "Two months of live classes on Tuesday and Thursday: typing, MS Word, MS Excel and Canva. The everyday skills that make school work and every later course easier.",
    href: "/courses/computer-basics",
    cta: "Explore Computer Basics",
  },
  ready: {
    tone: "sc",
    title: "Go straight to Scratch Programming",
    text: "Four months of live classes on Saturday and Sunday for ages 7–15, ending with their own 2D platformer game.",
    href: "/courses/scratch",
    cta: "Discover Scratch Programming",
  },
  both: {
    tone: "both",
    title: "Computer Basics first, then Scratch",
    text: "Computer Basics builds the confidence; Scratch turns it into creating. They run on different days (Tue & Thu, Sat & Sun), so each one can be started on its own.",
    href: "/courses",
    cta: "See both courses",
  },
};

export default function CourseFinder() {
  const [pick, setPick] = useState<Pick>(null);
  const r = pick ? RESULT[pick] : null;
  return (
    <div className="wc-finder">
      <p className="wc-finder-q" id="finderQ">Right now, your child is…</p>
      <div className="wc-finder-opts" role="radiogroup" aria-labelledby="finderQ">
        {OPTIONS.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={pick === o.id} className={pick === o.id ? "is-on" : undefined} onClick={() => setPick(o.id)}>
            <b>{o.label}</b>
            <small>{o.sub}</small>
          </button>
        ))}
      </div>
      <div className={`wc-finder-out${r ? " is-" + r.tone : ""}`} aria-live="polite">
        {r ? (
          <>
            <p className="wc-finder-k">Our suggestion</p>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
            <div className="wc-finder-ctas">
              <Link href={r.href} className="btn btn-primary">{r.cta} <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
              <Link href="/enroll" className="wc-textlink">or enroll now</Link>
            </div>
          </>
        ) : (
          <p className="wc-finder-empty">Pick the line that sounds most like your child and we&apos;ll suggest where to start.</p>
        )}
      </div>
    </div>
  );
}
