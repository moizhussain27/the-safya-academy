"use client";

import { useEffect, useRef, useState } from "react";
import { GAME_MODULE_COUNT, GAME_MONTHS } from "@/lib/gameCreatorProgram";

const MODULES = GAME_MONTHS.flatMap((m) => m.modules);

/* Practice happens in different kinds of games, so some modules show another game. */
const OTHER: Record<number, { src: string; game: string }> = {
  1: { src: "rm-town-build", game: "Sheru Town" },
  2: { src: "rm-seas-map", game: "Sheru Seas" },
  3: { src: "game-town-1600", game: "Sheru Town" },
  4: { src: "rm-sky-checkpoint", game: "Sky Dash" },
  5: { src: "game-tower-1600", game: "Don’t Look Down" },
  6: { src: "rm-egg-menu", game: "Egg Chor" },
  7: { src: "game-egg-1600", game: "Egg Chor" },
  8: { src: "rm-sky-night", game: "Sky Dash" },
  9: { src: "rm-garden-shop", game: "Sabzi King" },
  10: { src: "game-seas-1600", game: "Sheru Seas" },
  11: { src: "rm-sky-phone", game: "Sky Dash" },
  12: { src: "game-garden-1600", game: "Sabzi King" },
};
const pic = (n: number) => OTHER[n] ? `/assets/camp/${OTHER[n].src}.webp` : `/assets/camp/stage-${n}.webp`;

/** The 6-month roadmap. The picture changes with each module: their own game, and practice in other kinds of games. */
export default function GrowGame() {
  const [on, setOn] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = [...(root.current?.querySelectorAll<HTMLElement>("[data-mod]") ?? [])];
    let raf = 0;
    const pick = () => {
      raf = 0;
      // On phones the picture is pinned above the text, so the reading line sits lower.
      const line = window.innerHeight * (window.innerWidth <= 900 ? 0.68 : 0.5);
      let best = 0;
      items.forEach((el, i) => { if (el.getBoundingClientRect().top <= line) best = i; });
      setOn(best);
    };
    const queue = () => { raf ||= requestAnimationFrame(pick); };
    pick();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, []);

  const now = MODULES[on];
  const go = (i: number) => {
    const el = root.current?.querySelector<HTMLElement>(`[data-mod="${i + 1}"]`);
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - window.innerHeight * (window.innerWidth <= 900 ? 0.6 : 0.3), behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <div className="gg" ref={root}>
      <div className="gg-stage">
        <div className="gg-screen">
          {MODULES.map((m, i) => (i <= on + 1 ? <img key={m.n} src={pic(m.n)} width={1200} height={752} alt={i === on ? `Example game for module ${m.n}: ${m.title}` : ""} aria-hidden={i !== on} className={i <= on ? "is-on" : ""} loading="lazy" decoding="async" /> : null))}
          <p className="gg-game" key={now.n}>{OTHER[now.n] ? OTHER[now.n].game : "Their own game"}</p>
        </div>
        <div className="gg-track" role="group" aria-label="Jump to a module">
          {MODULES.map((m, i) => (
            <button key={m.n} type="button" className={i <= on ? "is-on" : ""} aria-current={i === on ? "step" : undefined} aria-label={`Module ${m.n}: ${m.title}`} onClick={() => go(i)}><span>{m.n}</span></button>
          ))}
        </div>
        <pre className="gg-code" aria-hidden="true"><code key={now.n}>{now.code ?? "-- No code yet. This month is all building."}</code></pre>
      </div>
      <ol className="gg-months">
        {GAME_MONTHS.map((mo) => (
          <li key={mo.n}>
            <h3><span>Month {mo.n}</span>{mo.theme}</h3>
            {mo.modules.map((m) => (
              <article key={m.n} data-mod={m.n} className={on === m.n - 1 ? "is-on" : undefined}>
                <h4>{m.title}</h4>
                <p>{m.text}</p>
                <ul>{m.learn.map((l) => <li key={l}>{l}</li>)}</ul>
                <p className="gg-result"><span>They finish with</span> {m.result}</p>
              </article>
            ))}
          </li>
        ))}
      </ol>
      <p className="sr-only">{GAME_MODULE_COUNT} modules in total.</p>
    </div>
  );
}
