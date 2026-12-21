"use client";
import { useState } from "react";
import Link from "next/link";

/** Parents tick what they already have at home. Nothing is stored. */
export default function ReadyCheck({ needs, enroll }: { needs: { title: string; text: string }[]; enroll: string }) {
  const [have, setHave] = useState<boolean[]>(needs.map(() => false));
  const left = have.filter((x) => !x).length;
  return (
    <div className="rd">
      <ul>
        {needs.map((n, i) => (
          <li key={n.title}>
            <label>
              <input type="checkbox" checked={have[i]} onChange={() => setHave(have.map((x, j) => (j === i ? !x : x)))} />
              <span className="rd-box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12.5l5.5 5.5L20 6.5" /></svg></span>
              <span><b>{n.title}</b><small>{n.text}</small></span>
            </label>
          </li>
        ))}
      </ul>
      <p className="rd-say" aria-live="polite">
        {left === 0 ? <>All set. Your child is ready. <Link href={enroll}>Enroll now</Link></> : left === needs.length ? "Tap each one you are fine with." : `${left} more to go.`}
      </p>
    </div>
  );
}
