"use client";
import { useEffect, useRef, useState } from "react";
import { PLAN, PLAN_MODULES } from "@/lib/tenMonthPlan";
import Seal from "@/components/home/Seal";

/** The 10-month roadmap, always one click away on the premium enroll page:
    a strip of the 10 months in the hero, a floating button once the strip is
    scrolled away, and a full month-by-month view in a dialog. */
export default function RoadmapPeek() {
  const dlg = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAway(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show = (n?: number) => {
    const d = dlg.current;
    if (!d) return;
    d.showModal();
    setOpen(true);
    const target = n ? d.querySelector<HTMLElement>(`#rmp-m${n}`) : null;
    const body = d.querySelector<HTMLElement>(".rmp-body");
    if (body) body.scrollTop = target ? target.offsetTop - 12 : 0;
  };

  return (
    <>
      <div className="rmp-strip" ref={strip}>
        <div className="rmp-strip-head">
          <p><b>The <span className="nw">10-month</span> roadmap</b> 100+ projects · {PLAN_MODULES} modules · tap a month</p>
          <button type="button" className="rmp-open" onClick={() => show()}>See every month →</button>
        </div>
        <div className="rmp-phases">
          <button type="button" className="rmp-ph is-scratch" onClick={() => show(1)}>
            <img src="/assets/tools/sm/scratch.webp" alt="" width={40} height={40} />
            <span><small>Months 1–4</small>Scratch coding</span>
          </button>
          <button type="button" className="rmp-ph is-roblox" onClick={() => show(5)}>
            <img src="/assets/tools/sm/roblox.webp" alt="" width={40} height={40} />
            <span><small>Months 5–10</small>Roblox game development</span>
          </button>
        </div>
        <ol className="rmp-track">
          {PLAN.map((m) => (
            <li key={m.n} className={`is-${m.tool}`}>
              <button type="button" onClick={() => show(m.n)} aria-label={`Month ${m.n}: ${m.title}`}>{m.n}</button>
            </li>
          ))}
          <li className="rmp-end"><Seal id="rmp-seal" /></li>
        </ol>
      </div>

      <button type="button" className={`rmp-fab${away && !open ? " is-on" : ""}`} onClick={() => show()} aria-hidden={!away || open} tabIndex={away && !open ? 0 : -1}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z M9 4v14 M15 6v14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
        10-month roadmap
      </button>

      <dialog ref={dlg} className="rmp-dlg" aria-labelledby="rmpTitle" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === e.currentTarget) dlg.current?.close(); }}>
        <div className="rmp-card">
          <header>
            <div>
              <p className="rmp-tag">Certified Game Developer · TSACGD</p>
              <h2 id="rmpTitle">The <span style={{ whiteSpace: "nowrap" }}>10-month</span> roadmap</h2>
            </div>
            <button type="button" className="rmp-x" onClick={() => dlg.current?.close()} aria-label="Close the roadmap">×</button>
          </header>
          <div className="rmp-body">
            {PLAN.map((m) => (
              <article key={m.n} id={`rmp-m${m.n}`} className={`rmp-m is-${m.tool}`}>
                <p className="rmp-n"><b>{m.n}</b><span>Month</span></p>
                <div>
                  <p className="rmp-tool">{m.tool === "scratch" ? "Scratch" : "Roblox Studio + Lua"}</p>
                  <h3>{m.title}</h3>
                  <p className="rmp-learn">{m.learn}</p>
                  <ul>{m.build.map((b) => <li key={b}>{b}</li>)}</ul>
                  <p className="rmp-extra"><b>Only in this plan:</b> {m.extra}</p>
                  {m.check ? <p className="rmp-check">Certificate check: {m.check}</p> : null}
                </div>
              </article>
            ))}
          </div>
          <footer><button type="button" className="btn btn-lg rmp-go" onClick={() => { dlg.current?.close(); document.querySelector(".er-card, form")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>Continue enrollment</button></footer>
        </div>
      </dialog>
    </>
  );
}
