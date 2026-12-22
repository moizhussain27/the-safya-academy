"use client";

import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { MODULES, type Anim, type Module } from "@/lib/scratchProgram";
import { PlatformerScene } from "./GameScenes";

const ease = [0.22, 0.8, 0.24, 1] as const;

/** Small "stage" that acts out what the module teaches. Purely decorative. */
function MiniStage({ anim }: { anim: Anim }) {
  const [tick, setTick] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || (anim !== "score" && anim !== "timer")) return;
    const id = window.setInterval(() => setTick((t) => t + 1), anim === "timer" ? 1000 : 1300);
    return () => window.clearInterval(id);
  }, [anim, reduce]);

  const score = (tick % 9) + 1;
  const timer = 60 - (tick % 60);

  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={`sx-mini sx-mini-${anim}`} aria-hidden="true">
      <rect className="sx-mini-sky" width="320" height="180" />
      <circle cx="276" cy="34" r="16" fill="#FFE29A" />
      <g className="drift"><ellipse cx="80" cy="36" rx="22" ry="8" fill="#fff" /><ellipse cx="92" cy="30" rx="13" ry="9" fill="#fff" /></g>
      <rect y="138" width="320" height="42" fill="#7FCB7A" />
      <rect y="138" width="320" height="6" fill="#5DB35A" />

      {anim === "walk" && (
        <>
          {/* The crate stays put; the cat jumps over it and reaches the flag. */}
          <g className="sx-m-crate"><rect x="150" y="112" width="26" height="26" rx="3" fill="#C98A4B" stroke="#9A6430" strokeWidth="2.5" /><path d="M153 115l20 20M173 115l-20 20" stroke="#9A6430" strokeWidth="2" /></g>
          <g className="sx-m-goal"><rect x="292" y="86" width="3" height="52" fill="#0F1B3D" /><path d="M295 88h20l-6 8 6 8h-20z" fill="#FF8C1A" /></g>
          <g className="sx-m-win"><rect x="104" y="20" width="112" height="30" rx="10" fill="#0F1B3D" /><text x="160" y="40" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFD43B" fontFamily="sans-serif">You win!</text></g>
        </>
      )}
      {(anim === "score" || anim === "collect" || anim === "repeat") && (
        <g className="sx-m-stars">
          <use href="#i-star-fill" x="150" y="70" width="22" height="22" />
          <use href="#i-star-fill" x="200" y="86" width="22" height="22" />
          <use href="#i-star-fill" x="250" y="66" width="22" height="22" />
        </g>
      )}
      {anim === "talk" && <use href="#nova" x="220" y="86" width="46" height="52" />}

      {anim === "costume" ? (
        <g className="sx-m-costume">
          <use className="c-a" href="#cat" x="136" y="80" width="48" height="58" />
          <use className="c-b" href="#nova" x="136" y="84" width="48" height="54" />
        </g>
      ) : (
        <g className="sx-m-actor"><use href="#cat" x="40" y="82" width="46" height="56" /></g>
      )}

      {anim === "wave" && (
        <g className="sx-m-bubble"><rect x="90" y="52" width="74" height="28" rx="10" fill="#fff" /><path d="M98 78l-6 10 14-8z" fill="#fff" /><text x="127" y="71" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F1B3D" fontFamily="sans-serif">Hello!</text></g>
      )}
      {anim === "talk" && (
        <>
          <g className="bubble b1"><rect x="20" y="44" width="110" height="28" rx="10" fill="#fff" /><text x="75" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F1B3D" fontFamily="sans-serif">Hi Nova!</text></g>
          <g className="bubble b2"><rect x="176" y="40" width="124" height="28" rx="10" fill="#fff" /><text x="238" y="59" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F1B3D" fontFamily="sans-serif">Next scene!</text></g>
        </>
      )}
      {anim === "score" && (
        <><rect x="10" y="10" width="76" height="22" rx="6" fill="#FF8C1A" /><text x="48" y="25" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" fontFamily="sans-serif">score {score}</text></>
      )}
      {anim === "timer" && (
        <><rect x="10" y="10" width="84" height="22" rx="6" fill="#FFAB19" /><text x="52" y="25" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F1B3D" fontFamily="sans-serif">⏱ 0:{String(timer).padStart(2, "0")}</text>
          <rect x="226" y="10" width="84" height="22" rx="6" fill="#fff" /><text x="268" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1D5BF0" fontFamily="sans-serif">▶ START</text></>
      )}
      {anim === "levels" && (
        <><rect className="sx-m-level" x="10" y="10" width="76" height="22" rx="6" fill="#9966FF" /><text className="sx-m-level-t" x="48" y="25" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" fontFamily="sans-serif">LEVEL 2</text>
          <rect x="190" y="104" width="54" height="10" rx="3" fill="#FFAB19" /><rect x="252" y="80" width="54" height="10" rx="3" fill="#4C97FF" /></>
      )}
    </svg>
  );
}

function Script({ m }: { m: Module }) {
  const reduce = useReducedMotion();
  return (
    <div className="script sx-preview-script">
      {m.blocks.map((b, i) => (
        <motion.div
          key={b.text + i}
          className={`blk sm ${b.cat}${b.hat ? " hat" : ""}`}
          initial={reduce ? false : { opacity: 0, x: 26, y: -10, rotate: -4 }}
          animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
          transition={{ duration: 0.45, delay: 0.15 + i * 0.12, ease }}
        >
          {b.text}
        </motion.div>
      ))}
    </div>
  );
}

export default function ModulePreview({ module: m }: { module: Module }) {
  const reduce = useReducedMotion();

  return (
    <div className="sx-preview" aria-live="polite">
      <div className="sw-bar">
        <span className="sw-run"><svg><use href="#i-flag" /></svg><svg><use href="#i-stop" /></svg></span>
        <span className="sw-name">{m.isFinal ? "Final project" : `Module ${m.n}`}</span>
        <span className="sx-preview-steps" aria-hidden="true">
          {MODULES.map((x) => <i key={x.n} className={x.n < m.n ? "done" : x.n === m.n ? "on" : ""} />)}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={m.n}
          className="sx-preview-body"
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25, ease }}
        >
          <div className={`sx-preview-stage${m.isFinal ? " is-final" : ""}`}>
            {m.isFinal ? <PlatformerScene /> : <MiniStage anim={m.anim} />}
          </div>
          {m.blocks.length ? <div className="sx-preview-info"><Script m={m} /></div> : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
