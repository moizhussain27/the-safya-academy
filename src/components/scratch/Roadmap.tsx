"use client";

import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MODULES, MONTHS } from "@/lib/scratchProgram";
import { SCRATCH_BATCH_START_LABEL } from "@/lib/courses";
import ModulePreview from "./ModulePreview";

const ease = [0.22, 0.8, 0.24, 1] as const;
const TOTAL = MODULES.length;
const STEPS = TOTAL; // one scroll step per module: M1·1, M1·2, M2·3 …

/**
 * Curriculum roadmap: four month tabs (M1–M4). Each month holds two modules;
 * picking a month shows its modules, and picking a module shows what the
 * child learns, what they build and where they are in the course.
 *
 * "scroll" mode (wide, tall enough screens): the roadmap pins in place and
 * scrolling the page walks through the 8 modules, month by month.
 * "list" mode (phones, short screens): every month is laid out one after
 * another, so scrolling simply reads through them. No tapping needed in either.
 */
export default function Roadmap() {
  const reduce = useReducedMotion();
  const [monthIdx, setMonthIdx] = useState(0);
  const [modIdx, setModIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<"tabs" | "scroll" | "list">("tabs");
  const geo = useRef({ top: 0, travel: 0 });

  /* Decide the layout from the screen size. Scroll mode needs the pinned
     roadmap to fit on screen; if it does not, fall back to the list. */
  const failH = useRef(0);
  const stickyTop = () => {
    const nav = document.querySelector(".sx-subnav");
    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
    return (nav ? nav.getBoundingClientRect().height : 0) + header + 12;
  };
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 921px)");
    const decide = () => {
      if (!wide.matches || (failH.current && window.innerHeight <= failH.current)) setMode("list");
      else { geo.current.top = stickyTop(); setMode("scroll"); }
    };
    decide();
    window.addEventListener("resize", decide);
    return () => window.removeEventListener("resize", decide);
  }, []);
  useEffect(() => {
    if (mode !== "scroll" || !pinRef.current) return;
    if (pinRef.current.offsetHeight + geo.current.top + 12 > window.innerHeight) {
      failH.current = window.innerHeight;
      setMode("list");
    }
  }, [mode]);

  /* Scroll mode: map how far the page has scrolled through the section to a module. */
  useEffect(() => {
    if (mode !== "scroll") return;
    const update = () => {
      const sc = scrollerRef.current, pin = pinRef.current;
      if (!sc || !pin) return;
      const travel = sc.offsetHeight - pin.offsetHeight;
      geo.current.travel = travel;
      const passed = geo.current.top - sc.getBoundingClientRect().top;
      const p = Math.min(0.9999, Math.max(0, passed / travel));
      const step = Math.floor(p * STEPS);
      setMonthIdx(Math.floor(step / 2));
      setModIdx(step % 2);
    };
    // Cheap: two reads and a state update React skips when the step is unchanged.
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [mode]);

  /* In scroll mode a click scrolls the page to that module, so scrolling and clicking agree. */
  const goTo = useCallback((m: number, k: number) => {
    const sc = scrollerRef.current;
    if (mode !== "scroll" || !sc) { setMonthIdx(m); setModIdx(k); return; }
    const step = m * 2 + k;
    const y = window.scrollY + sc.getBoundingClientRect().top - geo.current.top + ((step + 0.5) / STEPS) * geo.current.travel;
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }, [mode, reduce]);

  const month = MONTHS[monthIdx];
  const mod = month.modules[modIdx];
  const progress = Math.round((mod.n / TOTAL) * 100);

  const pickMonth = (i: number) => goTo(i, 0);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? MONTHS.length - 1 : (monthIdx + step + MONTHS.length) % MONTHS.length;
    pickMonth(next);
    tabRefs.current[next]?.focus();
  };

  const fade = reduce
    ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 } };

  return (
    <section className="section sx-curriculum" id="curriculum" aria-labelledby="curriculumTitle">
      <div className="container">
        <div className="section-head reveal">
          <p className="kicker">Curriculum &amp; Learning Roadmap</p>
          <h2 id="curriculumTitle">4 months, 8 modules, one game of their own</h2>
          <p className="section-sub">Two modules each month, from the very first block to a 2D platformer they build themselves. The new batch starts on <b>{SCRATCH_BATCH_START_LABEL}</b>.</p>
        </div>

        {mode === "list" ? <RoadmapList /> : (
        <div ref={scrollerRef} className={`sx-rm-scroller${mode === "scroll" ? " is-scroll" : ""}`}>
        <div className="sx-rm" ref={pinRef} style={mode === "scroll" ? { top: geo.current.top } : undefined}>
          <div className="sx-rm-tabs" role="tablist" aria-label="Course months">
            <span className="sx-rm-rail" aria-hidden="true">
              <motion.span
                className="sx-rm-rail-fill"
                animate={{ scaleX: monthIdx / (MONTHS.length - 1) }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 26 }}
              />
            </span>
            {MONTHS.map((m, i) => {
              const on = i === monthIdx;
              return (
                <button
                  key={m.n}
                  ref={(el) => { tabRefs.current[i] = el; }}
                  type="button"
                  role="tab"
                  id={`rm-tab-${m.n}`}
                  aria-selected={on}
                  aria-controls="rm-panel"
                  tabIndex={on ? 0 : -1}
                  className={`sx-rm-tab${on ? " is-on" : ""}${i < monthIdx ? " is-done" : ""}`}
                  onClick={() => pickMonth(i)}
                  onKeyDown={onTabKey}
                >
                  <span className="sx-rm-dot">
                    <span className="sx-rm-dot-bg" aria-hidden="true" />
                    <b>M{m.n}</b>
                  </span>
                  <span className="sx-rm-tab-text">
                    <small>Month {m.n}</small>
                    <b>{m.theme}</b>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="sx-rm-panel" role="tabpanel" id="rm-panel" aria-labelledby={`rm-tab-${month.n}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={month.n} className="sx-rm-month" {...fade} transition={{ duration: 0.28, ease }}>
                <div className="sx-rm-month-head">
                  <p><b>Month {month.n} of 4</b> · {month.goal}</p>
                </div>
                <div className="sx-rm-mods">
                  {month.modules.map((m, i) => (
                    <button
                      key={m.n}
                      type="button"
                      className={`sx-rm-mod${i === modIdx ? " is-on" : ""}${m.isFinal ? " is-final" : ""}`}
                      aria-pressed={i === modIdx}
                      onClick={() => goTo(monthIdx, i)}
                    >
                      <span className="sx-rm-mod-ico" aria-hidden="true"><svg><use href={`#${m.icon}`} /></svg></span>
                      <span className="sx-rm-mod-text">
                        <small>{m.isFinal ? "Module 8 · Final project" : `Module ${m.n}`}</small>
                        <b>{m.title}</b>
                        <span>{m.topic}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="sx-rm-detail">
              <ModulePreview module={mod} />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={mod.n} className="sx-rm-info" {...fade} transition={{ duration: 0.28, ease }}>
                  <h3>{mod.title}</h3>
                  <p className="sx-rm-lead">{mod.detail}</p>

                  <div className="sx-rm-cols">
                    <div>
                      <h4>What they learn</h4>
                      <ul className="sx-rm-learn">
                        {mod.learn.map((t) => <li key={t}><svg aria-hidden="true"><use href="#i-check" /></svg>{t}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4>What they build</h4>
                      <p className="sx-rm-build"><svg aria-hidden="true"><use href={mod.isFinal ? "#i-trophy" : "#i-gamepad"} /></svg>{mod.build}</p>
                    </div>
                  </div>

                  <div className="sx-rm-progress">
                    <div className="sx-rm-progress-label">
                      <span>Course progress</span>
                      <b>Module {mod.n} of {TOTAL}</b>
                    </div>
                    <div className="sx-rm-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Course progress">
                      <motion.span
                        className="sx-rm-bar-fill"
                        initial={false}
                        animate={{ scaleX: mod.n / TOTAL }}
                        transition={reduce ? { duration: 0 } : { duration: 0.5, ease }}
                      />
                      {MODULES.map((x) => <i key={x.n} className={x.n <= mod.n ? "on" : ""} style={{ left: `${(x.n / TOTAL) * 100}%` }} />)}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          {mode === "scroll" && <p className="sx-rm-hint" aria-hidden="true">Keep scrolling to go through all 8 modules</p>}
        </div>
        {mode === "scroll" && <div aria-hidden="true" style={{ height: `${(STEPS - 1) * 38}vh` }} />}
        </div>
        )}

        <div className="sx-curriculum-cta reveal">
          <p>One registration covers the <b>full 4-month course</b>. Pay monthly or once for all 4 months.</p>
          <Link href="/enroll?course=scratch" className="btn btn-primary">Register Now <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
        </div>
      </div>
    </section>
  );
}

/* Phone / short-screen layout: the whole roadmap as one readable timeline. */
function RoadmapList() {
  const reduce = useReducedMotion();
  const appear = reduce
    ? {}
    : { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.5, ease } };
  return (
    <ol className="sx-tl">
      {MONTHS.map((m) => (
        <motion.li key={m.n} className="sx-tl-month" {...appear}>
          <span className="sx-tl-badge" aria-hidden="true">M{m.n}</span>
          <div className="sx-tl-head">
            <small>Month {m.n} of 4</small>
            <h3>{m.theme}</h3>
            <p>{m.goal}</p>
          </div>
          {m.modules.map((mod) => (
            <article key={mod.n} className={`sx-tl-mod${mod.isFinal ? " is-final" : ""}`}>
              <div className="sx-tl-mod-top">
                <span className="sx-rm-mod-ico" aria-hidden="true"><svg><use href={`#${mod.icon}`} /></svg></span>
                <div>
                  <small>{mod.isFinal ? "Module 8 · Final project" : `Module ${mod.n}`}</small>
                  <h4>{mod.title}</h4>
                </div>
              </div>
              <p className="sx-tl-detail">{mod.detail}</p>
              <ul className="sx-rm-learn">
                {mod.learn.map((t) => <li key={t}><svg aria-hidden="true"><use href="#i-check" /></svg>{t}</li>)}
              </ul>
              <p className="sx-rm-build"><svg aria-hidden="true"><use href={mod.isFinal ? "#i-trophy" : "#i-gamepad"} /></svg>{mod.build}</p>
            </article>
          ))}
        </motion.li>
      ))}
    </ol>
  );
}
