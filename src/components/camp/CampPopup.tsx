"use client";

/* Winter Camp popup: Sheru Bhai bursts out of the card while the world behind
   him changes: Scratch, then Python, then Roblox, which stays longest. It opens once per browser
   session; after that a small Sheru button in the corner opens it again. It
   retires by itself when camp registration closes. */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CAMP_DATES_LABEL, CAMP_EARLY_BIRD_LABEL, CAMP_ID, campFromPrice, formatPKR, getCourse, getEarlyBirdDaysRemaining, isEarlyBirdActive, isRegistrationClosed } from "@/lib/courses";
import CampClock from "./CampClock";
import "./popup.css";

const SEEN_KEY = "safya-camp-popup-seen";
const DELAY_MS = 2200;
const EXIT_MS = 260;
const A = "/assets/camp/";
const WORLDS = [
  { id: "scratch", name: "Scratch", sheru: "sheru-scratch-stand.svg", ms: 1400 },
  { id: "python", name: "Python", sheru: "sheru-python-run.webp", ms: 1900 },
  { id: "roblox", name: "Roblox", sheru: "sheru-roblox-power.webp", ms: 4600 },
];
// Coins and confetti fired from behind Sheru when the card lands.
const SHOTS = Array.from({ length: 34 }, (_, i) => {
  const angle = (i * 137.5 * Math.PI) / 180;
  const far = 170 + ((i * 53) % 210);
  return { x: Math.round(Math.cos(angle) * far * 1.25), y: Math.round(Math.sin(angle) * far - 60), d: (i % 6) * 45, coin: i % 3 === 0, c: i % 4 };
});

type Phase = "hidden" | "open" | "closing";

export default function CampPopup() {
  const pathname = usePathname() || "/";
  const [phase, setPhase] = useState<Phase>("hidden");
  const [seen, setSeen] = useState(false);
  const [world, setWorld] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const quiet = pathname.startsWith("/enroll") || pathname === getCourse(CAMP_ID)!.pagePath;

  const open = useCallback(() => {
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode */ }
    lastFocus.current = document.activeElement as HTMLElement | null;
    // Without motion the worlds do not change, so show the final one.
    setWorld(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 2 : 0);
    setSeen(true);
    setPhase("open");
  }, []);
  const close = useCallback(() => setPhase((p) => (p === "open" ? "closing" : p)), []);

  useEffect(() => {
    if (quiet || seen || isRegistrationClosed(CAMP_ID)) return;
    let before = false;
    try { before = !!sessionStorage.getItem(SEEN_KEY); } catch { /* private mode */ }
    const t = window.setTimeout(before ? () => setSeen(true) : open, before ? 0 : DELAY_MS);
    return () => window.clearTimeout(t);
  }, [quiet, seen, open]);

  useEffect(() => {
    if (phase !== "closing") return;
    const t = window.setTimeout(() => {
      setPhase("hidden");
      lastFocus.current?.focus?.({ preventScroll: true });
    }, EXIT_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  /* Change worlds. */
  useEffect(() => {
    if (phase !== "open" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setWorld((world + 1) % WORLDS.length), WORLDS[world].ms);
    return () => window.clearTimeout(t);
  }, [phase, world]);

  /* While open: lock page scroll, close on Esc, keep Tab inside. */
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
      const f = cardRef.current.querySelectorAll<HTMLElement>("a[href], button");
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

  /* A link inside the popup closes it straight away. */
  useEffect(() => setPhase("hidden"), [pathname]);

  if (quiet || (phase === "hidden" && !seen)) return null;
  const now = new Date();
  if (isRegistrationClosed(CAMP_ID, now)) return null;
  const early = isEarlyBirdActive(now, CAMP_ID);
  const days = getEarlyBirdDaysRemaining(now, CAMP_ID);

  if (phase === "hidden") {
    return (
      <button type="button" className="wpl" onClick={open} aria-label="Open the Winter Camp offer">
        <span className="wpl-face"><img src={`${A}sheru-stand.webp`} width={289} height={576} alt="" /></span>
        <span className="wpl-text"><b>Winter Camp</b>{early ? (days === 0 ? "Early Bird ends today" : `Early Bird: ${days} ${days === 1 ? "day" : "days"} left`) : "Enroll by 28 December"}</span>
      </button>
    );
  }

  const camp = getCourse(CAMP_ID)!;
  const from = formatPKR(campFromPrice(now));
  return (
    <div className={`wp${phase === "closing" ? " is-closing" : ""}`} onMouseDown={(e) => { if (!cardRef.current?.contains(e.target as Node)) close(); }}>
      <div className={`wp-card is-${WORLDS[world].id}`} ref={cardRef} role="dialog" aria-modal="true" aria-labelledby="wpTitle">
        <div className="wp-stage" aria-hidden="true">
          <div className="wp-worlds">
            {/* The Python world is cropped tall here, so it uses the copy without the code lines in its sky. */}
            {WORLDS.map((w, i) => <img key={w.id} className={i === world ? "is-on" : ""} src={`${A}world-${w.id}${w.id === "python" ? "-plain" : ""}.svg`} width={800} height={500} alt="" />)}
            <i className="wp-rays" />
          </div>
          <div className="wp-shots">
            {SHOTS.map((s, i) => <i key={i} className={s.coin ? "is-coin" : `c${s.c}`} style={{ "--x": `${s.x}px`, "--y": `${s.y}px`, animationDelay: `${420 + s.d}ms` } as React.CSSProperties} />)}
          </div>
          <div className="wp-sheru">
            {WORLDS.map((w, i) => <img key={w.id} className={`is-${w.id}${i === world ? " is-on" : ""}`} src={A + w.sheru} alt="" />)}
          </div>
        </div>

        <div className="wp-copy">
          <p className="wp-tag">{early ? `Early Bird fees until ${CAMP_EARLY_BIRD_LABEL.replace(/ \d{4}$/, "")}` : "Enroll by 28 December"}</p>
          <h2 id="wpTitle">Winter <span>Camp</span></h2>
          <p className="wp-line">Your child builds <b>their own games</b>, with characters they design using AI. Pick any two courses, or all three.</p>
          <ol className="wp-names">
            {WORLDS.map((w, i) => <li key={w.id} className={i === world ? "is-on" : ""}>{w.name}</li>)}
            <li className="is-ai">+ AI</li>
          </ol>
          <p className="wp-when"><b>{CAMP_DATES_LABEL}</b> {camp.schedule.shortDays}, {camp.schedule.batches[0].time}. Ages {camp.enrollment.minAge}–{camp.enrollment.maxAge}.</p>
          <div className="wp-deal">
            <p><small>from</small><strong>{from}</strong><small>a course</small></p>
            {early ? <CampClock /> : null}
          </div>
          <div className="wp-go">
            <Link className="wp-btn" href="/courses/game-dev-camp#choose-courses">Choose your courses</Link>
            <Link className="wp-play" href={camp.pagePath}>Play Sheru&apos;s game</Link>
          </div>
        </div>

        <button ref={closeRef} type="button" className="wp-x" onClick={close} aria-label="Close offer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>
  );
}
