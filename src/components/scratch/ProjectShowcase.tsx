"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Kind = "Game" | "Animation" | "Story" | "Interactive App";

const TABS: { id: string; num: string; title: string; sub: string; kind: Kind }[] = [
  // Easiest first, in the order the course teaches them.
  { id: "story", num: "01", title: "Animated Stories", sub: "Characters that talk", kind: "Story" },
  { id: "art", num: "02", title: "Creative Animations", sub: "Patterns and effects", kind: "Animation" },
  { id: "move", num: "03", title: "Character Movement", sub: "Control with arrow keys", kind: "Interactive App" },
  { id: "score", num: "04", title: "Score-Based Games", sub: "Play it right here", kind: "Game" },
  { id: "quiz", num: "05", title: "Quiz App", sub: "Ask, answer, score", kind: "Interactive App" },
  { id: "game", num: "06", title: "Platform Games", sub: "Jump, dodge and win", kind: "Game" },
];

const KIND_CLASS: Record<Kind, string> = { Game: "k-game", Animation: "k-anim", Story: "k-story", "Interactive App": "k-app" };

function Window({ name, children, playable }: { name: string; children: React.ReactNode; playable?: boolean }) {
  return (
    <div className="stage-window">
      <div className="sw-bar">
        <span className="sw-run"><svg><use href="#i-flag" /></svg><svg><use href="#i-stop" /></svg></span>
        <span className="sw-name">{name}</span>
        {playable ? <span className="sx-try">Try it</span> : null}
      </div>
      {children}
    </div>
  );
}

function StarCatcher() {
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [pops, setPops] = useState<{ id: number; x: number; y: number }[]>([]);
  const starRef = useRef<HTMLButtonElement>(null);
  const hints = ["Click the star as fast as you can!", "Nice! Keep going…", "You’re fast!", "Great reflexes!", "That’s how a game works: click → score changes!"];

  useEffect(() => {
    try { setBest(parseInt(localStorage.getItem("safya-best") || "0", 10) || 0); } catch { /* ignore */ }
  }, []);

  function hit() {
    const next = score + 1;
    setScore(next);
    if (next > best) {
      setBest(next);
      try { localStorage.setItem("safya-best", String(next)); } catch { /* ignore */ }
    }
    const id = Date.now();
    setPops((p) => [...p, { id, x: pos.x, y: pos.y }]);
    window.setTimeout(() => setPops((p) => p.filter((q) => q.id !== id)), 800);
    setPos({ x: 10 + Math.random() * 80, y: 22 + Math.random() * 56 });
    const star = starRef.current;
    if (star) { star.classList.remove("pop"); void star.offsetWidth; star.classList.add("pop"); }
  }

  return (
    <div className="sw-stage play-stage">
      <svg viewBox="0 0 480 280" className="scene" aria-hidden="true">
        <rect width="480" height="280" fill="#E6F0FF" />
        <circle cx="70" cy="60" r="40" fill="#D5E6FF" /><circle cx="420" cy="220" r="60" fill="#D5E6FF" /><circle cx="380" cy="50" r="18" fill="#D5E6FF" />
      </svg>
      <div className="play-hud"><span>score <b>{score}</b></span><span>best <b>{best}</b></span></div>
      <button
        ref={starRef}
        className="play-star"
        type="button"
        aria-label={`Catch the star to score a point. Score ${score}`}
        style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
        onClick={hit}
      >
        <svg><use href="#i-star-fill" /></svg>
      </button>
      {pops.map((p) => (
        <span key={p.id} className="score-plus" style={{ left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%, -100%)" }}>+1</span>
      ))}
      <p className="play-hint" aria-live="polite">{hints[Math.min(Math.ceil(score / 4), hints.length - 1)]}</p>
    </div>
  );
}

const QUESTIONS = [
  { q: "What is 7 × 6?", options: ["36", "42", "48"], answer: "42" },
  { q: "Which block makes a sprite repeat actions?", options: ["forever", "say", "costume"], answer: "forever" },
  { q: "How many sides does a hexagon have?", options: ["5", "6", "8"], answer: "6" },
];

function QuizApp() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const done = i >= QUESTIONS.length;
  const cur = QUESTIONS[Math.min(i, QUESTIONS.length - 1)];

  function pick(o: string) {
    if (picked) return;
    setPicked(o);
    if (o === cur.answer) setScore((s) => s + 1);
    window.setTimeout(() => { setPicked(null); setI((n) => n + 1); }, 900);
  }

  return (
    <div className="sw-stage sx-quiz">
      <div className="sx-quiz-top">
        <span className="sx-quiz-pill">question <b>{Math.min(i + 1, QUESTIONS.length)}/{QUESTIONS.length}</b></span>
        <span className="sx-quiz-pill alt">score <b>{score}</b></span>
      </div>
      <div className="sx-quiz-body" aria-live="polite">
        <svg className="sx-quiz-sprite" aria-hidden="true"><use href="#nova" /></svg>
        {done ? (
          <div className="sx-quiz-bubble">
            <b>You scored {score}/{QUESTIONS.length}!</b>
            <button type="button" className="sx-quiz-restart" onClick={() => { setI(0); setScore(0); }}>Play again</button>
          </div>
        ) : (
          <div className="sx-quiz-bubble">
            <b>{cur.q}</b>
            <div className="sx-quiz-opts">
              {cur.options.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => pick(o)}
                  className={picked ? (o === cur.answer ? "is-right" : o === picked ? "is-wrong" : "") : ""}
                  disabled={!!picked}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Spiro() {
  const shapes = useMemo(() => {
    const ellipses = Array.from({ length: 12 }, (_, i) => (
      <ellipse key={`e${i}`} cx="52" cy="0" rx="52" ry="17" fill="none" stroke={`hsl(${i * 30} 90% 64%)`} strokeWidth="3" transform={`rotate(${i * 30})`} />
    ));
    const dots = Array.from({ length: 24 }, (_, j) => {
      const a = (j / 24) * Math.PI * 2;
      return <circle key={`c${j}`} cx={(Math.cos(a) * 118).toFixed(1)} cy={(Math.sin(a) * 118).toFixed(1)} r={j % 2 ? 3 : 5} fill={`hsl(${j * 15} 90% 66%)`} />;
    });
    return [...ellipses, ...dots];
  }, []);
  return <g className="spiro">{shapes}</g>;
}

export default function ProjectShowcase() {
  const [active, setActive] = useState(TABS[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  function activate(id: string, focus: boolean) {
    setActive(id);
    const tab = tabRefs.current[id];
    if (!tab) return;
    if (focus) tab.focus();
    const list = tab.parentElement;
    if (list && list.scrollWidth > list.clientWidth) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      list.scrollTo({ left: tab.offsetLeft - 8, behavior: reduce ? "auto" : "smooth" });
    }
  }

  function onKey(e: React.KeyboardEvent, i: number) {
    let idx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") idx = (i + 1) % TABS.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") idx = (i - 1 + TABS.length) % TABS.length;
    if (e.key === "Home") idx = 0;
    if (e.key === "End") idx = TABS.length - 1;
    if (idx !== null) { e.preventDefault(); activate(TABS[idx].id, true); }
  }

  const panel = (id: string, title: string, kind: Kind, body: React.ReactNode, info: React.ReactNode) => (
    <div className={`proj-panel${active === id ? " is-active" : ""}`} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={active !== id} key={id}>
      {body}
      <div className="panel-info">
        <span className={`sx-kind ${KIND_CLASS[kind]}`}>{kind}</span>
        <h3>{title}</h3>
        {info}
      </div>
    </div>
  );

  return (
    <div className="projects sx-projects reveal">
      <div className="proj-tabs" role="tablist" aria-label="Example project types">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { tabRefs.current[t.id] = el; }}
            className={`proj-tab${active === t.id ? " is-active" : ""}`}
            role="tab"
            id={`tab-${t.id}`}
            aria-controls={`panel-${t.id}`}
            aria-selected={active === t.id}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => activate(t.id, false)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="pt-num">{t.num}</span>
            <span className="pt-text"><b>{t.title}</b><small>{t.sub}</small></span>
            <span className={`sx-kind sm ${KIND_CLASS[t.kind]}`}>{t.kind === "Interactive App" ? "App" : t.kind}</span>
          </button>
        ))}
      </div>

      <div className="proj-panels">
        {panel("game", "Platform Games", "Game",
          <Window name="Cat’s Jump Adventure">
            <div className="sw-stage">
              <svg viewBox="0 0 480 280" className="scene" role="img" aria-label="A platform game where a robot jumps over crates">
                <rect width="480" height="280" fill="#CFE3FF" />
                <g className="drift"><ellipse cx="90" cy="60" rx="34" ry="12" fill="#fff" /><ellipse cx="106" cy="52" rx="20" ry="14" fill="#fff" /><ellipse cx="330" cy="44" rx="28" ry="10" fill="#fff" /><ellipse cx="344" cy="37" rx="16" ry="12" fill="#fff" /></g>
                <path d="M0 210 Q80 170 160 205 T320 200 T480 196 V280 H0z" fill="#A9D8A0" />
                <rect y="226" width="480" height="54" fill="#7FCB7A" />
                <rect y="226" width="480" height="8" fill="#5DB35A" />
                <g className="crate"><rect x="0" y="194" width="32" height="32" rx="4" fill="#C98A4B" stroke="#9A6430" strokeWidth="3" /><path d="M4 198l24 24M28 198L4 222" stroke="#9A6430" strokeWidth="3" /></g>
                <g className="coin-row"><use href="#i-star-fill" x="250" y="110" width="26" height="26" /><use href="#i-star-fill" x="300" y="110" width="26" height="26" /><use href="#i-star-fill" x="350" y="110" width="26" height="26" /></g>
                <g className="jumper"><use href="#cat" x="80" y="160" width="56" height="66" /></g>
              </svg>
              <span className="stage-hud">Lives ♥♥♥</span>
            </div>
          </Window>,
          <>
            <p>Students build games players can actually control: jumping, dodging obstacles and collecting rewards.</p>
            <div className="script mini">
              <div className="blk hat events sm">when <span className="pill key">space</span> key pressed</div>
              <div className="blk control sm">repeat <span className="pill">10</span></div>
              <div className="blk motion sm">change y by <span className="pill">12</span></div>
            </div>
            <p className="learns"><b>Concepts:</b> events, loops, coordinates</p>
          </>,
        )}

        {panel("story", "Animated Stories", "Story",
          <Window name="A Trip to the Moon">
            <div className="sw-stage">
              <svg viewBox="0 0 480 280" className="scene" role="img" aria-label="An animated story with two characters talking under the night sky">
                <rect width="480" height="280" fill="#1B2A5C" />
                <g className="twinkle"><circle cx="40" cy="40" r="2" fill="#fff" /><circle cx="120" cy="80" r="1.6" fill="#fff" /><circle cx="210" cy="30" r="2.2" fill="#fff" /><circle cx="420" cy="60" r="1.8" fill="#fff" /><circle cx="300" cy="100" r="1.4" fill="#fff" /><circle cx="460" cy="130" r="2" fill="#fff" /></g>
                <circle cx="380" cy="70" r="34" fill="#FFE7A3" /><circle cx="368" cy="62" r="6" fill="#F1D27E" /><circle cx="392" cy="82" r="4" fill="#F1D27E" />
                <ellipse cx="240" cy="290" rx="320" ry="70" fill="#3A4C86" />
                <use href="#cat" x="110" y="160" width="62" height="74" />
                <use href="#nova" x="300" y="166" width="62" height="70" />
                <g className="bubble b1"><rect x="40" y="96" width="170" height="46" rx="14" fill="#fff" /><path d="M130 140l12 16 4-16z" fill="#fff" /><text x="125" y="125" textAnchor="middle" fontSize="15" fontFamily="var(--font-body), sans-serif" fontWeight="600" fill="#0F1B3D">Hi Nova! Where to?</text></g>
                <g className="bubble b2"><rect x="250" y="100" width="190" height="46" rx="14" fill="#fff" /><path d="M320 144l12 16 4-16z" fill="#fff" /><text x="345" y="129" textAnchor="middle" fontSize="15" fontFamily="var(--font-body), sans-serif" fontWeight="600" fill="#0F1B3D">Let’s visit the moon!</text></g>
              </svg>
            </div>
          </Window>,
          <>
            <p>Children write their own stories and bring characters to life with dialogue, scene changes and timing.</p>
            <div className="script mini">
              <div className="blk hat events sm">when <svg className="flag-ico"><use href="#i-flag" /></svg> clicked</div>
              <div className="blk looks sm">say <span className="pill">Hi Nova!</span> for <span className="pill">2</span> secs</div>
              <div className="blk events sm">broadcast <span className="pill drop">reply</span></div>
            </div>
            <p className="learns"><b>Concepts:</b> sequencing, timing, messages</p>
          </>,
        )}

        {panel("move", "Character Movement", "Interactive App",
          <Window name="Explore the Garden">
            <div className="sw-stage">
              <svg viewBox="0 0 480 280" className="scene" role="img" aria-label="A robot moving around a garden path controlled by arrow keys">
                <rect width="480" height="280" fill="#BFE3B4" />
                <rect x="70" y="70" width="320" height="140" rx="24" fill="none" stroke="#E8D7A8" strokeWidth="34" />
                <rect x="70" y="70" width="320" height="140" rx="24" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="4 12" opacity=".8" />
                <circle cx="230" cy="140" r="34" fill="#8FD07F" /><circle cx="214" cy="128" r="9" fill="#FF8A9B" /><circle cx="246" cy="136" r="9" fill="#FFC531" /><circle cx="228" cy="156" r="9" fill="#9F8CFF" />
                <circle cx="440" cy="40" r="16" fill="#8FD07F" /><circle cx="30" cy="250" r="20" fill="#8FD07F" />
                <g className="walker"><use href="#cat" x="-22" y="-28" width="44" height="52" /></g>
              </svg>
              <div className="keys" aria-hidden="true">
                <span className="key k-up">↑</span>
                <span className="key k-left">←</span><span className="key k-down">↓</span><span className="key k-right">→</span>
              </div>
            </div>
          </Window>,
          <>
            <p>Students learn how characters move on screen using arrow keys, directions and coordinates.</p>
            <div className="script mini">
              <div className="blk hat events sm">when <span className="pill key">right arrow</span> key pressed</div>
              <div className="blk motion sm">point in direction <span className="pill">90</span></div>
              <div className="blk motion sm">move <span className="pill">10</span> steps</div>
            </div>
            <p className="learns"><b>Concepts:</b> x/y coordinates, direction, input</p>
          </>,
        )}

        {panel("score", "Score-Based Games", "Game",
          <Window name="Star Catcher" playable><StarCatcher /></Window>,
          <>
            <p>Scores, timers and levels make games exciting, and teach children how programs remember and update information.</p>
            <div className="script mini">
              <div className="blk hat events sm">when this sprite clicked</div>
              <div className="blk vars sm">change <span className="pill drop">score</span> by <span className="pill">1</span></div>
              <div className="blk motion sm">go to <span className="pill drop">random position</span></div>
            </div>
            <p className="learns"><b>Concepts:</b> variables, randomness, game logic</p>
          </>,
        )}

        {panel("quiz", "Quiz App", "Interactive App",
          <Window name="Nova’s Quiz" playable><QuizApp /></Window>,
          <>
            <p>Interactive apps ask the user questions, check the answers and keep score, just like real quiz apps.</p>
            <div className="script mini">
              <div className="blk sensing sm">ask <span className="pill">What is 7 × 6?</span> and wait</div>
              <div className="cblk control sm"><div className="c-top">if <span className="pill hex">answer = 42</span> then</div><div className="c-inner"><div className="blk vars sm">change <span className="pill drop">score</span> by <span className="pill">1</span></div></div><div className="c-bottom"></div></div>
            </div>
            <p className="learns"><b>Concepts:</b> input, conditions, variables</p>
          </>,
        )}

        {panel("art", "Creative Animations", "Animation",
          <Window name="Spinning Flower Pattern">
            <div className="sw-stage">
              <svg viewBox="0 0 480 280" className="scene" role="img" aria-label="A colorful rotating pattern drawn with code">
                <rect width="480" height="280" fill="#0F1B3D" />
                <g transform="translate(240 140)"><Spiro /></g>
                <circle cx="240" cy="140" r="10" fill="#FFC531" />
              </svg>
            </div>
          </Window>,
          <>
            <p>Using loops and the pen tool, simple code turns into beautiful moving patterns and visual effects.</p>
            <div className="script mini">
              <div className="blk control sm">repeat <span className="pill">12</span></div>
              <div className="blk pen sm">change pen color by <span className="pill">10</span></div>
              <div className="blk motion sm">turn ↻ <span className="pill">30</span> degrees</div>
            </div>
            <p className="learns"><b>Concepts:</b> loops, angles, patterns</p>
          </>,
        )}
      </div>
    </div>
  );
}
