/**
 * Scratch Coding Program — course structure as provided by The Safya Academy.
 * The program runs 8 months: Stage 1 (months 1–4) then Stage 2 (months 5–8).
 * Fees cover the full 8 months (monthly or one-time).
 */

export type Blk = { cat: "events" | "motion" | "looks" | "sound" | "control" | "sensing" | "vars" | "pen"; text: string; hat?: boolean };
export type Anim = "wave" | "costume" | "hop" | "walk" | "score" | "talk" | "repeat" | "levels" | "timer" | "glide" | "collect";

export interface Module {
  title: string;
  icon: string; // sprite id
  isFinal?: boolean;
  /** What the child does in this module (plain language for parents). */
  detail: string;
  /** A tiny example script shown in the preview. */
  blocks: Blk[];
  anim: Anim;
}

export interface Stage {
  id: "foundation" | "advanced";
  number: 1 | 2;
  name: string;
  months: string;
  monthRange: [number, number];
  journey: string; // "from → to"
  status: string;
  optional: boolean;
  summary: string;
  modules: Module[];
  finalProject: string;
}

export const STAGES: Stage[] = [
  {
    id: "foundation",
    number: 1,
    name: "Scratch Fundamentals",
    months: "4 months",
    monthRange: [1, 4],
    journey: "Beginner → Independent Game Creator",
    status: "Months 1–4",
    optional: false,
    summary: "Students go from their very first block to designing and building their own 2D game.",
    modules: [
      { title: "Introduction to Scratch and Basic Coding", icon: "i-code", anim: "wave", detail: "Explores the Scratch editor, sprites and the stage, then snaps together a first working script.", blocks: [{ cat: "events", text: "when flag clicked", hat: true }, { cat: "looks", text: "say Hello!" }, { cat: "motion", text: "turn 15 degrees" }] },
      { title: "Creating Characters, Backgrounds and Animations", icon: "i-sparkle", anim: "costume", detail: "Designs characters and backdrops, then brings them to life by switching costumes.", blocks: [{ cat: "events", text: "when flag clicked", hat: true }, { cat: "control", text: "forever" }, { cat: "looks", text: "next costume" }, { cat: "control", text: "wait 0.2 seconds" }] },
      { title: "Making Characters Move, Jump and Interact", icon: "i-hand", anim: "hop", detail: "Uses keyboard controls so characters walk, jump and react when they meet other sprites.", blocks: [{ cat: "events", text: "when space key pressed", hat: true }, { cat: "motion", text: "change y by 60" }, { cat: "control", text: "wait 0.3 seconds" }, { cat: "motion", text: "change y by -60" }] },
      { title: "Creating 2D Games using Scratch", icon: "i-gamepad", anim: "walk", detail: "Builds first complete 2D games with a goal, obstacles and win or lose rules.", blocks: [{ cat: "events", text: "when right arrow pressed", hat: true }, { cat: "motion", text: "move 10 steps" }, { cat: "sensing", text: "if touching Crate?" }, { cat: "control", text: "stop all" }] },
      { title: "Adding Scores, Sounds and Game Levels", icon: "i-star", anim: "score", detail: "Adds score counters, sound effects and new levels that make games exciting.", blocks: [{ cat: "events", text: "when this sprite clicked", hat: true }, { cat: "vars", text: "change score by 1" }, { cat: "sound", text: "start sound Pop" }] },
      { title: "Creating Interactive Stories and Fun Activities", icon: "i-book", anim: "talk", detail: "Writes interactive stories with dialogue and scene changes, plus fun mini activities.", blocks: [{ cat: "events", text: "when flag clicked", hat: true }, { cat: "looks", text: "say Hi Nova! for 2 seconds" }, { cat: "events", text: "broadcast next scene" }] },
      { title: "Developing Different Games through Practice", icon: "i-repeat", anim: "repeat", detail: "Practises by building many different games, becoming faster and more independent each time.", blocks: [{ cat: "control", text: "repeat 10" }, { cat: "motion", text: "glide to random position" }, { cat: "vars", text: "change score by 1" }] },
      { title: "Final Project: Create Your Own 2D Adventure Game", icon: "i-trophy", isFinal: true, anim: "collect", detail: "Plans, builds and presents their own 2D adventure game from start to finish.", blocks: [] },
    ],
    finalProject: "Your Own 2D Adventure Game",
  },
  {
    id: "advanced",
    number: 2,
    name: "Advanced Scratch Development",
    months: "4 months",
    monthRange: [5, 8],
    journey: "Game Creator → Advanced Game Developer",
    status: "Months 5–8",
    optional: false,
    summary: "Building on Stage 1, students create bigger, more advanced games with levels, smarter logic and polish.",
    modules: [
      { title: "Creating More Advanced Games", icon: "i-gamepad", anim: "walk", detail: "Takes on bigger game projects with more sprites, rules and logic working together.", blocks: [{ cat: "events", text: "when flag clicked", hat: true }, { cat: "control", text: "forever" }, { cat: "sensing", text: "if touching Enemy?" }, { cat: "vars", text: "change lives by -1" }] },
      { title: "Designing Multiple Game Levels", icon: "i-repeat", anim: "levels", detail: "Designs several levels that get harder step by step, with the game moving between them.", blocks: [{ cat: "sensing", text: "if score > 10 then" }, { cat: "looks", text: "switch backdrop to Level 2" }, { cat: "vars", text: "set speed to 8" }] },
      { title: "Adding Timers, Game Menus and Challenges", icon: "i-clock", anim: "timer", detail: "Adds countdown timers, start menus and challenges that make games feel complete.", blocks: [{ cat: "vars", text: "set timer to 60" }, { cat: "control", text: "repeat until timer = 0" }, { cat: "vars", text: "change timer by -1" }] },
      { title: "Improving Game Design and Animations", icon: "i-sparkle", anim: "glide", detail: "Polishes how games look and feel with smoother movement and better animations.", blocks: [{ cat: "motion", text: "glide 1 secs to x: 120 y: 0" }, { cat: "looks", text: "change size by 10" }, { cat: "looks", text: "set ghost effect to 30" }] },
      { title: "Creating Games with Different Objectives", icon: "i-star", anim: "collect", detail: "Builds games with different goals, such as collecting, racing, surviving or solving puzzles.", blocks: [{ cat: "sensing", text: "if touching Star?" }, { cat: "vars", text: "change stars by 1" }, { cat: "looks", text: "hide" }] },
      { title: "Final Project: Build a Complete 2D Platformer Game", icon: "i-trophy", isFinal: true, anim: "levels", detail: "Designs and builds a complete 2D platformer game with levels, timers and menus.", blocks: [] },
    ],
    finalProject: "A Complete 2D Platformer Game",
  },
];

export const PROJECT_RANGE = "50–70";
export const CERT_PASS_MARK = 75;
