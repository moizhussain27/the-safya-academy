import Link from "next/link";
import { CAMPS, type CampId } from "@/lib/camps";
import { CAMP_ID, getCourse, NEW_COURSES_START_LABEL } from "@/lib/courses";
import CourseFacts from "./CourseFacts";
import ToolBoard from "./ToolBoard";
import "./camp.css";
import "./popup.css";

/** The Winter Camp: first section after the hero on the home page and on /courses. */
export default function WinterCamps() {
  const camp = getCourse(CAMP_ID)!;
  return (
    <section className="wc" id="winter-camp" aria-labelledby="wcTitle">
      <div className="container">
        <div className="wc-head">
          <div>
            <p className="y27">Start <b>2027</b> by building your own game</p>
            <h2 id="wcTitle">Winter <span>Camp</span></h2>
            <p className="wc-lead">Scratch, Python and Roblox in 7 live days, every evening from 28 December to 3 January. Your child builds a game in each one, then shows them to the family on the last day.</p>
          </div>
          <img className="wc-fly" src="/assets/camp/sheru-roblox-power.webp" width={1049} height={1300} alt="Sheru Bhai, the academy’s lion mascot" loading="lazy" decoding="async" />
        </div>
        <ToolBoard />
        <p className="wc-actions"><Link className="btn btn-lg btn-primary" href={camp.pagePath}>See the full camp plan</Link></p>
        <CourseFacts id={CAMP_ID} />
      </div>
    </section>
  );
}

const ART: Record<CampId, string> = { "game-creator": "/assets/camp/roblox-wide", "young-ai-creators": "/assets/camp/ai-wide" };

/** The two new monthly courses, Roblox and AI. */
export function NewCourses() {
  return (
    <section className="nc" aria-labelledby="ncTitle">
      <div className="container">
        <header className="nc-head reveal">
          <h2 id="ncTitle">New courses from {NEW_COURSES_START_LABEL}</h2>
        </header>
      </div>
      {(Object.keys(CAMPS) as CampId[]).map((id) => {
        const c = getCourse(id)!;
        const art = ART[id];
        return (
          <div key={id}>
          <article className={`np is-${CAMPS[id].tone}`}>
            <picture><source media="(max-width: 900px)" srcSet={`${art.replace("wide", "tall")}-1100.webp`} /><img className="np-art" src={`${art}-1400.webp`} srcSet={`${art}-1400.webp 1400w, ${art}-2400.webp 2400w`} sizes="100vw" width={2400} height={1200} alt="" loading="lazy" decoding="async" /></picture>
            <div className="container">
              <div className="np-copy">
                {id === "game-creator" ? <img className="np-logo" src="/assets/tools/roblox.webp" width={480} height={480} alt="Roblox logo" loading="lazy" /> : null}
                <h3><Link href={c.pagePath}>{c.name}</Link></h3>
                <p className="np-lead">{CAMPS[id].card}</p>
                <div className="np-ctas">
                  <Link className="btn btn-lg cp-btn" href={c.pagePath}>{id === "game-creator" ? "See the 6-month plan" : "See the 4-month plan"}</Link>
                </div>
              </div>
            </div>
          </article>
          <div className="fx-bar"><div className="container"><CourseFacts id={id} /></div></div>
          </div>
        );
      })}
      <div className="container">
        <p className="wc-legal">Scratch, Python and Roblox names and logos belong to their owners. The Safya Academy is not affiliated with them.</p>
      </div>
    </section>
  );
}
