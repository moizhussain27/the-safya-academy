"use client";

import { useEffect, useRef, useState } from "react";
import { EARLY_BIRD_DEADLINE, EARLY_BIRD_LABEL, formatPKR } from "@/lib/courses";

const END = new Date(`${EARLY_BIRD_DEADLINE}T23:59:59+05:00`).getTime();

function left(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
const two = (n: number) => String(n).padStart(2, "0");

/** 3D Early Bird ticket: tilts toward the pointer, a light sweep runs across
    it, and a live countdown runs to the end of the offer (Asia/Karachi). */
export default function EbTicket({ saving, perMonth, total, courseName }: {
  saving: number; perMonth: boolean; total: number; courseName: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState<ReturnType<typeof left> | null>(null);

  useEffect(() => {
    const tick = () => setT(left(END - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 14}deg`);
    el.style.setProperty("--rx", `${-y * 12}deg`);
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  }
  function onLeave() {
    const el = ref.current!;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  }

  return (
    <div className="eb3d-wrap">
      <div className="eb3d" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
        <div className="eb3d-main">
          <span className="eb3d-tag">Early Bird ticket</span>
          <p className="eb3d-save">
            <small>You save</small>
            <b>{formatPKR(saving)}</b>
            {perMonth ? <small className="eb3d-per">every month</small> : null}
          </p>
          <p className="eb3d-sub">
            {perMonth ? <>{formatPKR(total)} off the full {courseName} course</> : <>off the full {courseName} course</>}
          </p>
        </div>
        <div className="eb3d-stub" aria-label={`Offer ends ${EARLY_BIRD_LABEL}`}>
          <small>Ends in</small>
          {t ? (
            t.d > 0
              ? <p className="eb3d-clock"><b>{t.d}</b><i>d</i> <b>{two(t.h)}</b><i>h</i></p>
              : <p className="eb3d-clock"><b>{two(t.h)}</b><i>h</i> <b>{two(t.m)}</b><i>m</i> <b>{two(t.s)}</b><i>s</i></p>
          ) : <p className="eb3d-clock"><b>--</b></p>}
          <small className="eb3d-date">{EARLY_BIRD_LABEL}</small>
        </div>
        <span className="eb3d-shine" aria-hidden="true" />
      </div>
    </div>
  );
}
