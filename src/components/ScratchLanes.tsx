import Link from "next/link";
import { MONTHS } from "@/lib/scratchProgram";
import { SCRATCH_BATCH_START_LABEL } from "@/lib/courses";
import "./lanes.css";

/* Scratch batches on one 4-month track. month = the month the batch is in now; 0 = has not started. */
const LANES = [
  { name: "Batch 1", when: "Started September 2026", month: 4, art: "run2", note: "Building and presenting their own platformer." },
  { name: "Batch 2", when: "Started November 2026", month: 2, art: "run", note: "Keyboard controls, then a first complete game." },
  { name: "Batch 3", when: `Starts ${SCRATCH_BATCH_START_LABEL}`, month: 0, art: "stand", note: "Your child can start here." },
];

export default function ScratchLanes() {
  return (
    <section className="ln" id="running" aria-labelledby="runTitle">
      <div className="container">
        <header className="ln-head">
          <h2 id="runTitle">Two Scratch batches are already running. The next one is yours.</h2>
          <p>Batches 1 and 2 are full. New students join Batch 3 on {SCRATCH_BATCH_START_LABEL}.</p>
        </header>
        <ol className="ln-months" aria-hidden="true">
          {MONTHS.map((m) => <li key={m.n}><b>Month {m.n}</b>{m.theme}</li>)}
        </ol>
        <ul className="ln-lanes">
          {LANES.map((l) => (
            <li key={l.name} className={l.month ? "" : "is-next"} style={{ "--m": l.month } as React.CSSProperties}>
              <div className="ln-name"><h3>{l.name}</h3><p>{l.when}</p></div>
              <div className="ln-track">
                <span className="ln-fill" />
                <img src={`/assets/camp/sheru-scratch-${l.art}.svg`} width={346} height={440} alt="" loading="lazy" decoding="async" />
                <p>{l.month ? <b>Month {l.month} of 4. </b> : null}{l.note}</p>
                {l.month ? null : <Link className="btn btn-lg" href="/enroll?course=scratch">Join Batch 3</Link>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
