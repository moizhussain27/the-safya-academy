"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { COINS, SheruGame, type GameEvent } from "./sheruGame";

type Line = { text: string; kind?: "event" | "move" | "if" | "score"; on?: GameEvent };

/* What the game does, written in each language. `on` marks the line that runs
   when Sheru Bhai jumps, takes a coin or meets the homework monster. */
const WORLDS: { id: string; name: string; days: string; note: string; code: Line[] }[] = [
  {
    id: "scratch", name: "Scratch", days: "28–29 Dec", note: "Code made by joining blocks.",
    code: [
      { text: "when space key pressed", kind: "event" },
      { text: "jump", kind: "move", on: "jump" },
      { text: "if touching Coin", kind: "if" },
      { text: "change score by 1", kind: "score", on: "coin" },
      { text: "if touching Homework", kind: "if" },
      { text: "change score by -1", kind: "score", on: "hit" },
    ],
  },
  {
    id: "python", name: "Python", days: "30–31 Dec", note: "Real code, written line by line.",
    code: [
      { text: "if keyboard.space:" },
      { text: "    sheru.jump()", on: "jump" },
      { text: "if sheru.colliderect(coin):" },
      { text: "    score += 1", on: "coin" },
      { text: "if sheru.colliderect(homework):" },
      { text: "    score -= 1", on: "hit" },
    ],
  },
  {
    id: "roblox", name: "Roblox", days: "1–3 Jan", note: "A 3D world, coded with Lua in Roblox Studio.",
    code: [
      { text: "button.Activated:Connect(function()" },
      { text: "    humanoid.Jump = true", on: "jump" },
      { text: "end)" },
      { text: "coin.Touched:Connect(function()" },
      { text: "    score += 1", on: "coin" },
      { text: "end)" },
      { text: "homework.Touched:Connect(function()" },
      { text: "    score -= 1", on: "hit" },
      { text: "end)" },
    ],
  },
];

/** Play as Sheru Bhai in Scratch, Python or Roblox (a win leads on towards Roblox), and watch the line
    of code that runs at each moment. */
export default function ThreeWorlds({ enroll }: { enroll: string }) {
  const [on, setOn] = useState(0);
  const [from, setFrom] = useState(0);
  const [mode, setMode] = useState<"idle" | "run" | "win">("idle");
  const [coins, setCoins] = useState(0);
  const [hot, setHot] = useState<GameEvent | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const game = useRef<SheruGame | null>(null);
  const w = WORLDS[on];

  useEffect(() => {
    let timer = 0;
    const g = new SheruGame(canvas.current!, {
      onEvent: (e) => { setHot(e); window.clearTimeout(timer); timer = window.setTimeout(() => setHot(null), 420); },
      onCoins: setCoins,
      onWorld: setOn,
      onWin: () => setMode("win"),
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    game.current = g;
    const io = new IntersectionObserver(([e]) => g.setVisible(e.isIntersecting));
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { g.loadArt(); near.disconnect(); } }, { rootMargin: "800px 0px" });
    const ro = new ResizeObserver(() => g.resize());
    near.observe(stage.current!);
    io.observe(stage.current!);
    ro.observe(stage.current!);
    return () => { io.disconnect(); near.disconnect(); ro.disconnect(); window.clearTimeout(timer); g.destroy(); };
  }, []);

  function pick(i: number) {
    setOn(i);
    if (mode === "win") setMode("idle");
    game.current?.enter(i);
  }
  function play(i: number) {
    setOn(i);
    setFrom(i);
    game.current?.enter(i);
    game.current?.start();
    setMode("run");
    stage.current?.focus({ preventScroll: true });
  }
  function onKey(e: React.KeyboardEvent) {
    if (mode !== "run" || (e.code !== "Space" && e.code !== "ArrowUp")) return;
    e.preventDefault(); // Space would scroll the page
    if (!e.repeat) game.current?.jump();
  }

  return (
    <div className="gd-worlds">
      <div className="gd-tabs" role="group" aria-label="Choose a world">
        {WORLDS.map((x, i) => (
          <button key={x.id} type="button" aria-pressed={i === on} onClick={() => pick(i)}><b>{x.name}</b> <span>{x.days}</span></button>
        ))}
      </div>
      <div className={`gd-play is-${w.id}`}>
        <div
          className={`gd-stage is-${mode}`} ref={stage} tabIndex={mode === "run" ? 0 : -1} role="group"
          aria-label="Sheru Bhai game. Press Space to jump." onKeyDown={onKey}
          onPointerDown={() => game.current?.jump()}
        >
          <canvas ref={canvas} aria-hidden="true" />
          {mode === "run" ? (
            <>
              <p className="gd-score"><span>Coins</span> {coins}/{COINS[on]}</p>
              <p className="gd-banner" key={on} role="status">{on === from ? "Jump the homework!" : `Next: ${w.name}!`}</p>
            </>
          ) : null}
          {mode === "idle" ? (
            <div className="gd-start">
              <button type="button" className="btn" onClick={() => play(on)}>Play as Sheru Bhai</button>
              <p>Tap or press Space to jump</p>
            </div>
          ) : null}
          {mode === "win" ? (
            <div className="gd-win" role="status">
              <p>You win!</p>
              <p>Your child can build this game.</p>
              <div><Link className="btn" href={enroll}>Enroll Now</Link><button type="button" onClick={() => play(from)}>Play again</button></div>
            </div>
          ) : null}
        </div>
        <div className="gd-code">
          <p>{w.note}</p>
          <ol>
            {w.code.map((l, i) => <li key={i} className={`${l.kind ? `is-${l.kind}` : ""}${l.on && l.on === hot ? " is-on" : ""}`}><code>{l.text}</code></li>)}
          </ol>
        </div>
      </div>
    </div>
  );
}
