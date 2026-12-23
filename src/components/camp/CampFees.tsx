"use client";

import { CAMP_ID, CAMP_PARTS, campPartPrice, formatPKR, getPlanPricing, isEarlyBirdActive } from "@/lib/courses";
import { isPromoLive, promoFee, PUBLIC_PROMO } from "@/lib/promo";
import { useEarlyBird } from "@/lib/useEarlyBird";

/** The camp fees as a short price list: each course, then all three together. */
export default function CampFees() {
  const { now } = useEarlyBird();
  const at = now ?? new Date("2026-12-01T12:00:00+05:00"); // before mount: same as the server render
  const early = isEarlyBirdActive(at, CAMP_ID);
  const promo = now !== null && isPromoLive(now.getTime());
  const pay = (rupees: number) => formatPKR(promo ? promoFee(rupees) : rupees);
  const full = getPlanPricing(CAMP_ID, "onetime", at)!;
  return (
    <>
      <ul className="gd-fees">
        {CAMP_PARTS.map((p) => (
          <li key={p.id}>
            <span><b>{p.name}</b><small>{p.dates} · {p.dayCount} days</small></span>
            <span><strong>{pay(campPartPrice(p.id, at))}</strong>{early || promo ? <s>{formatPKR(p.regular)}</s> : null}</span>
          </li>
        ))}
        <li className="is-full">
          <span><b>All three</b><small>Full camp, with the Game Expo, an award and a certificate</small></span>
          <span><strong>{pay(full.activeAmount)}</strong>{early || promo ? <s>{full.formattedRegular}</s> : null}</span>
        </li>
      </ul>
      <p className="gd-fees-note">Choose at least two courses. You pay once, for the courses you choose.{promo ? ` ${PUBLIC_PROMO.percent}% off with promo code ${PUBLIC_PROMO.code} until 25 December.` : early ? ` Early Bird fees until ${full.deadlineLabel}.` : ""}</p>
    </>
  );
}
