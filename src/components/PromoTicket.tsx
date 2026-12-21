"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PROMO_ENDS_AT, promoEndDay, PUBLIC_PROMO } from "@/lib/promo";
import "./promo.css";

const END = Date.parse(PROMO_ENDS_AT);
const two = (n: number) => String(n).padStart(2, "0");

/** A real CSS 3D box: front, back, left, right, top and bottom faces. */
const Box = ({ name }: { name: string }) => (
  <span className={`pk-box ${name}`}>{["f", "b", "l", "r", "t", "u"].map((f) => <i className={f} key={f} />)}</span>
);

/** The 7K offer, on the enrollment page and in the site popup: a tilting 3D card with a spinning
    gift box, a live countdown and a button. With `href` the button is a link
    to the form; without it, it applies the code in place. */
export default function PromoTicket({ courseName, was, now, href, applied = false, busy = false, error = "", onApply, onEnd }: {
  courseName: string; was: string; now: string; href?: string; applied?: boolean; busy?: boolean; error?: string;
  onApply?: () => void; onEnd: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [left, setLeft] = useState(() => Math.max(0, END - Date.now()));
  const endRef = useRef(onEnd);
  useEffect(() => { endRef.current = onEnd; });

  useEffect(() => {
    const id = window.setInterval(() => {
      const ms = END - Date.now();
      setLeft(Math.max(0, ms));
      if (ms <= 0) { window.clearInterval(id); endRef.current(); }
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ref.current!.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
    ref.current!.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 14}deg`);
  }
  function onLeave() {
    ref.current!.style.setProperty("--ry", "0deg");
    ref.current!.style.setProperty("--rx", "0deg");
  }

  const s = Math.floor(left / 1000);
  const clock = [["hrs", Math.floor(s / 3600)], ["min", Math.floor((s % 3600) / 60)], ["sec", s % 60]] as const;

  return (
    <div className="pk-wrap" onPointerMove={onMove} onPointerLeave={onLeave}>
      <section className="pk" ref={ref} aria-label="7K followers offer">
        <span className="pk-bg" aria-hidden="true" />
        <span className="pk-gift" aria-hidden="true"><span className="pk-spin"><Box name="is-body" /><Box name="is-lid" /></span></span>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <i className={`pk-c c${n}`} key={n} aria-hidden="true" />)}

        <p className="pk-tag">We hit 7,000 on Instagram!</p>
        <p className="pk-off">{PUBLIC_PROMO.percent}% OFF</p>
        <p className="pk-for">your child&apos;s first month of {courseName}</p>
        <p className="pk-price"><s>{was}</s> <b>{now}</b></p>

        <div className="pk-foot">
          <div className="pk-clock" role="timer" aria-label={`Offer ends ${promoEndDay(left)} at 11:59 PM`}>
            {clock.map(([label, v]) => <span key={label}><b>{two(v)}</b><small>{label}</small></span>)}
          </div>
          {href ? (
            <Link className="pk-btn" href={href} onClick={onApply}>Claim with {PUBLIC_PROMO.code}</Link>
          ) : <button type="button" className="pk-btn" onClick={onApply} disabled={busy || applied}>
            {applied ? <>✓ {PUBLIC_PROMO.code} applied</> : busy ? "Applying…" : <>Use code {PUBLIC_PROMO.code}</>}
          </button>}
        </div>
        <p className="pk-end" aria-live="polite">{error || (applied ? "Now complete the form below to claim it." : `Ends ${promoEndDay(left)} at 11:59 PM. Monthly plan only.`)}</p>
      </section>
    </div>
  );
}
