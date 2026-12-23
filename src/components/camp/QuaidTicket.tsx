import Link from "next/link";
import { getCourse } from "@/lib/courses";
import { PROMO_ENDS_AT, promoLink, PUBLIC_PROMO } from "@/lib/promo";
import CampClock from "./CampClock";
import "./ticket.css";

/** The Quaid-e-Azam Day offer on a course page. While it shows, it takes the Early Bird ticket's place;
    SiteEffects hides it after PROMO_ENDS_AT and the Early Bird ticket returns. */
export default function QuaidTicket({ id }: { id: string }) {
  return (
    <Link className="ebt is-quaid" href={promoLink(id)} data-promo-only="" aria-label={`Quaid-e-Azam Day: ${PUBLIC_PROMO.percent}% off the first month of ${getCourse(id)!.name} with code ${PUBLIC_PROMO.code}, until 25 December, 11:59 PM. Enroll now`}>
      <div className="ebt-main">
        <div className="ebt-paper" aria-hidden="true" />
        <svg className="ebt-moon" viewBox="0 0 100 100" aria-hidden="true"><path d="M71 77A38 38 0 1 1 60 13 31 31 0 1 0 71 77Z" /><path d="M76 22l4.4 10.6 11.4.9-8.7 7.4 2.7 11.1L76 46l-9.8 6 2.7-11.1-8.7-7.4 11.4-.9Z" /></svg>
        <div className="ebt-text">
          <span className="ebt-tag">Quaid-e-Azam Day</span>
          <strong>{PUBLIC_PROMO.percent}%</strong>
          <span className="ebt-off"><b>OFF</b> first month</span>
        </div>
      </div>
      <div className="ebt-stub">
        <span>Code <b className="ebt-code">{PUBLIC_PROMO.code}</b></span>
        <CampClock until={PROMO_ENDS_AT} />
        <span className="ebt-ends">Ends 25 December, 11:59 PM</span>
      </div>
    </Link>
  );
}
