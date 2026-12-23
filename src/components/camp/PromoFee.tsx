import Link from "next/link";
import { enrollHref, formatPKR, getPlanPricing } from "@/lib/courses";
import { promoDiscount, promoLink, PUBLIC_PROMO } from "@/lib/promo";
import "./ticket.css";

/* While the promo code is live, the fee beside the ticket is the ticket's own fee, with what follows it.
   Each piece carries data-promo-only: SiteEffects hides it after the offer, and the usual fee or button,
   which must be the next element, shows again (ticket.css). */

const firstMonth = (id: string) => {
  const p = getPlanPricing(id, "monthly")!;
  return { p, pay: formatPKR(p.activeAmount - promoDiscount(PUBLIC_PROMO, p)) };
};

/** "Rs. 3,000  first month, then Rs. 4,000 a month". */
export function PromoFee({ id }: { id: string }) {
  const { p, pay } = firstMonth(id);
  return <dd data-promo-only="">{pay} <s>{p.formattedRegular}</s> <small>first month, then {p.formattedActive} a month</small></dd>;
}

/** The same as the large price of a fee section. The usual price must be the next element. */
export function PromoPrice({ id, className }: { id: string; className: string }) {
  const { p, pay } = firstMonth(id);
  return <p className={className} data-promo-only="">{pay} <s>{p.formattedRegular}</s> <small>first month</small></p>;
}

/** What follows the first month, under that large price. */
export function PromoNote({ id }: { id: string }) {
  return <p className="promo-note" data-promo-only="">With code <b>{PUBLIC_PROMO.code}</b>. Then {firstMonth(id).p.formattedActive} a month.</p>;
}

/** All the monthly payments together, or what paying once saves against them. The usual sum must be the next element. */
export function PromoSum({ id, saves }: { id: string; saves?: boolean }) {
  const { p } = firstMonth(id);
  const total = p.courseTotal - promoDiscount(PUBLIC_PROMO, p);
  return <span data-promo-only="">{formatPKR(saves ? total - getPlanPricing(id, "onetime")!.activeAmount : total)}</span>;
}

/** A course in a list: the fee row on the home page, the fee tile on its full-screen course, and the fee bar on
    the Courses page. In each the usual one must be the next element. */
export function PromoRow({ id }: { id: string }) {
  const { p, pay } = firstMonth(id);
  return <p className="fs-off" data-promo-only=""><em>{PUBLIC_PROMO.percent}% off</em><strong>{pay} <s>{p.formattedRegular}</s></strong><small>first month, then {p.formattedActive}</small></p>;
}
export function PromoTile({ id }: { id: string }) {
  return <li data-promo-only=""><small>Fee · {PUBLIC_PROMO.percent}% off</small><span>{firstMonth(id).pay}<em> 1st month</em></span></li>;
}
export function PromoPay({ id }: { id: string }) {
  const { p, pay } = firstMonth(id);
  return (
    <div className="cl-pay" data-promo-only="">
      <p className="cl-fee"><b>{pay}</b><span>first month</span><s className="cl-was">{p.formattedRegular}</s></p>
      <span className="cl-offer"><em>{PUBLIC_PROMO.percent}% off</em> then {p.formattedActive}/month</span>
    </div>
  );
}

/** Enroll Now, with the code already applied while it is live. */
export function PromoEnroll({ id }: { id: string }) {
  return (
    <>
      <Link className="btn btn-lg" href={promoLink(id)} data-promo-only="">Enroll Now</Link>
      <Link className="btn btn-lg" href={enrollHref(id)}>Enroll Now</Link>
    </>
  );
}
