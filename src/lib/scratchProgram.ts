/**
 * Scratch Coding Course: course structure as provided by The Safya Academy.
 * 4 months, 8 modules (two per month), ending in the student's own platformer game.
 * Fees cover the full 4 months (monthly or one-time).
 */

export type Blk = { cat: "events" | "motion" | "looks" | "sound" | "control" | "sensing" | "vars" | "pen"; text: string; hat?: boolean };
export type Anim = "wave" | "costume" | "hop" | "walk" | "score" | "talk" | "repeat" | "levels" | "timer" | "glide" | "collect";

export interface Module {
  /** 1-based position in the course. */
  n: number;
  /** Short, child-friendly module name. */
  title: string;
  /** Plain description of the topic, for parents. */
  topic: string;
  icon: string; // sprite id
  isFinal?: boolean;
  /** What the child does in this module (plain language for parents). */
  detail: string;
  /** What they learn. */
  learn: string[];
  /** What they build. */
  build: string;
  /** A tiny example script shown in the preview. */
  blocks: Blk[];
  anim: Anim;
}

export interface Month {
  n: 1 | 2 | 3 | 4;
  theme: string;
  goal: string;
  modules: [Module, Module];
}

const M: Module[] = [
  {
    n: 1, title: "Hello, Scratch!", topic: "Getting started and basic coding", icon: "i-code", anim: "wave",
    detail: "Explores the Scratch editor, sprites and the stage, then snaps together a first working script.",
    learn: ["The Scratch editor, sprites and the stage", "Starting a script with the green flag", "Motion and speech blocks", "Saving and reopening a project"],
    build: "A sprite that says hello and spins on the stage",
    blocks: [{ cat: "events", text: "when flag clicked", hat: true }, { cat: "looks", text: "say Hello!" }, { cat: "motion", text: "turn 15 degrees" }],
  },
  {
    n: 2, title: "Bring Characters to Life", topic: "Characters, backgrounds and animations", icon: "i-sparkle", anim: "costume",
    detail: "Designs characters and backdrops, then brings them to life by switching costumes.",
    learn: ["Choosing and drawing sprites", "Backdrops and simple scenes", "Costume-by-costume animation", "Timing with wait and forever"],
    build: "An animated character in a scene of their own",
    blocks: [{ cat: "events", text: "when flag clicked", hat: true }, { cat: "control", text: "forever" }, { cat: "looks", text: "next costume" }, { cat: "control", text: "wait 0.2 seconds" }],
  },
  {
    n: 3, title: "Move, Jump & Play", topic: "Making characters move, jump and interact", icon: "i-hand", anim: "hop",
    detail: "Uses keyboard controls so characters walk, jump and react when they meet other sprites.",
    learn: ["Arrow-key controls", "X and Y positions on the stage", "Jumping with change y", "Reacting when sprites touch"],
    build: "A character they can walk and jump with the keyboard",
    blocks: [{ cat: "events", text: "when space key pressed", hat: true }, { cat: "motion", text: "change y by 60" }, { cat: "control", text: "wait 0.3 seconds" }, { cat: "motion", text: "change y by -60" }],
  },
  {
    n: 4, title: "Build Your First Game", topic: "Creating 2D games", icon: "i-gamepad", anim: "walk",
    detail: "Builds first complete 2D games with a goal, obstacles and win or lose rules.",
    learn: ["Giving a game a goal", "Obstacles and moving hazards", "Win and lose rules with if blocks", "Stopping and restarting a game"],
    build: "A complete mini game with a goal and obstacles",
    blocks: [{ cat: "events", text: "when right arrow pressed", hat: true }, { cat: "motion", text: "move 10 steps" }, { cat: "sensing", text: "if touching Flag?" }, { cat: "looks", text: "say You win!" }],
  },
  {
    n: 5, title: "Score, Sound & Level Up", topic: "Adding scores, sounds and game levels", icon: "i-star", anim: "score",
    detail: "Adds score counters, sound effects and new levels that make games exciting.",
    learn: ["Variables for score and lives", "Sound effects at the right moment", "Moving to the next level", "Making a game harder step by step"],
    build: "A collecting game with a score and a second level",
    blocks: [{ cat: "events", text: "when this sprite clicked", hat: true }, { cat: "vars", text: "change score by 1" }, { cat: "sound", text: "start sound Pop" }],
  },
  {
    n: 6, title: "Tell Your Own Story", topic: "Creating interactive stories and fun activities", icon: "i-book", anim: "talk",
    detail: "Writes interactive stories with dialogue and scene changes, plus fun mini activities.",
    learn: ["Dialogue between characters", "Changing scenes with broadcast", "Asking questions and using answers", "Planning a story from start to end"],
    build: "An interactive story with characters and scene changes",
    blocks: [{ cat: "events", text: "when flag clicked", hat: true }, { cat: "looks", text: "say Hi Nova! for 2 seconds" }, { cat: "events", text: "broadcast next scene" }],
  },
  {
    n: 7, title: "Game Lab", topic: "Developing different games through practice", icon: "i-repeat", anim: "repeat",
    detail: "Practises by building many different games, becoming faster and more independent each time.",
    learn: ["Turning an idea into a plan", "Reusing scripts they already know", "Finding and fixing bugs", "Working with less help each time"],
    build: "Several different games, each built more independently",
    blocks: [{ cat: "control", text: "repeat 10" }, { cat: "motion", text: "glide to random position" }, { cat: "vars", text: "change score by 1" }],
  },
  {
    n: 8, title: "Final Boss: Your Own Platformer", topic: "Plan, build and present a 2D platformer game", icon: "i-trophy", anim: "levels", isFinal: true,
    detail: "Plans, builds and presents their own 2D platformer game from start to finish.",
    learn: ["Planning the game idea", "Platforms, scores and levels", "Testing and fixing", "Presenting it to the class"],
    build: "Their own 2D platformer game, presented in class",
    blocks: [],
  },
];

export const MODULES: Module[] = M;

export const MONTHS: Month[] = [
  { n: 1, theme: "First steps", goal: "From the very first block to characters that move and change.", modules: [M[0], M[1]] },
  { n: 2, theme: "Games begin", goal: "Keyboard controls, then a first complete game.", modules: [M[2], M[3]] },
  { n: 3, theme: "Level up", goal: "Scores, sounds, levels and interactive stories.", modules: [M[4], M[5]] },
  { n: 4, theme: "Their own game", goal: "Practice on many games, then a final project of their own.", modules: [M[6], M[7]] },
];

export const PROJECT_RANGE = "50–70";
export const CERT_PASS_MARK = 75;
