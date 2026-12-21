/* Roblox Game Development: 6 months, 12 modules, one game that grows with every module.
   Picture n (/assets/camp/stage-n.webp) shows the example game at the end of module n. */

export interface GameModule { n: number; title: string; text: string; learn: string[]; result: string; code?: string }
export interface GameMonth { n: number; theme: string; modules: [GameModule, GameModule] }

export const GAME_MONTHS: GameMonth[] = [
  { n: 1, theme: "Build the world", modules: [
    { n: 1, title: "Inside Roblox Studio", text: "The same program Roblox games are made in. Your child learns to move around it and build with parts.", learn: ["Parts, size, colour and material", "Moving the camera", "Saving the project"], result: "Their first build" },
    { n: 2, title: "Design the map", text: "An empty space turns into a place: islands, jumps and a route from start to finish.", learn: ["Planning a level on paper", "Platforms and gaps", "Scenery that fits"], result: "A map you can walk through" },
  ] },
  { n: 2, theme: "Write the first code", modules: [
    { n: 3, title: "First lines of Lua", text: "Lua is the language Roblox games are written in. They start with small scripts that do something they can see.", learn: ["Scripts and where they go", "Variables", "Changing a part with code"], result: "A character that speaks", code: 'local name = "Sheru"\nprint("Hello, " .. name)' },
    { n: 4, title: "Lava, coins and checkpoints", text: "The map gets rules. Touch the lava and you go back. Touch a coin and it is yours.", learn: ["Events", "Functions", "If and else"], result: "An obstacle course that works", code: 'lava.Touched:Connect(function(hit)\n  local player = hit.Parent:FindFirstChild("Humanoid")\n  if player then player.Health = 0 end\nend)' },
  ] },
  { n: 3, theme: "Make it a real game", modules: [
    { n: 5, title: "Score, lives and a timer", text: "Now there is something to win and something to lose, and the game keeps count of both.", learn: ["Loops", "Counting points", "Winning and losing"], result: "A game with a goal", code: 'while timeLeft > 0 do\n  task.wait(1)\n  timeLeft -= 1\nend\nendRound()' },
    { n: 6, title: "Title screen and menus", text: "A title, a Play button and clear messages, so anyone can start the game without help.", learn: ["Screen design", "Buttons that run code", "Clear words for players"], result: "A title screen", code: 'playButton.Activated:Connect(function()\n  menu.Enabled = false\n  startGame()\nend)' },
  ] },
  { n: 4, theme: "Bring it to life", modules: [
    { n: 7, title: "An enemy that chases", text: "The Homework Monster arrives. Your child writes the code that makes it find the player and follow.", learn: ["Characters the computer controls", "Finding the nearest player", "Making it fair"], result: "A chase", code: 'while task.wait(0.2) do\n  monster.Humanoid:MoveTo(target.Position)\nend' },
    { n: 8, title: "Light, sound and effects", text: "Night falls, the lava glows and every coin makes a sound. The same game starts to feel different.", learn: ["Lighting and sky", "Music and sounds", "Particles"], result: "A game with a mood", code: 'coinSound:Play()\nsparkles:Emit(20)' },
  ] },
  { n: 5, theme: "Give them a reason to return", modules: [
    { n: 9, title: "A shop and saved progress", text: "Coins from the game buy items in the game, with no Robux involved, and progress is there next time.", learn: ["Prices and choices", "Saving and loading", "What to do if saving fails"], result: "Progress that stays", code: 'coins.Value -= price\nstore:SetAsync(player.UserId, coins.Value)' },
    { n: 10, title: "More levels, well balanced", text: "New levels that get harder step by step, and code organised so the project does not turn into a mess.", learn: ["Difficulty, step by step", "Reusing code with modules", "Keeping a big project tidy"], result: "A game with several levels", code: 'local Levels = require(script.Levels)\nLevels.load(2)' },
  ] },
  { n: 6, theme: "Finish it properly", modules: [
    { n: 11, title: "Test it like a studio", text: "Others play, your child watches and takes notes. Then come the fixes, phone controls and speed.", learn: ["Playtesting", "Hunting for bugs", "Phone controls and speed"], result: "A game that runs well", code: '-- Bug: the door opens too early\nif pencils >= 5 then\n  openDoor()\nend' },
    { n: 12, title: "The finished game", text: "An icon, a name, a description and a last polish. Then your child presents it, and the family plays.", learn: ["Icon and game page", "Final polish", "Presenting their own work"], result: "A complete game, ready to publish", code: 'if allLevelsDone then\n  showScreen("YOU WIN!")\nend' },
  ] },
];

export const GAME_MODULE_COUNT = 12;
