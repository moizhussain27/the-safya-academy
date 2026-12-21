"use client";

import { useState } from "react";

const ROUNDS = [
  { says: "A spider has six legs.", right: false, why: "Spiders have eight legs. Six is the number for insects." },
  { says: "The Earth goes around the Sun.", right: true, why: "Correct, and it takes about one year." },
  { says: "7 × 8 is 54.", right: false, why: "7 × 8 is 56. AI tools can slip on simple maths too." },
];

/** A quick game: the robot sounds sure every time, and the child decides whether to believe it. */
export default function RobotCheck() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const done = i === ROUNDS.length;
  const r = ROUNDS[Math.min(i, ROUNDS.length - 1)];
  const answer = (v: boolean) => { setPick(v); if (v === r.right) setScore((s) => s + 1); };

  return (
    <div className="rc">
      <img src="/assets/camp/robot.webp" width={603} height={1000} alt="" loading="lazy" decoding="async" />
      <div className="rc-play" aria-live="polite">
        {done ? (
          <>
            <p className="rc-says">You caught {score} out of {ROUNDS.length}.</p>
            <p className="rc-why">The robot sounded just as sure when it was wrong. That is why children learn to check.</p>
            <button type="button" className="btn btn-lg" onClick={() => { setI(0); setPick(null); setScore(0); }}>Play again</button>
          </>
        ) : (
          <>
            <p className="rc-says">{r.says}</p>
            {pick === null ? (
              <div className="rc-btns">
                <button type="button" className="btn btn-lg" onClick={() => answer(true)}>That&apos;s right</button>
                <button type="button" className="btn btn-lg is-no" onClick={() => answer(false)}>That&apos;s wrong</button>
              </div>
            ) : (
              <>
                <p className="rc-why"><b>{pick === r.right ? "Good catch." : "It fooled you."}</b> {r.why}</p>
                <button type="button" className="btn btn-lg" onClick={() => { setI(i + 1); setPick(null); }}>{i === ROUNDS.length - 1 ? "See my score" : "Next one"}</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
