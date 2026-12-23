import Link from "next/link";
import { getCourse, NEW_COURSES_START_LABEL, enrollHref } from "@/lib/courses";
import CampPrice from "./CampPrice";
import EarlyBirdTicket from "./EarlyBirdTicket";
import QuaidTicket from "./QuaidTicket";

const short = (t: string) => t.replace(/:00/g, "").replace(" PM – ", "–");

/** Age, length, class times and fee: the four things a parent needs, large and on plain white. */
export default function CourseFacts({ id }: { id: string }) {
  const c = getCourse(id)!;
  return (
    <div className="fx">
      <QuaidTicket id={id} />
      <EarlyBirdTicket id={id} />
      <dl>
        <div><dt>Age</dt><dd>{c.enrollment.minAge} to {c.enrollment.maxAge} <small>years old</small></dd></div>
        <div><dt>Course length</dt><dd>{c.duration.toLowerCase()} <small>starts {c.startsOn ?? NEW_COURSES_START_LABEL}</small></dd></div>
        <div className="fx-time">
          <dt>{c.schedule.batches.length > 1 ? "Live classes, pick one" : "Live classes"}</dt>
          {c.schedule.batches.map((b) => <dd key={b.id}>{b.shortDays}, {short(b.time)}</dd>)}
          {c.schedule.batches.length > 1 ? null : <dd><small>Pakistan time</small></dd>}
        </div>
        <div className="fx-fee">
          <dt>Fee</dt>
          <dd><CampPrice id={id} /> <s data-early-bird-only="" data-eb-course={id}><CampPrice id={id} part="regular" /></s> <small>a month</small></dd>
        </div>
      </dl>
      <Link className="btn btn-lg" href={enrollHref(id)}>Enroll Now</Link>
    </div>
  );
}
