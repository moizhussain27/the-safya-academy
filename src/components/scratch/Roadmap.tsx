"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { STAGES, type Stage } from "@/lib/scratchProgram";
import ModulePreview from "./ModulePreview";

const ease = [0.22, 0.8, 0.24, 1] as const;

/** 8-month duration bar: Stage 1 in months 1–4, Stage 2 in months 5–8. */
function DurationBar() {
  const reduce = useReducedMotion();
  return (
    <div className="sx-duration" role="img" aria-label="Course timeline: 8 months. Months 1 to 4 are Stage 1, Scratch Fundamentals. Months 5 to 8 are Stage 2, Advanced Scratch Development.">
      <div className="sx-duration-track">
        {Array.from({ length: 8 }, (_, i) => {
          const optional = i >= 4;
          return (
            <motion.span
              key={i}
              className={`sx-month${optional ? " is-optional" : ""}`}
              initial={reduce ? false : { opacity: 0, scaleY: 0.4 }}
              whileInView={{ opacity: 1, scaleY: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.45, delay: i * 0.07, ease }}
            >
              <small>M{i + 1}</small>
            </motion.span>
          );
        })}
      </div>
      <div className="sx-duration-legend">
        <div className="sx-dl sx-dl-1">
          <span className="sx-dl-swatch" />
          <span><b>Months 1–4 · Stage 1</b><small>Scratch Fundamentals</small></span>
        </div>
        <div className="sx-dl sx-dl-2">
          <span className="sx-dl-swatch" />
          <span><b>Months 5–8 · Stage 2</b><small>Advanced Scratch Development</small></span>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive stage: the module list on the right drives a sticky preview on the left.
 * Scrolling activates each module in turn; tapping a module also selects it.
 */
function StagePanel({ stage }: { stage: Stage }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const n = stage.modules.length;

  useEffect(() => {
    const els = itemRefs.current.filter(Boolean) as HTMLLIElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-46% 0px -46% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const [from, to] = stage.journey.split(" → ");

  return (
    <motion.article
      className={`sx-stage sx-stage-${stage.number}`}
      aria-labelledby={`stage-${stage.number}-title`}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, ease }}
    >
      <header className="sx-stage-head">
        <div className="sx-stage-tags">
          <span className="sx-stage-badge">Stage {stage.number}</span>
          <span className={`sx-stage-status${stage.optional ? " is-optional" : ""}`}>
            {stage.optional ? <svg><use href="#i-lock-open" /></svg> : <svg><use href="#i-check" /></svg>}
            {stage.status}
          </span>
        </div>
        <h3 id={`stage-${stage.number}-title`}>{stage.name}</h3>
        <p className="sx-stage-meta">
          <span><svg><use href="#i-hourglass" /></svg>{stage.months} · Months {stage.monthRange[0]}–{stage.monthRange[1]}</span>
          <span className="sx-journey"><span>{from}</span><svg aria-hidden="true"><use href="#i-arrow" /></svg><span>{to}</span></span>
        </p>
        <p className="sx-stage-summary">{stage.summary}</p>
      </header>

      <div className="sx-stage-body">
        <div className="sx-stage-sticky">
          <ModulePreview stage={stage} index={active} />
        </div>

        <ol className="sx-path">
          <span className="sx-path-line" aria-hidden="true">
            <motion.span
              className="sx-path-fill"
              animate={{ scaleY: (active + 1) / n }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 24 }}
            />
          </span>
          {stage.modules.map((m, i) => {
            const state = i === active ? " is-active" : i < active ? " is-done" : "";
            return (
              <li
                key={m.title}
                data-i={i}
                ref={(el) => { itemRefs.current[i] = el; }}
                className={`sx-node${m.isFinal ? " is-final" : ""}${state}`}
              >
                <button type="button" className="sx-node-btn" aria-expanded={i === active} onClick={() => setActive(i)}>
                  <span className="sx-node-dot" aria-hidden="true">
                    {m.isFinal ? <svg><use href="#i-trophy" /></svg> : i < active ? <svg><use href="#i-check" /></svg> : String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="sx-node-card">
                    <span className="sx-node-ico" aria-hidden="true"><svg><use href={`#${m.icon}`} /></svg></span>
                    <span className="sx-node-text">
                      {m.isFinal ? <small>Final project · Stage {stage.number}</small> : <small>Module {i + 1}</small>}
                      <b>{m.isFinal ? m.title.replace(/^Final Project:\s*/, "") : m.title}</b>
                      <span className="sx-node-detail">{m.detail}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </motion.article>
  );
}

export default function Roadmap() {
  const [s1, s2] = STAGES;
  return (
    <section className="section sx-curriculum" id="curriculum" aria-labelledby="curriculumTitle">
      <div className="container">
        <div className="section-head reveal">
          <p className="kicker">Curriculum &amp; Learning Roadmap</p>
          <h2 id="curriculumTitle">An 8-month journey in two stages</h2>
          <p className="section-sub">Four months of <b>Scratch Fundamentals</b>, then four months of <b>Advanced Scratch Development</b>, all in one program.</p>
        </div>

        <DurationBar />

        <div className="sx-stages">
          <StagePanel stage={s1} />

          <div className="sx-fork" role="note" aria-label="Halfway milestone">
            <div className="sx-fork-line" aria-hidden="true" />
            <div className="sx-fork-card">
              <p className="sx-fork-title">End of month 4: <b>halfway milestone</b></p>
              <div className="sx-fork-options">
                <div className="sx-fork-opt is-done">
                  <svg aria-hidden="true"><use href="#i-check" /></svg>
                  <span><b>Stage 1 complete</b><small>Your child has built and presented their own 2D adventure game.</small></span>
                </div>
                <div className="sx-fork-or" aria-hidden="true">then</div>
                <div className="sx-fork-opt is-more">
                  <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                  <span><b>Stage 2 begins</b><small>Bigger games, multiple levels and smarter logic.</small></span>
                </div>
              </div>
            </div>
          </div>

          <StagePanel stage={s2} />
        </div>

        <div className="sx-curriculum-cta reveal">
          <p>One registration covers the <b>full 8-month program</b>. Pay monthly or once for all 8 months.</p>
          <Link href="/enroll?course=scratch" className="btn btn-primary">Register Now <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
        </div>
      </div>
    </section>
  );
}
