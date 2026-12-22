"use client";

import { useEffect, useRef, useState } from "react";

/* The four months of Python as one code editor. Pick a month and its program runs:
   the code on the left, what it does on the right. While it is on screen it keeps moving to the
   next month by itself, round and round; a tap, a hover or the Run button only restarts the wait. */
type Scene = "term" | "turtle" | "game";
const MONTHS: { n: number; title: string; learn: string; make: string; file: string; scene: Scene; code: string[]; out?: [string, string][] }[] = [
  { n: 1, title: "First lines of code", learn: "print, variables, input, if and else", make: "A quiz and a number guessing game", file: "guess.py", scene: "term",
    code: ['name = input("Your name: ")', "secret = 7", 'guess = int(input("Guess a number: "))', "if guess == secret:", '    print("You got it,", name)', "else:", '    print("So close! It was", secret)'],
    out: [["Your name: ", "Sheru"], ["Guess a number: ", "7"], ["You got it, Sheru", ""]] },
  { n: 2, title: "Loops, lists and functions", learn: "for and while loops, lists, your own functions", make: "Rock, paper, scissors and Hangman", file: "rps.py", scene: "term",
    code: ['moves = ["rock", "paper", "scissors"]', "score = 0", "for turn in range(3):", "    score += play_round(moves)", 'print("Score:", score)'],
    out: [["Round 1: rock beats scissors. You win", ""], ["Round 2: paper and paper. Draw", ""], ["Round 3: scissors beats paper. You win", ""], ["Score: 2", ""]] },
  { n: 3, title: "Drawing with code", learn: "Turtle graphics: shapes, colours, patterns and movement", make: "Art and animations made with code", file: "flower.py", scene: "turtle",
    code: ["import turtle", "t = turtle.Turtle()", "for shape in range(6):", "    for side in range(6):", "        t.forward(60)", "        t.left(60)", "    t.left(60)"] },
  { n: 4, title: "Projects and a game", learn: "Putting it all together, plus Pygame: sprites, keys, collisions and a score", make: "Their own programs and a 2D game", file: "shooter.py", scene: "game",
    code: ["if keys[K_SPACE]:", "    laser.fire()", "if laser.colliderect(alien):", "    score += 10", "    alien.explode()"] },
];
const STAY_MS = 6500;
const WORD = /("[^"]*"|\b(?:for|in|if|else|import|while|def|return)\b|\b\d+\b)/;

/** One line of Python with its keywords, strings and numbers coloured. */
function Line({ text }: { text: string }) {
  return (
    <>
      {text.split(WORD).map((t, i) => (i % 2 === 0 ? t : <span key={i} className={t[0] === '"' ? "py-s" : /\d/.test(t[0]) ? "py-n" : "py-k"}>{t}</span>))}
    </>
  );
}

function Output({ m }: { m: (typeof MONTHS)[number] }) {
  if (m.scene === "turtle") {
    return (
      <div className="pyr-turtle">
        <svg viewBox="-128 -128 256 256" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d="M0 0L60 0L90-52L60-104L0-104L-30-52Z" pathLength={1} transform={`rotate(${-60 * i})`} style={{ "--i": i } as React.CSSProperties} />
          ))}
          <circle r="5" />
        </svg>
      </div>
    );
  }
  if (m.scene === "game") {
    return (
      <div className="pyr-game">
        <p className="pyr-score">SCORE <b>{[0, 10, 20, 30].map((n, k) => <span key={n} style={{ "--k": k } as React.CSSProperties}>{n}</span>)}</b></p>
        {[0, 1, 2].map((k) => (
          <span className="pyr-foe" key={k} style={{ "--k": k } as React.CSSProperties}>
            <img src="/assets/camp/monster-python.svg" alt="" decoding="async" />
            <i className="pyr-boom" />
            <i className="pyr-laser" />
          </span>
        ))}
        <p className="pyr-clear">Level clear!</p>
        <svg className="pyr-ship" viewBox="0 0 40 36" aria-hidden="true"><path d="M20 0l8 16h8l4 12H0l4-12h8z" fill="#3A6BFF" /><path d="M20 6l4 10h-8z" fill="#FFD43B" /><path d="M10 28h6v8h-6zM24 28h6v8h-6z" fill="#FF8A1F" /></svg>
      </div>
    );
  }
  return (
    <div className="pyr-term">
      {m.out!.map(([text, typed], i) => (
        <p key={i} style={{ "--i": i } as React.CSSProperties}>{text}{typed ? <b>{typed}</b> : null}</p>
      ))}
    </div>
  );
}

export default function PyPlan() {
  const [at, setAt] = useState(0);
  const [run, setRun] = useState(0);
  const [live, setLive] = useState(false); // on screen, and motion is welcome
  const box = useRef<HTMLDivElement>(null);

  /* Runs only while it can be seen, and starts each visit from the beginning of the month shown.
     Never moves by itself for people who ask for less motion. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { setLive(e.isIntersecting); if (e.isIntersecting) setRun((r) => r + 1); }, { threshold: 0.35 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  /* Every month waits its turn, then the next one runs. After the last month comes the first again. */
  useEffect(() => {
    if (!live) return;
    const t = window.setTimeout(() => setAt((at + 1) % MONTHS.length), STAY_MS);
    return () => window.clearTimeout(t);
  }, [live, at, run]);

  const pick = (i: number) => { setAt(i); setRun((r) => r + 1); };
  const m = MONTHS[at];

  return (
    <div className="pyr" ref={box}>
      <ol className="pyr-rail">
        {MONTHS.map((x, i) => (
          <li key={x.n}>
            <button type="button" aria-pressed={i === at} onClick={() => pick(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse" && i !== at) pick(i); }}>
              <span className="pyr-no">Month <i>{x.n}</i></span>
              <b>{x.title}</b>
              <small>{x.learn}</small>
              {i === at && live ? <em className="pyr-time" key={run} style={{ animationDuration: `${STAY_MS}ms` }} /> : null}
            </button>
          </li>
        ))}
      </ol>

      <div className={`pyr-win is-${m.scene}`}>
        <div className="pyr-bar">
          <span className="pyr-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="pyr-file">{m.file}</span>
          <button type="button" className="pyr-run" onClick={() => setRun((r) => r + 1)}><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>Run</button>
        </div>
        <div className="pyr-now">
          <b>{m.title}</b>
          <small>{m.learn}</small>
        </div>
        <div className="pyr-body">
          <pre className="pyr-code" aria-label={`Example code from month ${m.n}`}><code>{m.code.map((l, i) => <span className="pyr-line" key={`${at}-${i}`}><Line text={l} />{"\n"}</span>)}</code></pre>
          <div className="pyr-out" key={`${at}-${run}`} role="img" aria-label={`What the month ${m.n} program does when it runs`}>
            <p className="pyr-out-tag">{m.scene === "turtle" ? "Turtle window" : m.scene === "game" ? "Game window" : "Output"}</p>
            <Output m={m} />
          </div>
        </div>
        <p className="pyr-make"><small>Month {m.n} · Your child builds</small>{m.make}</p>
      </div>
    </div>
  );
}
