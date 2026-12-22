import Link from "next/link";
import { CAMP_DATES_LABEL, getCourse, NEW_COURSES_START_LABEL, SCRATCH_BATCH_START_LABEL } from "@/lib/courses";

/** The camp week, 28 December to 3 January: one class every evening. */
const CAMP_DAYS = [["Mon", "28 Dec"], ["Tue", "29 Dec"], ["Wed", "30 Dec"], ["Thu", "31 Dec"], ["Fri", "1 Jan"], ["Sat", "2 Jan"], ["Sun", "3 Jan"]];
const NOW = [
  { id: "scratch", name: "Scratch", tone: "scratch", from: `New batch from ${SCRATCH_BATCH_START_LABEL.replace(/ \d{4}$/, "")}` },
  { id: "computer-basics", name: "Computer Basics", tone: "cb", from: `New batch from ${SCRATCH_BATCH_START_LABEL.replace(/ \d{4}$/, "")}` },
];
const LATER = [
  { id: "game-creator", name: "Roblox Game Development", tone: "roblox" },
  { id: "python", name: "Python Programming", tone: "python" },
  { id: "young-ai-creators", name: "Young AI Creators", tone: "ai" },
];

const short = (t: string) => t.replace(/:00/g, "").replace(" PM – ", "–");
const day = (label: string) => label.replace(/ (\d{4})$/, "").replace(/(\d+) (\w{3})\w*/, "$1 $2");

/** The timetable: the one-week camp, the classes running now, then the courses that start in January. Read from the course list. */
export default function Timetable() {
  const camp = getCourse("game-dev-camp")!;
  const row = (r: { id: string; name: string; tone: string; from?: string }, later: boolean) => {
    const c = getCourse(r.id)!;
    const b = c.schedule.batches;
    return (
      <li key={r.id}>
        <Link className={`tt-row tt-${r.tone}`} href={c.pagePath}>
          <b>{r.name}</b>
          <span className="tt-opts">
            {b.map((x, i) => (
              <span key={x.id}>
                {b.length > 1 ? <em>Option {i + 1}</em> : null}
                <strong>{x.days}</strong>
                <span>{short(x.time)}</span>
                {later ? <small>from {day(x.startsOn ?? NEW_COURSES_START_LABEL)}</small> : null}
              </span>
            ))}
          </span>
          {r.from ? <small className="tt-from">{r.from}</small> : null}
        </Link>
      </li>
    );
  };
  return (
    <>
      <Link className="tt-camp-week" href={camp.pagePath}>
        <span className="tt-camp-head">
          <b>Winter Camp</b>
          <span>One week only · <span className="nw">{CAMP_DATES_LABEL}</span></span>
          <strong>Every day {short(camp.schedule.batches[0].time)}</strong>
        </span>
        <ol aria-label="Camp days">
          {CAMP_DAYS.map(([d, date], i) => (
            <li key={date}><small>{d}</small><b>{date}</b><span>{i === 6 ? "Game Expo" : `Day ${i + 1}`}</span></li>
          ))}
        </ol>
      </Link>

      <h3 className="tt-sub">Every week <span>Two times listed? Your child picks one.</span></h3>
      <ul className="tt-rows">{NOW.map((r) => row(r, false))}</ul>

      <h3 className="tt-sub">Starting in January <span>Seats open now, classes begin on the dates shown.</span></h3>
      <ul className="tt-rows">{LATER.map((r) => row(r, true))}</ul>
    </>
  );
}
