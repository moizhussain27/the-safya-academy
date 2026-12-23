"use client";

import Link from "next/link";
import { useState } from "react";
import "./skills.css";

const PANELS = [
  { id: "camp", name: "Winter Camp", meta: "7 days · Ages 10–15", art: "/assets/camp/sheru-python-stand.webp", w: 339, h: 609, href: "/courses/game-dev-camp", link: "See the Winter Camp",
    skills: [["Code in Python", "A real language, line by line"], ["Move from blocks to code", "Scratch first, then Python"], ["Build in 3D", "A finished Roblox game"], ["Design characters with AI", "Using ChatGPT and Gemini"], ["Show their work", "At the Game Expo, with all three courses"]] },
  { id: "scratch", name: "Scratch", meta: "4 months · Ages 7–15", art: "/assets/camp/sheru-scratch-stand.svg", w: 300, h: 400, href: "/courses/scratch", link: "See the Scratch course",
    skills: [["Build games", "Controls, scores, levels and sound"], ["Animate stories", "Dialogue, scenes and timing"], ["Think like a coder", "Loops, conditions, events, variables"], ["Fix their own bugs", "Find and solve mistakes alone"]] },
  { id: "python", name: "Python", meta: "4 months · Ages 10–15", art: "/assets/tools/sm/python.webp", w: 480, h: 480, href: "/courses/python", link: "See the Python course",
    skills: [["Write real code", "Variables, conditions and loops"], ["Organise their code", "Lists and functions"], ["Draw with code", "Shapes and patterns on screen"], ["Build their own programs", "Projects and a game of their own"]] },
  { id: "roblox", name: "Roblox", meta: "6 months · Ages 9–15", art: "/assets/camp/sheru-roblox-power-780.webp", w: 1049, h: 1300, href: "/courses/game-creator", link: "See Roblox Game Development",
    skills: [["Design 3D levels", "Maps, jumps and scenery"], ["Code in Lua", "Enemies, scores and menus"], ["Test like a studio", "Play, find bugs, fix, repeat"], ["Finish a big project", "One complete game in six months"]] },
  { id: "ai", name: "AI", meta: "4 months · Ages 7–15", art: "/assets/camp/robot.webp", w: 603, h: 1000, href: "/courses/young-ai-creators", link: "See Young AI Creators",
    skills: [["Storytelling", "Characters, a plot and a script"], ["Images and video", "Their story as pictures and a film"], ["Build with Antigravity", "Describe an app, test it, fix it"], ["Use AI honestly", "Safe, private, no copied homework"]] },
  { id: "basics", name: "Computer Basics", meta: "2 months · Ages 7+ and beginners", art: "/assets/camp/sheru-stand.webp", w: 287, h: 575, href: "/courses/computer-basics", link: "See Computer Basics",
    skills: [["Type faster", "Accurate English typing technique"], ["Write in MS Word", "Clean documents and reports"], ["Work in MS Excel", "Data, formulas and charts"], ["Design in Canva", "Posters, slides and graphics"]] },
];

/** Six doors, one per course. Opening one shows the skills behind it. */
export default function SkillPanels() {
  const [on, setOn] = useState(0);
  return (
    <div className="sk">
      {PANELS.map((p, i) => (
        <div key={p.id} className={`sk-door is-${p.id}${i === on ? " is-open" : ""}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }}>
          <h3><button type="button" aria-expanded={i === on} aria-controls={`sk-${p.id}`} onClick={() => setOn(i)}>{p.name}</button></h3>
          <img src={p.art} width={p.w} height={p.h} alt="" loading="lazy" decoding="async" />
          <div className="sk-in" id={`sk-${p.id}`}>
            <p className="sk-meta">{p.meta}</p>
            <ul>{p.skills.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ul>
            <Link href={p.href} className="sk-link">{p.link}</Link>
          </div>
        </div>
      ))}
    </div>
  );
}
