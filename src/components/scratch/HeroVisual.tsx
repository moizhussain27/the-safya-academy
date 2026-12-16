"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// three.js is only downloaded on capable desktop screens, after the page is interactive.
const HeroBlocks3D = dynamic(() => import("./HeroBlocks3D"), { ssr: false });

function canUse3D(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 921px) and (hover: hover) and (pointer: fine)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function HeroVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const [show3D, setShow3D] = useState(false);
  const [inView, setInView] = useState(true);
  const [score, setScore] = useState(0);

  // Decide on 3D once the browser is idle, so it never competes with the CTAs.
  useEffect(() => {
    if (!canUse3D()) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number; cancelIdleCallback?: (id: number) => void };
    const id = w.requestIdleCallback ? w.requestIdleCallback(() => setShow3D(true)) : window.setTimeout(() => setShow3D(true), 900);
    return () => { if (w.cancelIdleCallback) w.cancelIdleCallback(id); else window.clearTimeout(id); };
  }, []);

  // Pause the 3D render loop when the hero scrolls out of view.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Subtle editor tilt on fine pointers (ported from scratch-page.js).
  useEffect(() => {
    const wrap = wrapRef.current;
    const editor = editorRef.current;
    if (!wrap || !editor) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const move = (e: MouseEvent) => {
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        editor.style.transform = `rotateY(${(-7 + x * 8).toFixed(2)}deg) rotateX(${(4 - y * 6).toFixed(2)}deg)`;
      });
    };
    const leave = () => { editor.style.transform = ""; };
    wrap.addEventListener("mousemove", move);
    wrap.addEventListener("mouseleave", leave);
    return () => { wrap.removeEventListener("mousemove", move); wrap.removeEventListener("mouseleave", leave); cancelAnimationFrame(raf); };
  }, []);

  // Score ticks each time Pip reaches the star.
  const onStarAnim = () => {
    window.setTimeout(() => setScore((s) => (s >= 99 ? 1 : s + 1)), 1550);
  };

  return (
    <div className="hero-visual sx-hero-visual" ref={wrapRef} aria-hidden="true">
      <div className="sx-hero-3d">{show3D ? <HeroBlocks3D active={inView} /> : null}</div>

      <div className="editor tilt" ref={editorRef}>
        <div className="editor-bar">
          <span className="dots"><i></i><i></i><i></i></span>
          <span className="editor-title">my-first-game.sb3</span>
          <span className="editor-run"><svg><use href="#i-flag" /></svg><svg><use href="#i-stop" /></svg></span>
        </div>
        <div className="editor-body">
          <div className="palette">
            {["#4C97FF", "#9966FF", "#CF63CF", "#FFBF00", "#FFAB19", "#5CB1D6", "#59C059", "#FF8C1A"].map((c) => (
              <span key={c} style={{ "--c": c } as React.CSSProperties}></span>
            ))}
          </div>
          <div className="script-area">
            <div className="script">
              <div className="blk hat events">when <svg className="flag-ico"><use href="#i-flag" /></svg> clicked</div>
              <div className="blk vars">set <span className="pill drop">score</span> to <span className="pill">0</span></div>
              <div className="cblk control">
                <div className="c-top">forever</div>
                <div className="c-inner">
                  <div className="blk motion">move <span className="pill">10</span> steps</div>
                  <div className="blk motion">if on edge, bounce</div>
                  <div className="cblk control nested">
                    <div className="c-top">if <span className="pill hex sensing">touching <b>Star</b>?</span> then</div>
                    <div className="c-inner">
                      <div className="blk vars snap-in">change <span className="pill drop">score</span> by <span className="pill">1</span></div>
                    </div>
                    <div className="c-bottom"></div>
                  </div>
                </div>
                <div className="c-bottom"></div>
              </div>
            </div>
          </div>
          <div className="stage hero-stage">
            <div className="stage-screen">
              <div className="score-chip">score <b>{score}</b></div>
              <svg className="stage-svg" viewBox="0 0 240 180">
                <rect width="240" height="180" fill="#DCEBFF" />
                <circle cx="204" cy="34" r="15" fill="#FFE29A" />
                <g className="cloud c1"><ellipse cx="96" cy="44" rx="22" ry="9" fill="#fff" /><ellipse cx="108" cy="38" rx="13" ry="10" fill="#fff" /></g>
                <rect y="136" width="240" height="44" fill="#7FCB7A" />
                <rect y="136" width="240" height="6" fill="#5DB35A" />
                <g className="hero-star" onAnimationStart={onStarAnim} onAnimationIteration={onStarAnim}>
                  <use href="#i-star-fill" x="150" y="92" width="32" height="32" />
                </g>
                <g className="hero-pip"><use href="#pip" x="8" y="82" width="46" height="55" /></g>
              </svg>
            </div>
            <div className="sprite-pane">
              <span className="sp-label">Sprites</span>
              <div className="sp-list">
                <span className="sp active"><svg><use href="#pip" /></svg><small>Pip</small></span>
                <span className="sp"><svg><use href="#i-star-fill" /></svg><small>Star</small></span>
                <span className="sp add"><svg><use href="#i-plus" /></svg></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="float-card fc-1 sx-live-card">
        <span className="sx-live-dot" />
        <span><b>Live class</b><small>Sat &amp; Sun · 1 hour</small></span>
      </div>
      <div className="float-card fc-2">
        <span className="fc-ico orange"><svg><use href="#i-star-fill" /></svg></span>
        <span><b>50–70 projects</b><small>Games, stories &amp; apps</small></span>
      </div>
    </div>
  );
}
