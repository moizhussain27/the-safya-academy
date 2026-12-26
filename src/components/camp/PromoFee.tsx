import Link from "next/link";
import { enrollHref, formatPKR, getPlanPricing, type PlanId } from "@/lib/courses";
import { isPromoLive, promoFee, promoLink, PUBLIC_PROMO } from "@/lib/promo";
import "./ticket.css";

/* While the promo code is live, every fee is shown with the code taken off.
   Each piece carries data-promo-only: SiteEffects hides it after the offer, and the usual fee or button,
   which must be the next element, shows again (ticket.css). A page built after the offer leaves them out. */

const offer = (id: string, plan: PlanId = "monthly") => {
  const p = getPlanPricing(id, plan)!;
  return { p, pay: formatPKR(promoFee(p.activeAmount)) };
};

/** "Rs. 3,000  a month". */
export function PromoFee({ id }: { id: string }) {
  if (!isPromoLive()) return null;
  const { p, pay } = offer(id);
  return <dd data-promo-only="">{pay} <s>{p.formattedRegular}</s> <small>a month</small></dd>;
}

/** The same as the large price of a fee section. The usual price must be the next element. */
export function PromoPrice({ id, plan, per = "a month", className }: { id: string; plan?: PlanId; per?: string; className: string }) {
  if (!isPromoLive()) return null;
  const { p, pay } = offer(id, plan);
  return <p className={className} data-promo-only="">{pay} <s>{p.formattedRegular}</s> <small>{per}</small></p>;
}

/** What the offer is, under that large price. */
export function PromoNote() {
  if (!isPromoLive()) return null;
  return <p className="promo-note" data-promo-only="">{PUBLIC_PROMO.percent}% off with promo code <b>{PUBLIC_PROMO.code}</b></p>;
}

/** A sum of money inside a sentence or a price: with the code taken off, then the usual one. */
export function PromoAmount({ usual, children }: { usual: number; children?: React.ReactNode }) {
  return <>{isPromoLive() ? <span data-promo-only="">{formatPKR(promoFee(usual))}</span> : null}{children ?? <span>{formatPKR(usual)}</span>}</>;
}

/** The usual fee, crossed out, next to a PromoAmount. Only while the code is live. */
export function PromoWas({ usual }: { usual: number }) {
  if (!isPromoLive()) return null;
  return <s data-promo-only=""><span className="sr-only">Usual fee </span>{formatPKR(usual)}</s>;
}

/** The green "25% off" label. */
export function PromoTag() {
  if (!isPromoLive()) return null;
  return <em className="promo-tag" data-promo-only="">{PUBLIC_PROMO.percent}% off</em>;
}

/** A course in a list: the fee row on the home page, the fee tile on its full-screen course, and the fee bar on
    the Courses page. In each the usual one must be the next element. */
export function PromoRow({ id }: { id: string }) {
  if (!isPromoLive()) return null;
  const { p, pay } = offer(id);
  return <p className="fs-off" data-promo-only=""><em>{PUBLIC_PROMO.percent}% off</em><strong>{pay} <s>{p.formattedRegular}</s></strong><small>a month</small></p>;
}
export function PromoTile({ id }: { id: string }) {
  if (!isPromoLive()) return null;
  return <li data-promo-only=""><small>Fee · {PUBLIC_PROMO.percent}% off</small><span>{offer(id).pay}<em> /month</em></span></li>;
}
export function PromoPay({ id }: { id: string }) {
  if (!isPromoLive()) return null;
  const { p, pay } = offer(id);
  return (
    <div className="cl-pay" data-promo-only="">
      <p className="cl-fee"><b>{pay}</b><span>/month</span><s className="cl-was">{p.formattedRegular}</s></p>
      <span className="cl-offer"><em>{PUBLIC_PROMO.percent}% off</em> with promo code {PUBLIC_PROMO.code}</span>
    </div>
  );
}

/** Enroll Now, with the code already applied while it is live. */
export function PromoEnroll({ id }: { id: string }) {
  return (
    <>
      {isPromoLive() ? <Link className="btn btn-lg" href={promoLink(id)} data-promo-only="">Enroll Now</Link> : null}
      <Link className="btn btn-lg" href={enrollHref(id)}>Enroll Now</Link>
    </>
  );
}
