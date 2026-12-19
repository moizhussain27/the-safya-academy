"use client";

import { useState } from "react";

/* "Using a computer" vs "Creating with one": a two-state switch that swaps the
   same everyday moments between consuming and making. */
const PAIRS: { use: string; make: string; icon: string }[] = [
  { icon: "i-gamepad", use: "Plays a game someone else made", make: "Builds a game with their own rules, score and levels" },
  { icon: "i-film", use: "Watches cartoons on a screen", make: "Animates a story with characters, scenes and dialogue" },
  { icon: "i-book", use: "Copies homework into a notebook", make: "Types and formats a clean report in MS Word" },
  { icon: "i-code", use: "Looks at numbers in a table", make: "Organises them in Excel and turns them into a chart" },
  { icon: "i-sparkle", use: "Scrolls past posters online", make: "Designs their own poster and slides in Canva" },
];

export default function UseCreate() {
  const [making, setMaking] = useState(true);
  return (
    <div className={`wc-uc${making ? " is-make" : ""}`}>
      <div className="wc-uc-switch" role="group" aria-label="Compare using and creating">
        <button type="button" aria-pressed={!making} onClick={() => setMaking(false)}>Using a computer</button>
        <button type="button" aria-pressed={making} onClick={() => setMaking(true)}>Creating with one</button>
        <i aria-hidden="true" />
      </div>
      <ul className="wc-uc-list" aria-live="polite">
        {PAIRS.map((p, i) => (
          <li key={p.icon} style={{ transitionDelay: `${i * 60}ms` }}>
            <span className="wc-uc-ico"><svg aria-hidden="true"><use href={`#${p.icon}`} /></svg></span>
            <span className="wc-uc-text">{making ? p.make : p.use}</span>
            <span className="wc-uc-tag">{making ? "Maker" : "User"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
