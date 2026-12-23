import Link from "next/link";
import { enrollHref, getCourse, getPlanPricing } from "@/lib/courses";
import CampClock from "./CampClock";
import CampPrice from "./CampPrice";
import "./ticket.css";

const HERO: Record<string, { src: string; w: number; h: number }> = {
  "game-creator": { src: "/assets/camp/sheru-roblox-fly.webp", w: 547, h: 620 },
  python: { src: "/assets/camp/sheru-python-run.webp", w: 757, h: 1057 },
  "young-ai-creators": { src: "/assets/camp/robot.webp", w: 603, h: 1000 },
};

/** The Early Bird saving as a golden ticket: the amount on the ticket, the time left on the stub that tears off. */
export default function EarlyBirdTicket({ id }: { id: string }) {
  const c = getCourse(id)!;
  const art = HERO[id];
  const ends = `${c.earlyBirdLabel!.replace(/ \d{4}$/, "")}, 11:59 PM`;
  return (
    <Link className="ebt" href={enrollHref(id)} data-early-bird-only="" data-eb-course={id} aria-label={`Early Bird: Rs. ${getPlanPricing(id, "monthly")!.savingsFromEarlyBird.toLocaleString("en-PK")} off every month until ${ends}. Enroll now`}>
      <div className="ebt-main">
        <div className="ebt-paper" aria-hidden="true" />
        <img className={`ebt-art is-${id}`} src={art.src} width={art.w} height={art.h} alt="" loading="lazy" decoding="async" />
        <div className="ebt-text">
          <span className="ebt-tag">Early Bird</span>
          <strong><CampPrice id={id} part="savings" /></strong>
          <span className="ebt-off"><b>OFF</b> every month</span>
        </div>
      </div>
      <div className="ebt-stub">
        <span>Ends {ends}</span>
        <CampClock id={id} />
      </div>
    </Link>
  );
}
