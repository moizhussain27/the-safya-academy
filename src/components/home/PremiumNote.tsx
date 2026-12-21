"use client";

/* A premium notification for the 10-month plan. It slides in on the home page once the visitor has
   scrolled past the first screen and the Winter Camp popup is out of the way, and stays closed for the rest of the visit once closed. */
import Link from "next/link";
import { useEffect, useState } from "react";
import { COURSES, TEN_MONTHS_FEE, TEN_MONTHS_ID } from "@/lib/courses";
import Seal from "./Seal";
import "./ten.css";
import "./premium.css";

const KEY = "safya-premium-note-closed";
const CAMP_SEEN = "safya-camp-popup-seen";
const SAVE = COURSES.scratch.pricing.onetime!.regular + COURSES["game-creator"].pricing.monthly!.regular * COURSES["game-creator"].durationMonths - TEN_MONTHS_FEE;

export default function PremiumNote() {
  const [state, setState] = useState<"hidden" | "open" | "closing">("hidden");

  useEffect(() => {
    try { if (sessionStorage.getItem(KEY)) return; } catch { /* private mode */ }
    let ready = 0;
    const t = window.setInterval(() => {
      let campSeen = true;
      try { campSeen = !!sessionStorage.getItem(CAMP_SEEN); } catch { /* private mode */ }
      const popupOpen = !!document.querySelector('[aria-modal="true"]');
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      ready = campSeen && !popupOpen && pastHero ? ready + 1 : 0;
      if (ready >= 2) { window.clearInterval(t); setState("open"); }
    }, 600);
    return () => window.clearInterval(t);
  }, []);

  const close = () => {
    try { sessionStorage.setItem(KEY, "1"); } catch { /* private mode */ }
    setState("closing");
    window.setTimeout(() => setState("hidden"), 300);
  };

  if (state === "hidden") return null;
  return (
    <aside className={`pn${state === "closing" ? " is-closing" : ""}`} aria-label="The 10-month plan">
      <div className="pn-card">
        <Seal id="pn-seal" />
        <div className="pn-text">
          <p className="pn-label">Premium · 10-month program</p>
          <p className="pn-title">Become a Certified Game Developer</p>
          <p className="pn-line">Scratch + Roblox in one plan. <b>Save Rs. {SAVE.toLocaleString("en-PK")}</b></p>
          <Link className="pn-btn" href={COURSES[TEN_MONTHS_ID].pagePath} onClick={close}>See the plan <span aria-hidden="true">→</span></Link>
        </div>
        <button type="button" className="pn-x" onClick={close} aria-label="Close">×</button>
      </div>
    </aside>
  );
}
