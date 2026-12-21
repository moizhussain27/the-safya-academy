"use client";

import { useState } from "react";

/* The first question of the course finder, kept at the top of the home page. Tapping an age
   takes the parent down to the finder with that age already chosen. Without JavaScript it is a plain link. */
export const AGE_EVENT = "safya-pick-age";
export const DEFAULT_AGE = 9;
const AGES = [7, 8, 9, 10, 11, 12, 13, 14, 15];

export default function AgeJump() {
  const [age, setAge] = useState(DEFAULT_AGE);
  function pick(n: number) {
    setAge(n);
    window.dispatchEvent(new CustomEvent(AGE_EVENT, { detail: n }));
  }
  return (
    <div className="aj">
      <div className="container aj-in">
        <p className="aj-ask"><b>How old is your child?</b> <span>Tap an age to see the courses that fit.</span></p>
        <nav className="aj-ages" aria-label="Find a course by age">
          {AGES.map((n) => <a key={n} href="#find-course" className={n === age ? "is-on" : undefined} aria-current={n === age ? "true" : undefined} onClick={() => pick(n)}>{n}</a>)}
        </nav>
      </div>
    </div>
  );
}
