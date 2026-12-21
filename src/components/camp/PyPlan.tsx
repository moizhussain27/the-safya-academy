/** The four months of Python, each with the code a child writes and what it becomes. */
const MONTHS = [
  { n: 1, title: "First lines of code", learn: "print, variables, input, if and else", make: "A quiz and a number guessing game",
    code: [["k", "guess"], ["p", " = int(input())\n"], ["k", "if"], ["p", " guess == secret:\n    print("], ["s", "\"You got it!\""], ["p", ")"]] },
  { n: 2, title: "Loops, lists and functions", learn: "for and while loops, lists, your own functions", make: "Rock, paper, scissors and Hangman",
    code: [["k", "for"], ["p", " turn "], ["k", "in"], ["p", " range("], ["n", "3"], ["p", "):\n    play_round()\nprint(\"Score:\", score)"]] },
  { n: 3, title: "Drawing with code", learn: "Turtle graphics: shapes, colours, patterns and movement", make: "Art and animations made with code",
    code: [["k", "for"], ["p", " side "], ["k", "in"], ["p", " range("], ["n", "6"], ["p", "):\n    t.forward("], ["n", "100"], ["p", ")\n    t.left("], ["n", "60"], ["p", ")"]] },
  { n: 4, title: "Projects and a game", learn: "Putting it all together, plus Pygame: sprites, keys, collisions and a score", make: "Their own programs and a 2D game",
    code: [["k", "if"], ["p", " laser.colliderect(alien):\n    score += "], ["n", "10"], ["p", "\n    alien.explode()"]] },
] as const;

export default function PyPlan() {
  return (
    <ol className="py">
      {MONTHS.map((m) => (
        <li key={m.n}>
          <p className="py-mo">Month {m.n}</p>
          <h3>{m.title}</h3>
          <pre aria-label={`Example code from month ${m.n}`}><code>{m.code.map(([c, t], i) => <span key={i} className={`py-${c}`}>{t}</span>)}</code></pre>
          <p className="py-learn">{m.learn}</p>
          <p className="py-make"><small>Your child builds</small> {m.make}</p>
        </li>
      ))}
    </ol>
  );
}
