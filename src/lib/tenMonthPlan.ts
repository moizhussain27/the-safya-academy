/* The 10-month plan (TSACGD), month by month. `learn` and `build` follow the Scratch and the
   Roblox syllabus; `extra` is the step that only this plan has; `check` is a test for the certificate. */
export interface PlanMonth {
  n: number;
  tool: "scratch" | "roblox";
  title: string;
  learn: string;
  build: string[];
  extra: string;
  check?: string;
}

export const PLAN: PlanMonth[] = [
  { n: 1, tool: "scratch", title: "First steps in Scratch", learn: "The Scratch screen, sprites, backdrops, costumes and the green flag.", build: ["A sprite that says hello and spins", "An animated character in a scene they designed"], extra: "Your child plans one game of their own on paper: the hero, the goal and three levels." },
  { n: 2, tool: "scratch", title: "Controls and a first game", learn: "Arrow-key controls, jumping, sprites that touch, and rules for winning and losing.", build: ["A character they move and jump with the keyboard", "A complete mini game with a goal and obstacles"], extra: "The hero from their plan moves and jumps in Scratch for the first time." },
  { n: 3, tool: "scratch", title: "Score, sound, levels and stories", learn: "Variables for score and lives, sound effects, a second level, and scene changes.", build: ["A collecting game with a score and two levels", "An interactive story with dialogue and scene changes"], extra: "They write the story of their game: who the villain is and how it ends." },
  { n: 4, tool: "scratch", title: "Practice games and the final project", learn: "Turning an idea into a plan, reusing scripts, and finding and fixing bugs.", build: ["Several practice games, each with less help", "Their own 2D platformer, presented in class"], extra: "Their own game is finished in 2D, with a list of what to change in 3D.", check: "Scratch final exam: 75% or above" },
  { n: 5, tool: "roblox", title: "Roblox Studio and the first map", learn: "Moving around Roblox Studio, building with parts, and planning a level on paper.", build: ["Their first build in Roblox Studio", "A 3D map you can walk through from start to finish"], extra: "The first level of their 2D game is built again as a 3D map." },
  { n: 6, tool: "roblox", title: "First code in Lua", learn: "Scripts, variables, events, functions, and if and else.", build: ["A character that speaks", "An obstacle course with lava, coins and checkpoints"], extra: "Scripts they made with Scratch blocks are written again in Lua, side by side." },
  { n: 7, tool: "roblox", title: "Score, lives, a timer and menus", learn: "Loops, counting points, winning and losing, and buttons that run code.", build: ["A game with a score, lives and a timer", "A title screen with a Play button"], extra: "Score and lives work as they did in their 2D game, now coded in Lua." },
  { n: 8, tool: "roblox", title: "An enemy, light and sound", learn: "Characters the computer controls, lighting, music, sound effects and particles.", build: ["An enemy that finds and chases the player", "Night lighting, music and a sound for every coin"], extra: "The villain from their month 3 story becomes this enemy." },
  { n: 9, tool: "roblox", title: "A shop, saved progress and more levels", learn: "Saving and loading progress, levels that get harder, and keeping a big project tidy.", build: ["A shop that takes in-game coins, with no Robux", "Progress that is still there next time", "New levels, each one harder"], extra: "Your child explains their own code to the teacher, part by part." },
  { n: 10, tool: "roblox", title: "Test, fix and finish", learn: "Testing with other players, fixing bugs, phone controls, speed, an icon and a game page.", build: ["A tested game that runs well on phones", "Their finished Roblox game, ready to publish"], extra: "They present the 2D and the 3D version of their game together.", check: "Present the finished Roblox game" },
];

export const PLAN_MODULES = 20; // 8 Scratch modules + 12 Roblox modules
