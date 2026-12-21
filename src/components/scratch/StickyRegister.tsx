"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Mobile-only sticky registration bar. Appears once the hero CTAs scroll away and
 * hides again when the fees section or the final CTA (which have their own
 * Register buttons) are on screen, so it never covers a form or button.
 */
export default function StickyRegister({
  title = "Scratch Coding · Ages 7–15",
  note = "4-month live online course · starts 26 Dec",
  href = "/enroll?course=scratch",
}: { title?: string; note?: string; href?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("heroCtas");
    const blockers = ["pricing", "final-cta"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!hero || !("IntersectionObserver" in window)) return;

    let heroVisible = true;
    const blocking = new Set<Element>();
    const update = () => setShow(!heroVisible && blocking.size === 0);

    const heroIo = new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting || e.boundingClientRect.top > 0; update(); });
    heroIo.observe(hero);
    const blockIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? blocking.add(e.target) : blocking.delete(e.target)));
      update();
    }, { threshold: 0.05 });
    blockers.forEach((b) => blockIo.observe(b));
    return () => { heroIo.disconnect(); blockIo.disconnect(); };
  }, []);

  return (
    <div className={`sx-sticky-cta${show ? " is-visible" : ""}`} aria-hidden={!show}>
      <div>
        <b>{title}</b>
        <small>{note}</small>
      </div>
      <Link href={href} className="btn btn-accent" tabIndex={show ? 0 : -1}>Register Now</Link>
    </div>
  );
}
