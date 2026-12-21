"use client";

import { useEffect } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Drives the New courses scene: each screen opens in a circle over the last one as the page scrolls.
    Without JavaScript, or with reduced motion, the screens simply sit one under another. */
export default function NcScroll() {
  useEffect(() => {
    const el = document.getElementById("new-courses");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panels = Array.from(el.querySelectorAll<HTMLElement>(".ncx-p"));
    const tabs = Array.from(el.querySelectorAll<HTMLElement>(".ncx-tabs li"));
    el.classList.add("is-live");
    let raf = 0;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // in screen heights: the first screen holds for 0.35, each change takes 0.75, then holds for 0.3
      const s = -r.top / window.innerHeight;
      const open = panels.map((_, i) => (i === 0 ? 1 : clamp((s - 0.35 - (i - 1) * 1.05) / 0.75)));
      panels.forEach((pn, i) => {
        pn.style.setProperty("--r", open[i].toFixed(4));
        // the text of the screen that is leaving is gone before the text of the next one comes in
        pn.style.setProperty("--in", (i === 0 ? 1 : clamp((open[i] - 0.45) / 0.55)).toFixed(4));
        pn.style.setProperty("--out", clamp((open[i + 1] ?? 0) / 0.4).toFixed(4));
      });
      tabs.forEach((tb, i) => {
        const fill = i === 0 ? clamp(1 - (open[1] ?? 0)) : clamp(open[i] - (open[i + 1] ?? 0));
        tb.classList.toggle("is-on", fill > 0.5);
        tb.style.setProperty("--f", (i === 0 ? 1 : open[i]).toFixed(4));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      el.classList.remove("is-live");
    };
  }, []);
  return null;
}
