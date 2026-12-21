import "./tools.css";

const A = "/assets/camp/";
const TOOLS = [
  { id: "scratch", name: "Scratch", w: 586, h: 638, days: "Days 1 and 2", what: "Coding with blocks", learn: "How a program works: steps, loops, conditions and scores. The right first step for a beginner.", make: "A 2D game with score and lives", world: "world-scratch.svg", hero: "sheru-scratch-run.svg", foe: "monster-scratch.svg" },
  { id: "python", name: "Python", w: 480, h: 480, days: "Days 3 and 4", what: "Real written code", learn: "Variables, loops and if/else, in a language used by professional programmers.", make: "A space shooter game", world: "space-python.svg", hero: "", foe: "" },
  { id: "roblox", name: "Roblox", w: 480, h: 480, days: "Days 5 to 7", what: "3D game development", learn: "Building maps and coding in Lua, inside Roblox Studio, where Roblox games are made.", make: "Their own 3D Roblox game", world: "stage-8.webp", hero: "", foe: "" },
];

/** What the Winter Camp teaches, in one look: the three tools, each with the kind of game a child makes in it. */
export default function ToolBoard() {
  return (
    <ol className="tb">
      {TOOLS.map((t) => (
        <li key={t.id} className={`is-${t.id}`}>
          <div className="tb-game" aria-hidden="true">
            {t.id === "roblox"
              ? <video className="tb-world" src={`${A}roblox-game.mp4`} poster={A + t.world} width={1280} height={720} autoPlay muted loop playsInline preload="metadata" />
              : <img className="tb-world" src={A + t.world} alt="" decoding="async" />}
            {t.hero ? (
              <>
                <img className="tb-hero" src={A + t.hero} alt="" decoding="async" />
                <img className="tb-foe" src={A + t.foe} alt="" decoding="async" />
                <i /><i /><i />
                <b className="tb-score">Score 3</b>
              </>
            ) : null}
            {t.id === "python" ? <><img className="tb-lives" src={`${A}arcade-hearts.svg`} alt="" /><b className="tb-score">SCORE 120</b></> : null}
          </div>
          <div className="tb-body">
            <img className="tb-logo" src={`/assets/tools/${t.id}.webp`} width={t.w} height={t.h} alt={`${t.name} logo`} decoding="async" />
            <p className="tb-days">{t.days}</p>
            <h3>{t.name}</h3>
            <p className="tb-what">{t.what}</p>
            <p>{t.learn}</p>
            <p className="tb-make">Your child makes <b>{t.make}</b></p>
          </div>
        </li>
      ))}
    </ol>
  );
}
