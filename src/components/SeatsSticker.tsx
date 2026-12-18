import { SEATS_LEFT } from "@/lib/courses";

/* 3D "N seats left" sticker. Visual styles live in globals.css (.seats3d);
   each page positions it with its own extra class. */
export default function SeatsSticker({ course, className = "" }: { course: string; className?: string }) {
  const n = SEATS_LEFT[course];
  if (!n) return null;
  return (
    <span className={`seats3d ${className}`} aria-label={`Only ${n} seats left`}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 3.2 4.8 5.4 4.8 10.2A4.8 4.8 0 0 1 12 17a4.8 4.8 0 0 1-4.8-4.8c0-2 1-3.4 2-4.4.2 1.6 1 2.6 2.2 2.6C11 7.6 11.2 4.6 12 2z" fill="#FFE27A" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" /><path d="M12 22a6 6 0 0 0 6-6c0 1-1 2-2 2-.3-2-2-3.2-4-5 0 2.4-4 3.2-4 6a4 4 0 0 0 4 3z" fill="#fff" opacity=".9" /></svg>
      <b>{n}</b>
      <span>seats<br />left</span>
    </span>
  );
}
