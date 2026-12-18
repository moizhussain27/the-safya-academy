"use client";

import { useEffect, useRef } from "react";

/* Big footer wordmark with a "text scatter" effect: letters near the pointer
   get pushed away (harder when the pointer moves fast), tilt a little, then
   spring back into place. Built with a tiny spring loop on transforms, no
   extra libraries. Skipped entirely for reduced-motion users. */
// Two lines on small screens (see .fm-line in globals.css).
const LINES = ["The Safya", "Academy"];

const RADIUS = 1.3;       // reach, in letter heights
const PUSH = 1.6;         // base push per move
const SPEED_GAIN = 0.09;  // extra push from pointer speed
const MAX_KICK = 16;      // cap on a single impulse (px per frame)
const STIFF = 0.06;       // spring pull back home
const DAMP = 0.86;        // velocity kept each frame (lower = settles sooner)
const SPIN = 0.7;         // how much letters tilt

type P = { x: number; y: number; r: number; vx: number; vy: number; vr: number; cx: number; cy: number };

export default function FooterMark() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current, text = textRef.current;
    if (!wrap || !text) return;

    // Fit the line to the available width.
    const fit = () => {
      text.style.fontSize = "";
      const cs = getComputedStyle(wrap);
      const avail = wrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const w = text.scrollWidth;
      if (w && avail) text.style.fontSize = `${parseFloat(getComputedStyle(text).fontSize) * (avail / w)}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => ro.disconnect();

    const els = Array.from(text.querySelectorAll<HTMLElement>(".fm-ch"));
    const ps: P[] = els.map(() => ({ x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, cx: 0, cy: 0 }));
    let h = 1, raf = 0, last: { x: number; y: number; t: number } | null = null;

    // Rest positions of each letter (current offset taken off).
    const measure = () => {
      els.forEach((el, i) => {
        const b = el.getBoundingClientRect();
        ps[i].cx = b.left + b.width / 2 - ps[i].x;
        ps[i].cy = b.top + b.height / 2 - ps[i].y;
        h = b.height || h;
      });
    };

    const tick = () => {
      let moving = false;
      els.forEach((el, i) => {
        const p = ps[i];
        p.vx = (p.vx - p.x * STIFF) * DAMP;
        p.vy = (p.vy - p.y * STIFF) * DAMP;
        p.vr = (p.vr - p.r * STIFF) * DAMP;
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        if (Math.abs(p.x) + Math.abs(p.y) + Math.abs(p.r) + Math.abs(p.vx) + Math.abs(p.vy) > 0.05) moving = true;
        else { p.x = p.y = p.r = p.vx = p.vy = p.vr = 0; }
        el.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) rotate(${p.r.toFixed(2)}deg)`;
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const kick = (x: number, y: number, speed: number) => {
      const reach = h * RADIUS;
      ps.forEach((p, i) => {
        const dx = p.cx + p.x - x, dy = p.cy + p.y - y;
        const d = Math.hypot(dx, dy);
        if (d > reach) return;
        const f = (1 - d / reach) ** 2;
        const k = Math.min(MAX_KICK, (PUSH + speed * SPEED_GAIN) * f * (h / 60));
        const nx = d ? dx / d : 0, ny = d ? dy / d : -1;
        p.vx += nx * k;
        p.vy += ny * k;
        p.vr += (nx >= 0 ? 1 : -1) * k * SPIN * (i % 2 ? 1 : 0.7);
      });
      start();
    };

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      let speed = 0;
      if (last) {
        const dt = Math.max(1, now - last.t);
        speed = Math.min(60, (Math.hypot(e.clientX - last.x, e.clientY - last.y) / dt) * 16);
      } else {
        measure(); // first move since entering: get fresh rest positions
      }
      last = { x: e.clientX, y: e.clientY, t: now };
      kick(e.clientX, e.clientY, speed);
    };
    // A tap (touch) gives a small burst around the finger.
    const onDown = (e: PointerEvent) => { measure(); kick(e.clientX, e.clientY, 60); };
    const onLeave = () => { last = null; };

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onLeave, { passive: true });
    window.addEventListener("resize", onLeave);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onLeave);
      window.removeEventListener("resize", onLeave);
    };
  }, []);

  return (
    <div className="f-mark" ref={wrapRef} aria-hidden="true">
      <span className="fm-text" ref={textRef}>
        {LINES.map((line, li) => (
          <span key={li} className="fm-line">
            {li > 0 ? <span className="fm-sp fm-gap" /> : null}
            {line.split("").map((c, i) =>
              c === " " ? <span key={i} className="fm-sp" /> : <span key={i} className="fm-ch">{c}</span>
            )}
          </span>
        ))}
      </span>
    </div>
  );
}
