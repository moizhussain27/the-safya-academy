import Link from "next/link";
import { CAMP_DATES_LABEL, CAMP_ID, getCourse, NEW_COURSES_START_LABEL, enrollHref } from "@/lib/courses";
import CampClock from "./CampClock";
import CampPrice from "./CampPrice";

const short = (t: string) => t.replace(/:00/g, "").replace(" PM – ", "–");

/** Age, length, class times and fee: the four things a parent needs, large and on plain white. */
export default function CourseFacts({ id }: { id: string }) {
  const c = getCourse(id)!;
  const camp = id === CAMP_ID;
  return (
    <div className="fx">
      <div className="fx-eb" data-early-bird-only="" data-eb-course={id}>
        <p><strong>Early Bird discount: <CampPrice id={id} part="savings" /> off{camp ? "" : " every month"}</strong> Last date {c.earlyBirdLabel}, 11:59 PM</p>
        <CampClock id={id} />
      </div>
      <dl>
        <div><dt>Age</dt><dd>{c.enrollment.minAge} to {c.enrollment.maxAge} <small>years old</small></dd></div>
        <div><dt>Course length</dt><dd>{camp ? "7 days" : c.duration.toLowerCase()} <small>{camp ? CAMP_DATES_LABEL : `starts ${NEW_COURSES_START_LABEL}`}</small></dd></div>
        <div className="fx-time">
          <dt>{c.schedule.batches.length > 1 ? "Live classes, pick one" : "Live classes"}</dt>
          {c.schedule.batches.map((b) => <dd key={b.id}>{b.shortDays}, {short(b.time)}</dd>)}
          {c.schedule.batches.length > 1 ? null : <dd><small>Pakistan time</small></dd>}
        </div>
        <div className="fx-fee">
          <dt>{camp ? "Fee for the full camp" : "Monthly fee"}</dt>
          <dd><CampPrice id={id} /> <s data-early-bird-only="" data-eb-course={id}><CampPrice id={id} part="regular" /></s> <small data-early-bird-only="" data-eb-course={id}>Early Bird fee</small></dd>
        </div>
      </dl>
      <Link className="btn btn-lg" href={enrollHref(id)}>Enroll Now</Link>
    </div>
  );
}
