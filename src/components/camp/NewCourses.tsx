import Link from "next/link";
import { CAMPS, type CampId } from "@/lib/camps";
import { getCourse, enrollHref, CAMP_DATES_LABEL, CAMP_ID, NEW_COURSES_EARLY_BIRD_LABEL } from "@/lib/courses";
import CampPrice, { CampFrom } from "./CampPrice";
import NcScroll from "./NcScroll";
import { PromoTile } from "./PromoFee";
import "./nc.css";

const ART: Record<CampId, string> = { "game-creator": "/assets/camp/roblox-team-wide", python: "/assets/camp/python-wide", "young-ai-creators": "/assets/camp/ai-wide" };
const LOGO: Partial<Record<CampId, string>> = { "game-creator": "roblox", python: "python" };
const LINE: Record<CampId, string> = {
  "game-creator": "Build a complete 3D game in Roblox Studio.",
  python: "Real programming in Python, from the very first line.",
  "young-ai-creators": "Stories, pictures and videos with AI, then their own app.",
};

/** The new monthly courses. One screen each: the next one opens over the last as the page scrolls. */
export default function NewCourses() {
  const ids = Object.keys(CAMPS) as CampId[];
  const eb = NEW_COURSES_EARLY_BIRD_LABEL.replace(/ \d{4}$/, "");
  const camp = getCourse(CAMP_ID)!;
  return (
    <>
    <section className="ncx" id="new-courses" aria-labelledby="ncxTitle" style={{ "--n": ids.length } as React.CSSProperties}>
      <div className="ncx-stage">
        {ids.map((id, i) => {
          const c = getCourse(id)!;
          const art = ART[id];
          return (
            <article key={id} className={`ncx-p is-${CAMPS[id].tone}`} style={{ "--i": i, zIndex: i + 1 } as React.CSSProperties}>
              <picture className="ncx-art"><source media="(max-width: 900px)" srcSet={`${art.replace("wide", "tall")}-1100.webp`} /><img src={`${art}-1400.webp`} srcSet={`${art}-1400.webp 1400w, ${art}-2400.webp 2400w`} sizes="100vw" width={2400} height={1200} alt="" loading="lazy" decoding="async" /></picture>
              <div className="container ncx-in">
                <p className="ncx-num"><b>{String(i + 1).padStart(2, "0")}</b> / {String(ids.length).padStart(2, "0")}</p>
                {LOGO[id] ? <img className="ncx-logo" src={`/assets/tools/sm/${LOGO[id]}.webp`} width={480} height={480} alt="" loading="lazy" /> : null}
                <h3><Link href={c.pagePath}>{c.name}</Link></h3>
                <p className="ncx-line">{LINE[id]}</p>
                <ul className="ncx-facts">
                  <li><small>Ages</small>{c.enrollment.minAge}–{c.enrollment.maxAge}</li>
                  <li><small>Length</small>{c.duration}</li>
                  <PromoTile id={id} />
                  <li><small>Fee</small><CampPrice id={id} /><em>/mo</em></li>
                </ul>
                <p className="ncx-go">
                  <Link className="btn btn-lg ncx-btn" href={c.pagePath}>See the course</Link>
                  <Link className="ncx-enroll" href={enrollHref(id)}>Enroll now →</Link>
                </p>
              </div>
            </article>
          );
        })}
        <div className="ncx-hud">
          <div className="container">
            <h2 id="ncxTitle">Monthly courses <span>· from January 2027</span></h2>
            <p className="ncx-eb" data-early-bird-only="" data-eb-course="game-creator">Early Bird till {eb}</p>
            <ol className="ncx-tabs" aria-hidden="true">
              {ids.map((id) => <li key={id}><i /><span>{getCourse(id)!.name}</span></li>)}
            </ol>
          </div>
        </div>
      </div>
      <NcScroll />
    </section>
    <section className="ncv" aria-labelledby="ncvTitle">
      <div className="container">
        <h2 id="ncvTitle" className="reveal">Camp or course?</h2>
        <div className="ncv-pair">
          <Link className="ncv-card is-camp reveal" href={camp.pagePath}>
            <span className="ncv-tag">Winter Camp</span>
            <b className="ncv-big">7 days</b>
            <span className="ncv-what">A taste of all four</span>
            <span className="ncv-logos">{["scratch", "python", "roblox"].map((t) => <img key={t} src={`/assets/tools/sm/${t}.webp`} width={480} height={480} alt="" loading="lazy" />)}<img src="/assets/camp/robot-420.webp" width={603} height={1000} alt="" loading="lazy" /></span>
            <ul><li>One small game in each, with AI-made characters</li><li>{CAMP_DATES_LABEL}</li><li>From <CampFrom /> a course, paid once</li></ul>
          </Link>
          <span className="ncv-or" aria-hidden="true">or</span>
          <a className="ncv-card is-course reveal" href="#new-courses" style={{ "--d": "120ms" } as React.CSSProperties}>
            <span className="ncv-tag">Monthly course</span>
            <b className="ncv-big">4–6 months</b>
            <span className="ncv-what">One skill, learned in depth</span>
            <span className="ncv-logos is-pick"><img src="/assets/tools/sm/roblox.webp" width={480} height={480} alt="" loading="lazy" /><i>or</i><img src="/assets/tools/sm/python.webp" width={480} height={480} alt="" loading="lazy" /><i>or</i><img src="/assets/camp/robot-420.webp" width={603} height={1000} alt="" loading="lazy" /></span>
            <ul><li>A complete project of their own</li><li>From 11 January</li><li>Paid month by month</li></ul>
          </a>
        </div>
        <p className="ncv-tip reveal">Not sure? Start with the camp, then choose the course your child enjoyed most.</p>
      </div>
    </section>
    </>
  );
}
