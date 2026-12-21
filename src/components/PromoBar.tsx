"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isPromoLive, PROMO_ENDS_AT, promoEndDay, promoLink, PUBLIC_PROMO } from "@/lib/promo";

const two = (n: number) => String(n).padStart(2, "0");

/** The strip above the header: the 7K offer with a countdown while the code
    works, the page's own Early Bird message before and after. */
export default function PromoBar({ children }: { children: React.ReactNode }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!isPromoLive()) return;
    const tick = () => setLeft(Math.floor((Date.parse(PROMO_ENDS_AT) - Date.now()) / 1000));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (left === null || left < 0) return children;
  return (
    <>
      <span className="eb-tag">{PUBLIC_PROMO.percent}% OFF</span>
      <span>We just reached <strong>7,000 followers on Instagram!</strong> To celebrate, get <strong>{PUBLIC_PROMO.percent}% off your child&apos;s first month</strong>. <b className="eb-count pk-bar-clock">Ends {promoEndDay(left * 1000)} · {two(Math.floor(left / 3600))}:{two(Math.floor((left % 3600) / 60))}:{two(left % 60)}</b></span>
      <Link className="eb-bar-link" href={promoLink("scratch")}>Use code {PUBLIC_PROMO.code} →</Link>
    </>
  );
}
