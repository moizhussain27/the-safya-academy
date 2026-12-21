"use client";

import { useState } from "react";

const GAMES = [
  { id: "egg", name: "Egg Chor", kind: "Steal and run", play: "Grab a rare egg from the dragon's nest and run. The bigger the egg, the more it earns, and the angrier the dragon.", code: "Your child codes: a chase, carrying things and earning while you wait." },
  { id: "town", name: "Sheru Town", kind: "Live your own life", play: "Pick a house, get a job and drive through town. No levels to beat, just a place to live in.", code: "Your child codes: cars, jobs, doors and a wallet." },
  { id: "seas", name: "Sheru Seas", kind: "Pirates and powers", play: "Sail between islands, eat a fruit that gives you a power, then face the monster under the water.", code: "Your child codes: powers, health bars and a boss fight." },
  { id: "garden", name: "Sabzi King", kind: "Grow and sell", play: "Plant a seed, water it and wait. One day a pumpkin grows bigger than your house.", code: "Your child codes: growing over time, a shop and saved progress." },
  { id: "sky", name: "Sky Dash", kind: "Race through the sky", play: "Fly through every ring before the clock runs out. Miss one and the timer keeps going.", code: "Your child codes: flying, rings that count, coins and a race timer." },
  { id: "tower", name: "Don't Look Down", kind: "Climb the tower", play: "One tower, no safe spots and the clock is running. Miss a jump and you fall a long way.", code: "Your child codes: jumps, spinning traps and a timer." },
];

/** Six game ideas in kinds that are popular on Roblox, with our own names and worlds, each with the code behind it. The pictures are our own 3D scenes. */
export default function GameLevels() {
  const [on, setOn] = useState(0);
  const g = GAMES[on];
  return (
    <div className="gl">
      <figure>
        <img key={g.id} className="gl-shot" src={`/assets/camp/game-${g.id}-1600.webp`} srcSet={`/assets/camp/game-${g.id}-800.webp 800w, /assets/camp/game-${g.id}-1600.webp 1600w`} sizes="(max-width: 1240px) 100vw, 1180px" width={1600} height={1000} alt={`${g.name}: ${g.play}`} loading="lazy" decoding="async" />
        <ul className="gl-pick" aria-label="Choose a game">
          {GAMES.map((x, i) => (
            <li key={x.id}>
              <button type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
                <img src={`/assets/camp/game-${x.id}-800.webp`} width={800} height={500} alt="" loading="lazy" decoding="async" />{x.name}
              </button>
            </li>
          ))}
        </ul>
        <figcaption aria-live="polite">
          <div><h3>{g.name}</h3><p className="gl-kind">{g.kind}</p></div>
          <div><p>{g.play}</p><p>{g.code}</p></div>
        </figcaption>
      </figure>
    </div>
  );
}
