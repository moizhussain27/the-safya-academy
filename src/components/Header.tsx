"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type NavKey = "home" | "camp" | "courses" | "about" | "contact" | "enroll";

export interface HeaderCta {
  label: string;
  href: string;
  variant?: "primary" | "accent";
}

const NAV: { key: NavKey; label: string; href: string }[] = [
  { key: "home", label: "Home", href: "/" },
  { key: "camp", label: "Winter Camp", href: "/courses/game-dev-camp" },
  { key: "courses", label: "Our Courses", href: "/courses" },
  { key: "about", label: "About Us", href: "/about" },
  { key: "contact", label: "Contact", href: "/contact" },
];

export default function Header({
  active,
  cta = { label: "Enroll Now", href: "/enroll" },
}: {
  active?: NavKey;
  cta?: HeaderCta;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    /* Hide the navbar while scrolling down, bring it back on any scroll up. */
    let lastY = window.scrollY;
    let jumpUntil = 0;
    const onJump = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a");
      if (a && a.hash && a.pathname === location.pathname && a.closest(".hm")) jumpUntil = Date.now() + 1500;
    };
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Date.now() < jumpUntil) setHidden(y >= 120);
      else if (y < 120) setHidden(false);
      else if (y > lastY + 6) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      if (Math.abs(y - lastY) > 6) lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onJump);
    return () => { window.removeEventListener("scroll", onScroll); document.removeEventListener("click", onJump); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("nav-hidden", hidden && !open);
  }, [hidden, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (navRef.current?.contains(t) || toggleRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${hidden && !open ? " is-hidden" : ""}`} id="siteHeader">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="The Safya Academy — Home">
          <span className="brand-badge" aria-hidden="true">
            <img src="/assets/logo-mark.webp" width={44} height={44} alt="" />
          </span>
          <span className="brand-text"><b>THE SAFYA</b><small>ACADEMY</small></span>
        </Link>

        <nav className={`main-nav${open ? " open" : ""}`} id="mainNav" aria-label="Main" ref={navRef}>
          <ul>
            {NAV.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={[active === item.key && "active", item.key === "camp" && "is-camp"].filter(Boolean).join(" ") || undefined}
                  aria-current={active === item.key ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={cta.href}
            className={`btn ${cta.variant === "accent" ? "btn-accent" : "btn-primary"} btn-sm nav-cta`}
            aria-current={active === "enroll" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {cta.label}
          </Link>
        </nav>

        <button
          ref={toggleRef}
          className="nav-toggle"
          id="navToggle"
          aria-expanded={open}
          aria-controls="mainNav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
