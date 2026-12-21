"use client";

import { useRef, useState } from "react";

const N = 7;
const EMPTY: boolean[] = Array(N * N).fill(false);
type Label = "circle" | "cross";
type Example = { label: Label; cells: boolean[] };

/** Share of filled squares two drawings have in common (0 to 1). */
function likeness(a: boolean[], b: boolean[]) {
  let both = 0, any = 0;
  for (let i = 0; i < a.length; i++) { if (a[i] && b[i]) both++; if (a[i] || b[i]) any++; }
  return any ? both / any : 0;
}

/** A real (tiny) learning machine: it compares a new drawing with every
    example it was given and answers with the closest one. Nothing is sent
    anywhere. */
export default function TeachMachine() {
  const [cells, setCells] = useState(EMPTY);
  const [examples, setExamples] = useState<Example[]>([]);
  const [says, setSays] = useState("Draw a circle or a cross in the squares, then tell me what it is.");
  const paint = useRef<boolean | null>(null);

  const count = (l: Label) => examples.filter((e) => e.label === l).length;
  const drawn = cells.some(Boolean);
  const ready = count("circle") > 0 && count("cross") > 0;

  const set = (i: number, v: boolean) => setCells((c) => (c[i] === v ? c : c.map((x, k) => (k === i ? v : x))));
  function cellAt(e: React.PointerEvent) {
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    return el?.dataset.cell ? Number(el.dataset.cell) : -1;
  }

  function teach(label: Label) {
    const next = [...examples, { label, cells }];
    setExamples(next);
    setCells(EMPTY);
    const other: Label = label === "circle" ? "cross" : "circle";
    setSays(next.some((e) => e.label === other)
      ? "Got it. Draw a new one and ask me to guess, or teach me more examples."
      : `Got it, that is a ${label}. Now draw a ${other} and teach me that too.`);
  }
  function guess() {
    const ranked = examples.map((e) => ({ label: e.label, s: likeness(cells, e.cells) })).sort((a, b) => b.s - a.s);
    const best = ranked[0];
    const rival = ranked.find((r) => r.label !== best.label)!;
    setSays(best.s === 0 || best.s === rival.s
      ? "I can't tell. It doesn't match one more than the other. Teach me this one!"
      : `I think it's a ${best.label}. ${Math.round(best.s * 100)}% of the squares match one you taught me. Wrong? Teach me this one too.`);
  }

  return (
    <div className="cp-teach">
      <div
        className="cp-grid" role="group" aria-label="Drawing squares"
        onPointerDown={(e) => { const i = cellAt(e); if (i < 0) return; paint.current = !cells[i]; set(i, paint.current); }}
        onPointerMove={(e) => { if (paint.current === null) return; if (!e.buttons) { paint.current = null; return; } const i = cellAt(e); if (i >= 0) set(i, paint.current); }}
        onPointerUp={() => { paint.current = null; }}
        onPointerCancel={() => { paint.current = null; }}
      >
        {cells.map((c, i) => (
          <button
            key={i} type="button" data-cell={i} aria-pressed={c} aria-label={`Row ${Math.floor(i / N) + 1}, column ${(i % N) + 1}`}
            onClick={(e) => { if (e.detail === 0) set(i, !c); }}
          />
        ))}
      </div>
      <div className="cp-teach-side">
        <p className="cp-says" role="status">{says}</p>
        <div className="cp-teach-btns">
          <button type="button" className="btn" onClick={() => teach("circle")} disabled={!drawn}>This is a circle <b>{count("circle")}</b></button>
          <button type="button" className="btn" onClick={() => teach("cross")} disabled={!drawn}>This is a cross <b>{count("cross")}</b></button>
          <button type="button" className="btn btn-primary" onClick={guess} disabled={!drawn || !ready}>Guess my drawing</button>
          <button type="button" className="cp-clear" onClick={() => setCells(EMPTY)} disabled={!drawn}>Clear squares</button>
        </div>
      </div>
    </div>
  );
}
