import Link from "next/link";
import { CAMP_ID, getCourse } from "@/lib/courses";
import { CampFacts } from "./CampPrice";
import ToolBoard from "./ToolBoard";
import "./camp.css";
import "./popup.css";

/** The Winter Camp: first section after the hero on the home page, with the course cards to choose from.
    `compact` (on /courses): the same heading and facts, and one button to the camp page instead of the cards. */
export default function WinterCamps({ compact = false }: { compact?: boolean }) {
  const camp = getCourse(CAMP_ID)!;
  return (
    <section className={`wc${compact ? " is-compact" : ""}`} id="winter-camp" aria-labelledby="wcTitle">
      <div className="container">
        <div className="wc-head">
          <div>
            <p className="y27">Start <b>2027</b> by building your own game</p>
            <h2 id="wcTitle">Winter <span>Camp</span></h2>
            <ul className="wc-tools" aria-label="Scratch, Python, Roblox and AI">
              {["scratch", "python", "roblox"].map((t) => <li key={t}><img src={`/assets/tools/sm/${t}.webp`} width={480} height={480} alt="" loading="lazy" /><b>{t[0].toUpperCase() + t.slice(1)}</b></li>)}
              <li className="is-ai"><img src="/assets/camp/robot-420.webp" width={603} height={1000} alt="" loading="lazy" /><b>AI</b></li>
            </ul>
            <p className="wc-lead">Your child builds a game in every course, with heroes they design using AI. Take all three, and the family plays them at the Game Expo on the last day.</p>
            <CampFacts />
          </div>
          <img className="wc-fly" src="/assets/camp/sheru-roblox-power-780.webp" width={1049} height={1300} alt="Sheru Bhai, the academy’s lion mascot" loading="lazy" decoding="async" />
        </div>
        {compact
          ? <p className="wc-actions is-compact"><Link className="btn btn-lg btn-primary" href={`${camp.pagePath}#choose-courses`}>Choose your courses <span aria-hidden="true">→</span></Link></p>
          : <><ToolBoard /><p className="wc-actions"><Link href={camp.pagePath}>See the full camp plan <span aria-hidden="true">→</span></Link></p></>}
      </div>
    </section>
  );
}

export { default as NewCourses } from "./NewCourses";
