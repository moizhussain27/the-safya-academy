"use client";

import { useEffect, useState } from "react";
import { CAMP_ID, EARLY_BIRD_DEADLINE, getCourse } from "@/lib/courses";

/** Live countdown to the end of a course's Early Bird fee, or to `until`. Empty once it is over. */
export default function CampClock({ id = CAMP_ID, until }: { id?: string; until?: string }) {
  const end = Date.parse(until ?? `${getCourse(id)?.earlyBirdDeadline ?? EARLY_BIRD_DEADLINE}T23:59:59+05:00`);
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.floor((end - Date.now()) / 1000));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [end]);

  if (left !== null && left < 0) return null;
  const s = left ?? 0;
  const parts = [["days", Math.floor(s / 86400)], ["hrs", Math.floor(s / 3600) % 24], ["min", Math.floor(s / 60) % 60], ["sec", s % 60]] as const;
  return (
    <div className="wcc" role="timer" aria-label={until ? "Time left for this offer" : "Time left for the Early Bird fee"}>
      {parts.map(([name, n]) => (
        <span key={name}><b key={n}>{left === null ? "--" : String(n).padStart(2, "0")}</b>{name}</span>
      ))}
    </div>
  );
}
