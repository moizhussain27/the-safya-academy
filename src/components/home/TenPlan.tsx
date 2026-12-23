import { PLAN, PLAN_MODULES, type PlanMonth } from "@/lib/tenMonthPlan";
import { COURSES, TEN_MONTHS_FEE } from "@/lib/courses";
import { PromoAmount } from "@/components/camp/PromoFee";
import TenSaves from "./TenSaves";
import "./tenplan.css";

const SCRATCH = COURSES.scratch.pricing.onetime!.regular;
const ROBLOX = COURSES["game-creator"].pricing.monthly!.regular * COURSES["game-creator"].durationMonths;
const rs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

const PHASES = [
  { tool: "scratch" as const, name: "Scratch", w: 586, h: 638, span: "Months 1 to 4", text: "Coding with blocks. The game is made in 2D." },
  { tool: "roblox" as const, name: "Roblox", w: 480, h: 480, span: "Months 5 to 10", text: "Roblox Studio and Lua code. The game is made in 3D." },
];

function Month({ m }: { m: PlanMonth }) {
  return (
    <li className="rm-row">
      <p className="rm-n"><small>Month</small><b>{m.n}</b></p>
      <div className="rm-what">
        <h4>{m.title}</h4>
        <p><span className="rm-k">They learn</span>{m.learn}</p>
      </div>
      <div className="rm-build">
        <span className="rm-k">They build</span>
        <ul>{m.build.map((b) => <li key={b}>{b}</li>)}</ul>
      </div>
      <p className="rm-extra"><span className="rm-k">Only in this plan</span>{m.extra}</p>
      {m.check ? <p className="rm-check"><b>Certificate check</b> {m.check}</p> : null}
    </li>
  );
}

/** The 10-month roadmap: every month, what is learned and built, and what the two separate courses do not have. */
export default function TenPlan() {
  return (
    <section className="rm" id="roadmap" aria-labelledby="rmTitle">
      <div className="container">
        <h2 id="rmTitle">The <span className="nw">10-month</span> roadmap</h2>
        <p className="rm-sub">What your child learns and builds each month, from the first Scratch block to a finished Roblox game.</p>
        <dl className="rm-stats">
          <div><dt>Months</dt><dd>10</dd></div>
          <div><dt>Projects</dt><dd>100+</dd></div>
          <div><dt>Modules</dt><dd>{PLAN_MODULES}</dd></div>
          <div><dt>Certificate</dt><dd>TSACGD</dd></div>
        </dl>
        {PHASES.map((ph) => (
          <div key={ph.tool} className={`rm-phase is-${ph.tool}`}>
            <header>
              <img src={`/assets/tools/sm/${ph.tool}.webp`} width={ph.w} height={ph.h} alt={`${ph.name} logo`} loading="lazy" decoding="async" />
              <div><p>{ph.span}</p><h3>{ph.name}</h3><p>{ph.text}</p></div>
            </header>
            <ol>{PLAN.filter((m) => m.tool === ph.tool).map((m) => <Month key={m.n} m={m} />)}</ol>
          </div>
        ))}
        <p className="rm-note">The list shows the main project of each module. With the smaller projects made in class, your child finishes 100+ projects in 10 months.</p>

        <div className="rm-vs-head">
          <h3 className="rm-vs-title">Two separate courses, or the 10-month plan?</h3>
          <p className="rm-save"><small>With the 10-month plan you save</small><b><TenSaves /></b><span>That is <TenSaves perMonth /> off every month, for the same 10 months of classes.</span></p>
        </div>
        <table className="rm-vs">
          <thead><tr><th scope="col"><span className="sr-only">Compare</span></th><th scope="col">Scratch, then Roblox, bought separately</th><th scope="col" className="is-plan">The 10-month plan</th></tr></thead>
          <tbody>
            <tr><th scope="row">Fee</th><td>Regular fees: {rs(SCRATCH)} + {rs(ROBLOX)} = <b>{rs(SCRATCH + ROBLOX)}</b></td><td className="is-plan"><s>{rs(SCRATCH + ROBLOX)}</s> <b className="rm-big"><PromoAmount usual={TEN_MONTHS_FEE} /></b></td></tr>
            <tr className="is-save"><th scope="row">You save</th><td>Nothing</td><td className="is-plan"><b className="rm-big"><TenSaves /></b></td></tr>
            <tr><th scope="row">Certificate</th><td>A Scratch certificate and a Roblox certificate</td><td className="is-plan"><b>Both certificates, plus the title Safya Academy Certified Game Developer (TSACGD)</b></td></tr>
            <tr><th scope="row">Payments</th><td>7 payments: Scratch once, then Roblox every month for 6 months</td><td className="is-plan"><b>1 payment. Nothing more to pay for 10 months</b></td></tr>
            <tr><th scope="row">Extra steps</th><td>None</td><td className="is-plan"><b>One every month, 10 in total</b></td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
