"use client";

import { useRef } from "react";

/* Big outlined footer wordmark. On hover, a soft spotlight follows the cursor
   and fills the letters under it. */
export default function FooterMark() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const t = (el.firstElementChild as HTMLElement | null) ?? el;
    const r = t.getBoundingClientRect();
    // The text is stretched with scaleY, so map the cursor back to unscaled space.
    const sy = t.offsetHeight ? r.height / t.offsetHeight : 1;
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${(e.clientY - r.top) / sy}px`);
  };
  return (
    <div className="f-mark" aria-hidden="true" ref={ref} onPointerMove={move} onPointerEnter={move}>
      <span>The Safya Academy</span>
    </div>
  );
}
