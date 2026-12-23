import Link from "next/link";
import { COURSES, formatPKR, TEN_MONTHS_FEE, TEN_MONTHS_ID } from "@/lib/courses";
import { PromoAmount, PromoTag } from "@/components/camp/PromoFee";
import QuaidTicket from "@/components/camp/QuaidTicket";
import NameOnIt from "./NameOnIt";
import TenPlan from "./TenPlan";
import TenSaves from "./TenSaves";
import "./ten.css";

/** Scratch (months 1-4) then Roblox Game Development (months 5-10). Each step is taken from the two course plans. */
const STEPS = [
  "First Scratch blocks", "A first complete game", "Scores, sound and levels", "Their own 2D platformer",
  "A 3D map in Roblox Studio", "Real code, in Lua", "Lives, a timer and menus", "An enemy that chases", "A shop and saved progress", "A finished Roblox game",
];

/* Regular fees of the two courses. */
const SCRATCH = COURSES.scratch.pricing.onetime!.regular;
const ROBLOX = COURSES["game-creator"].pricing.monthly!.regular * COURSES["game-creator"].durationMonths;

export default function TenMonths() {
  return (
    <section className="tm" id="ten-months" aria-labelledby="tmTitle">
      <div className="container">
        <div className="tm-climb">
          <header>
            <h1 id="tmTitle">From zero to game developer in 10 months</h1>
            <p>Scratch first, then Roblox Studio. No experience needed on day one. Ages 9 to 15. <b className="tm-start-date">Starts {COURSES[TEN_MONTHS_ID].startsOn}.</b></p>
          </header>
          <ol className="tm-steps" aria-label="The 10-month roadmap">
            {STEPS.map((t, i) => (
              <li key={t} className={i < 4 ? "is-scratch" : i < 9 ? "is-roblox" : "is-top"} style={{ "--i": i } as React.CSSProperties}>
                <b><span className="sr-only">Month </span>{i + 1}</b><span>{t}</span>
              </li>
            ))}
          </ol>
          <img className="tm-start" src="/assets/camp/sheru-scratch-run.svg" width={346} height={440} alt="" loading="lazy" decoding="async" />
          <img className="tm-end" src="/assets/camp/sheru-trophy.webp" width={900} height={1086} alt="Sheru Bhai on the last step with a trophy and a certificate" loading="lazy" decoding="async" />
        </div>
        <QuaidTicket id={TEN_MONTHS_ID} />
      </div>
      <TenPlan />
      <div className="tm-deal">
        <div className="container">
          <div className="tm-title">
            <div>
              <h2>They start as a beginner. They finish with a title.</h2>
              <p className="tm-name">Safya Academy Certified Game Developer</p>
              <ol>
                <li>Pass the Scratch final exam with 75% or above</li>
                <li>Finish and present a complete Roblox game</li>
              </ol>
            </div>
            <NameOnIt />
          </div>
          <div className="tm-sum">
            <h2>What it costs</h2>
            <dl>
              <div><dt>Scratch Programming, 4 months</dt><dd>{formatPKR(SCRATCH)}</dd></div>
              <div><dt>Roblox Game Development, 6 months</dt><dd>{formatPKR(ROBLOX)}</dd></div>
              <div><dt>Regular fees together</dt><dd>{formatPKR(SCRATCH + ROBLOX)}</dd></div>
            </dl>
            <div className="tm-price">
              <h3>The full 10-month plan, with all 10 extra steps</h3>
              <p className="tm-now"><s><span className="sr-only">Regular fees </span>{formatPKR(SCRATCH + ROBLOX)}</s> <b><span className="sr-only">Plan fee </span><PromoAmount usual={TEN_MONTHS_FEE} /></b></p>
              <div className="tm-ctas">
                <PromoTag />
                <p className="tm-cut">You save <TenSaves /></p>
                <Link className="btn btn-lg" href="/enroll/certified-game-developer">Enroll now</Link>
              </div>
            </div>
            <p>Not ready for 10 months? <Link href="/enroll?course=scratch">Start with Scratch only</Link> and decide about Roblox later.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
