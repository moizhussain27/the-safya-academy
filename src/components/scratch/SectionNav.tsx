"use client";

import { useEffect, useRef, useState } from "react";

const SCRATCH_LINKS = [
  { id: "curriculum", label: "Curriculum" },
  { id: "projects", label: "Projects" },
  { id: "live-classes", label: "Live Classes" },
  { id: "confidence", label: "Confidence" },
  { id: "certificate", label: "Certificate" },
  { id: "pricing", label: "Fees & Schedule" },
  { id: "faqs", label: "FAQs" },
];

/** Sticky in-page navigation with scroll-spy. Register stays one tap away. */
export default function SectionNav({ links = SCRATCH_LINKS, label = "Scratch course sections" }: { links?: { id: string; label: string }[]; label?: string }) {
  const [active, setActive] = useState<string>("");
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!("IntersectionObserver" in window) || !sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [links]);

  // Keep the active pill visible in the horizontally-scrolling list on small screens.
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !el || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: el.offsetLeft - 12, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="sx-subnav" aria-label={label}>
      <div className="container sx-subnav-inner">
        <ul ref={listRef}>
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} data-id={l.id} className={active === l.id ? "is-active" : undefined} aria-current={active === l.id ? "true" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
