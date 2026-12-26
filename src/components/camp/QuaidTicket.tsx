import Link from "next/link";
import { CAMP_ID, getCourse, getPlanPricing, TEN_MONTHS_ID } from "@/lib/courses";
import { isPromoLive, PROMO_ENDS_AT, promoDiscount, promoLink, PUBLIC_PROMO } from "@/lib/promo";
import CampClock from "./CampClock";
import "./ticket.css";

const rs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;
const Moon = () => (
  <svg className="ebt-moon" viewBox="0 0 100 100" aria-hidden="true"><path d="M71 77A38 38 0 1 1 60 13 31 31 0 1 0 71 77Z" /><path d="M76 22l4.4 10.6 11.4.9-8.7 7.4 2.7 11.1L76 46l-9.8 6 2.7-11.1-8.7-7.4 11.4-.9Z" /></svg>
);

/** The Quaid-e-Azam Day offer. On a course page it takes the Early Bird ticket's place while it shows;
    SiteEffects hides it after PROMO_ENDS_AT and the Early Bird ticket returns.
    Where the Early Bird fee is on too, it adds both savings up, with the sum on a paper slip.
    Without an id it is the slim ticket for the home hero, good for every course and the Winter Camp.
    On the camp page the sum is for the full camp, and the ticket leads to the course choice. */
export default function QuaidTicket({ id }: { id?: string }) {
  if (!isPromoLive()) return null;
  const camp = id === CAMP_ID;
  const ten = id === TEN_MONTHS_ID;
  const p = id ? getPlanPricing(id, camp || ten ? "onetime" : "monthly") : null;
  const early = p?.savingsFromEarlyBird ?? 0;
  const promo = p ? promoDiscount(PUBLIC_PROMO, p) : 0;
  const both = early > 0;
  const off = both ? rs(early + promo) : `${PUBLIC_PROMO.percent}%`;
  return (
    <Link className={`ebt is-quaid${id ? "" : " is-slim"}${both ? " is-both" : ""}`} href={camp ? "#choose-courses" : promoLink(id)} data-promo-only="" aria-label={`Quaid-e-Azam Day${both ? " and Early Bird together" : ""}: ${off} off ${camp ? "the full Winter Camp" : !id ? "every course and the Winter Camp" : ten ? "the full 10-month plan" : `every month of ${getCourse(id)!.name}`} with promo code ${PUBLIC_PROMO.code}, until 25 December, 11:59 PM. ${camp ? "Choose your courses" : "Enroll now"}`}>
      <div className="ebt-main">
        <div className="ebt-paper" aria-hidden="true" />
        {both ? null : <Moon />}
        <div className="ebt-text">
          <span className="ebt-tag">{both ? <>Early Bird + Quaid Day <Moon /></> : "Quaid-e-Azam Day"}</span>
          <strong>{off}</strong>
          <span className="ebt-off"><b>OFF</b> {camp ? "full camp" : ten ? "full plan" : id ? (both ? "every month" : "full course") : <span>every course<br />+ Winter Camp</span>}</span>
        </div>
        {both && p ? (
          <div className="ebt-sum">
            <span>{camp ? "Full camp" : "Fee"} <s>{rs(p.regularAmount)}</s></span>
            <span>Early Bird <b>− {rs(early)}</b></span>
            <span>{PUBLIC_PROMO.percent}% off <b>− {rs(promo)}</b></span>
            <span className="is-total">You pay <b>{rs(p.activeAmount - promo)}</b></span>
          </div>
        ) : null}
      </div>
      <div className="ebt-stub">
        <span><i>Code </i><b className="ebt-code">{PUBLIC_PROMO.code}</b></span>
        <CampClock until={PROMO_ENDS_AT} />
        <span className="ebt-ends">Ends 25 December, 11:59 PM</span>
      </div>
    </Link>
  );
}
