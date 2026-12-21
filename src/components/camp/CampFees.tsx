"use client";

import { CAMP_ID, CAMP_PARTS, campPartPrice, formatPKR, getPlanPricing, isEarlyBirdActive } from "@/lib/courses";
import { useEarlyBird } from "@/lib/useEarlyBird";

/** The camp fees as a short price list: each course, then all three together. */
export default function CampFees() {
  const { now } = useEarlyBird();
  const at = now ?? new Date("2026-12-01T12:00:00+05:00"); // before mount: same as the server render
  const early = isEarlyBirdActive(at, CAMP_ID);
  const full = getPlanPricing(CAMP_ID, "onetime", at)!;
  return (
    <>
      <ul className="gd-fees">
        {CAMP_PARTS.map((p) => (
          <li key={p.id}>
            <span><b>{p.name}</b><small>{p.dates} · {p.dayCount} days</small></span>
            <span><strong>{formatPKR(campPartPrice(p.id, at))}</strong>{early ? <s>{formatPKR(p.regular)}</s> : null}</span>
          </li>
        ))}
        <li className="is-full">
          <span><b>All three</b><small>Full camp, with the Game Expo, an award and a certificate</small></span>
          <span><strong>{full.formattedActive}</strong>{early ? <s>{full.formattedRegular}</s> : null}</span>
        </li>
      </ul>
      <p className="gd-fees-note">Choose at least two courses. You pay once, for the courses you choose.{early ? ` Early Bird fees until ${full.deadlineLabel}.` : ""}</p>
    </>
  );
}
