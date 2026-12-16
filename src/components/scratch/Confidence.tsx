const HABITS = [
  { icon: "i-mic", title: "Present their projects", text: "Students show what they built to the class." },
  { icon: "i-bulb", title: "Explain their coding logic", text: "They walk through how and why their code works." },
  { icon: "i-hand", title: "Ask questions", text: "Curiosity is encouraged. No question is too small." },
  { icon: "i-chat", title: "Join discussions", text: "Children talk through problems together in class." },
  { icon: "i-sparkle", title: "Share ideas & creative solutions", text: "There’s more than one right answer, and they learn to share theirs." },
];

const SKILLS = ["Communication", "Confidence", "Logical thinking", "Presentation skills"];

const CRITERIA = [
  { icon: "i-repeat", title: "Learning progress", text: "How much they have grown since they started" },
  { icon: "i-sparkle", title: "Creativity", text: "Original ideas in their projects" },
  { icon: "i-hand", title: "Participation", text: "Asking, answering and presenting in class" },
  { icon: "i-star", title: "Overall engagement", text: "Effort, practice and attitude" },
];

function ShowAndTell() {
  return (
    <div className="sx-show" aria-hidden="true">
      <div className="sx-show-screen">
        <div className="sw-bar"><span className="sw-run"><svg><use href="#i-flag" /></svg><svg><use href="#i-stop" /></svg></span><span className="sw-name">Show &amp; Tell: “My Space Game”</span></div>
        <svg viewBox="0 0 320 150" className="sx-scene">
          <rect width="320" height="150" fill="#1B2A5C" />
          <g className="twinkle"><circle cx="30" cy="24" r="1.6" fill="#fff" /><circle cx="140" cy="18" r="1.3" fill="#fff" /><circle cx="250" cy="30" r="1.8" fill="#fff" /><circle cx="300" cy="80" r="1.3" fill="#fff" /></g>
          <circle cx="262" cy="46" r="20" fill="#FFE7A3" />
          <g className="mg-pip"><use href="#pip" x="40" y="70" width="44" height="52" /></g>
          <use href="#i-star-fill" x="150" y="60" width="22" height="22" />
          <use href="#i-star-fill" x="196" y="84" width="18" height="18" />
          <rect x="8" y="8" width="64" height="18" rx="5" fill="#FF8C1A" /><text x="40" y="21" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" fontFamily="sans-serif">lives 3</text>
        </svg>
      </div>
      <div className="sx-show-presenter">
        <span className="sx-avatar g lg"><svg><use href="#nova" /></svg></span>
        <div className="sx-bubble">“I used a <b>variable</b> to count lives. When the robot touches a meteor, <b>lives</b> goes down by 1!”</div>
      </div>
      <div className="sx-reactions"><span>👏</span><span>⭐</span><span>💡</span><span className="sx-q">“How did you make the meteors fall?”</span></div>
    </div>
  );
}

export default function Confidence() {
  return (
    <section className="section sx-confidence" id="confidence" aria-labelledby="confTitle">
      <div className="container">
        <div className="section-head reveal">
          <p className="kicker">Beyond coding</p>
          <h2 id="confTitle">Building confident communicators, not just coders</h2>
          <p className="section-sub">In every class, children are encouraged to speak up, explain their thinking and share their work.</p>
        </div>

        <div className="sx-conf-grid">
          <div className="reveal"><ShowAndTell /></div>
          <div>
            <ul className="sx-habits">
              {HABITS.map((h) => (
                <li key={h.title} className="reveal">
                  <span className="sx-habit-ico"><svg><use href={`#${h.icon}`} /></svg></span>
                  <span><b>{h.title}</b><small>{h.text}</small></span>
                </li>
              ))}
            </ul>
            <div className="sx-skills reveal">
              <p>Skills this builds</p>
              <ul>{SKILLS.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </div>

        {/* Student of the Month */}
        <article className="sx-sotm reveal" aria-labelledby="sotmTitle">
          <div className="sx-sotm-badge" aria-hidden="true">
            <div className="sx-medal">
              <svg viewBox="0 0 120 150">
                <path d="M38 0h18l12 46H50zM64 0h18L70 46H52z" fill="#1D5BF0" />
                <path d="M47 0h9l12 46h-9zM73 0h9L70 46h-9z" fill="#4C8BFF" />
                <circle cx="60" cy="92" r="50" fill="#FFC531" />
                <circle cx="60" cy="92" r="50" fill="none" stroke="#E59A00" strokeWidth="4" />
                <circle cx="60" cy="92" r="38" fill="none" stroke="#FFE08A" strokeWidth="3" strokeDasharray="3 5" />
                <path d="M60 64l8.2 16.6 18.3 2.7-13.2 12.9 3.1 18.2L60 105.8l-16.4 8.6 3.1-18.2-13.2-12.9 18.3-2.7z" fill="#fff" />
              </svg>
            </div>
            <span className="sx-sotm-ribbon">Every month</span>
          </div>
          <div className="sx-sotm-copy">
            <p className="sx-sotm-kicker"><svg><use href="#i-award" /></svg>Recognition</p>
            <h3 id="sotmTitle">Student of the Month</h3>
            <p>Every month, one student is recognized as <b>Student of the Month</b>. It celebrates the child who has grown the most as a learner, not the fastest coder or the highest scorer.</p>
            <ul className="sx-criteria">
              {CRITERIA.map((c) => (
                <li key={c.title}>
                  <span><svg><use href={`#${c.icon}`} /></svg></span>
                  <div><b>{c.title}</b><small>{c.text}</small></div>
                </li>
              ))}
            </ul>
            <p className="sx-sotm-note"><svg><use href="#i-check" /></svg><span>Based on overall progress and participation, <b>not coding speed or test scores</b>, so every child has a real chance.</span></p>
          </div>
        </article>
      </div>
    </section>
  );
}
