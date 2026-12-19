"use client";

/* =========================================================
   Early Bird popup. Shown at most once per browser session,
   only while the offer is active, never on the enrol page.
   It opens after the visitor has spent a little time on the
   site (or scrolled through a good part of a page), so it
   never greets them the moment they land.
   ========================================================= */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import PromoTicket from "@/components/PromoTicket";
import { waLink } from "@/lib/config";
import { isPromoLive, promoDiscount, promoLink, PUBLIC_PROMO } from "@/lib/promo";
import {
  EARLY_BIRD_LABEL, SCRATCH_BATCH_START_LABEL, formatPKR, getCourse, getEarlyBirdDaysRemaining, getPlanPricing, isEarlyBirdActive,
} from "@/lib/courses";

const SEEN_KEY = "safya-eb-popup-seen";
const DELAY_MS = 9000;
// While the 7K code works, the popup shows that offer instead, and sooner.
const PROMO_SEEN_KEY = "safya-7k-popup-seen";
const PROMO_DELAY_MS = 2500;
const SCROLL_SHARE = 0.4;
const EXIT_MS = 240;

type Phase = "hidden" | "open" | "closing";

function daysText(days: number) {
  if (days <= 0) return "Last day today";
  if (days === 1) return "1 day left";
  return `${days} days left`;
}

export default function EarlyBirdPopup() {
  const pathname = usePathname() || "/";
  const [phase, setPhase] = useState<Phase>("hidden");
  const closeRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const courseId = pathname.startsWith("/courses/computer-basics") ? "computer-basics" : "scratch";
  const suppressed = pathname.startsWith("/enroll");

  /* Decide when to open: once per session, after a delay or a good scroll. */
  useEffect(() => {
    if (suppressed || phase !== "hidden") return;
    const promoLive = isPromoLive();
    if (!promoLive && !isEarlyBirdActive(new Date())) return;
    const seenKey = promoLive ? PROMO_SEEN_KEY : SEEN_KEY;
    try {
      if (sessionStorage.getItem(seenKey)) return;
    } catch {
      return;
    }

    let done = false;
    const open = () => {
      if (done) return;
      done = true;
      cleanup();
      try { sessionStorage.setItem(seenKey, "1"); } catch { /* private mode */ }
      lastFocus.current = document.activeElement as HTMLElement | null;
      setPhase("open");
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= SCROLL_SHARE) open();
    };
    const timer = window.setTimeout(open, promoLive ? PROMO_DELAY_MS : DELAY_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, [pathname, suppressed, phase]);

  const close = useCallback(() => {
    setPhase((p) => (p === "open" ? "closing" : p));
  }, []);

  /* Exit animation, then unmount and give focus back. */
  useEffect(() => {
    if (phase !== "closing") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => {
      setPhase("hidden");
      lastFocus.current?.focus?.({ preventScroll: true });
    }, reduce ? 0 : EXIT_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  /* While open: lock page scroll, close on Esc, keep Tab inside the dialog. */
  useEffect(() => {
    if (phase !== "open") return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (scrollbar > 0) html.style.paddingRight = scrollbar + "px";
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab" || !cardRef.current) return;
      const f = cardRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
      html.style.paddingRight = "";
    };
  }, [phase, close]);

  /* Leaving the page by a link inside the popup closes it straight away. */
  useEffect(() => { setPhase((p) => (p === "hidden" ? p : "hidden")); }, [pathname]);

  if (phase === "hidden") return null;

  const now = new Date();
  const course = getCourse(courseId);
  const once = getPlanPricing(courseId, "onetime", now);
  const monthly = getPlanPricing(courseId, "monthly", now);
  if (!course || !once || !monthly) return null;
  const isScratch = courseId === "scratch";
  const days = getEarlyBirdDaysRemaining(now);

  if (isPromoLive(now.getTime())) {
    return (
      <div className={`ebp is-promo${phase === "closing" ? " is-closing" : ""}`} onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div className="pk-dialog" ref={cardRef} role="dialog" aria-modal="true" aria-label="7,000 followers gift: 70% off the first month">
          <button ref={closeRef} type="button" className="pk-x" onClick={close} aria-label="Close offer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <PromoTicket
            courseName={course.shortName} was={monthly.formattedActive}
            now={formatPKR(monthly.activeAmount - promoDiscount(PUBLIC_PROMO, "monthly", monthly.activeAmount))}
            href={promoLink(courseId)} onApply={close} onEnd={close}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`ebp${phase === "closing" ? " is-closing" : ""}`} onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="ebp-card" ref={cardRef} role="dialog" aria-modal="true" aria-labelledby="ebpTitle" aria-describedby="ebpDesc">
        <button ref={closeRef} type="button" className="ebp-close" onClick={close} aria-label="Close offer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        <div className="ebp-top">
          <p className="ebp-tag"><span className="ebp-pulse" aria-hidden="true" />Early Bird · {daysText(days)}</p>
          <h2 id="ebpTitle">{isScratch ? "Scratch Coding Classes" : "Computer Basics"}</h2>
          <p className="ebp-sub">
            {isScratch
              ? <>Live online · ages 7–15 · new batch starts {SCRATCH_BATCH_START_LABEL}</>
              : <>Live online · {course.schedule.shortDays} · {course.duration.toLowerCase()}</>}
          </p>
          <svg className="ebp-pip" viewBox="0 0 64 76" aria-hidden="true"><use href="#cat" /></svg>
        </div>

        <div className="ebp-body">
          <div className="ebp-price" id="ebpDesc">
            <small>One-time fee for the complete {course.durationMonths}-month course</small>
            <p>
              <b>{once.formattedActive}</b>
              <s>{once.formattedRegular}</s>
              <span className="ebp-save">You save {formatPKR(once.savingsFromEarlyBird)}</span>
            </p>
            <small className="ebp-alt">Prefer monthly? <b>{monthly.formattedActive}/month</b> (regular {monthly.formattedRegular})</small>
          </div>

          <p className="ebp-deadline">Early Bird fees close on <b>{EARLY_BIRD_LABEL}, 11:59 PM (PKT)</b>. Regular fees apply after that.</p>

          <div className="ebp-actions">
            <Link href={`/enroll?course=${courseId}`} className="btn btn-accent ebp-cta" onClick={close}>
              Register Now <svg className="btn-ico"><use href="#i-arrow" /></svg>
            </Link>
            <a
              href={waLink(`Hello The Safya Academy! I'd like to know more about the ${course.name} Early Bird offer.`)}
              target="_blank"
              rel="noopener"
              className="ebp-wa"
            >
              <svg><use href="#i-whatsapp" /></svg> Have a question? Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
