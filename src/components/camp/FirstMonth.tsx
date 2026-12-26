import Link from "next/link";
import { FIRST_MONTH, firstMonthOff, formatPKR, getPlanPricing } from "@/lib/courses";
import CampClock from "./CampClock";
import "./ticket.css";
import "./firstmonth.css";

/* New Year offer: half price for the first month of the monthly plan (FIRST_MONTH in courses.ts).
   Nothing is rendered once it is over; on a page built before that, SiteEffects hides every data-first-month. */

/** "First month Rs. 2,500", next to a monthly fee. */
export function FirstMonth({ id }: { id: string }) {
  const off = firstMonthOff(id);
  if (!off) return null;
  return <span className="fm-note" data-first-month="">First month <b>{formatPKR(getPlanPricing(id, "monthly")!.activeAmount - off)}</b></span>;
}

/** An amount that the offer lowers, such as the total of all months. */
export function FirstMonthAmount({ id, usual }: { id: string; usual: number }) {
  const off = firstMonthOff(id);
  return <>{off ? <span className="fm-amt" data-first-month="">{formatPKR(usual - off)}</span> : null}<span>{formatPKR(usual)}</span></>;
}

const Burst = () => (
  <svg className="ebt-moon" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2l7 27 17-15-7 22 26-9-19 20 24 3-24 6 18 19-25-9 8 23-18-16-7 25-7-25-18 16 8-23-25 9 18-19-24-6 24-3L7 27l26 9-7-22 17 15Z" /></svg>
);

/** The offer ticket: slim in the home hero, full size on a course page. */
export function NewYearTicket({ id }: { id?: string }) {
  if (!firstMonthOff(id ?? FIRST_MONTH.courses[0])) return null;
  return (
    <Link className={`ebt is-quaid is-ny${id ? "" : " is-slim"}`} href={id ? `/enroll?course=${id}&plan=monthly` : "#start-here"} data-first-month="">
      <div className="ebt-main">
        <div className="ebt-paper" aria-hidden="true" />
        <Burst />
        <div className="ebt-text">
          <span className="ebt-tag">New Year Offer</span>
          <strong>{FIRST_MONTH.percent}%</strong>
          <span className="ebt-off"><b>OFF</b> {id ? "first month" : <span>first month of Scratch<br />or Computer Basics</span>}</span>
        </div>
      </div>
      <div className="ebt-stub">
        {id ? null : <b className="ebt-code">Till {FIRST_MONTH.shortLabel}</b>}
        <CampClock until={FIRST_MONTH.endsAt} />
        <span className="ebt-ends">Ends {FIRST_MONTH.label}, 11:59 PM</span>
      </div>
    </Link>
  );
}
