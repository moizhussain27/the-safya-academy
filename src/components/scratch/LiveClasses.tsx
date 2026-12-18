"use client";

import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Msg = { from: "in" | "out"; who?: string; text: ReactNode };
type Mode = "teach" | "talk" | "ask" | "demo" | "play";

const POINTS: { id: Mode; icon: string; title: string; text: string; caption: string; chat: Msg[] }[] = [
  {
    id: "teach", icon: "i-video", title: "Live online teaching",
    text: "Every class happens in real time with an instructor. There are no pre-recorded video playlists.",
    caption: "Instructor is teaching live",
    chat: [
      { from: "out", text: <>Today we’re making a game where the cat collects stars ⭐ Open Scratch with me!</> },
      { from: "in", who: "Student", text: "Ready!" },
    ],
  },
  {
    id: "talk", icon: "i-chat", title: "Real-time interaction",
    text: "Students talk to the instructor and classmates during class, not in a comment box days later.",
    caption: "Everyone can speak and share ideas",
    chat: [
      { from: "in", who: "Student", text: "Can my game have two players?" },
      { from: "out", text: <>Love that idea! Let’s try it together 🙌</> },
      { from: "in", who: "Student", text: "I want to add music too 🎵" },
    ],
  },
  {
    id: "ask", icon: "i-hand", title: "Questions answered during the lesson",
    text: "Stuck? Students raise a hand, ask, and get help on the spot, often by sharing their screen.",
    caption: "A student raised a hand",
    chat: [
      { from: "in", who: "Student", text: "How do I make my character lose a life?" },
      { from: "out", text: <>Great question! Let’s add an <b>“if touching”</b> block together. Watch my screen 👀</> },
    ],
  },
  {
    id: "demo", icon: "i-code", title: "Practical coding demonstrations",
    text: "The instructor builds step by step on screen while students build the same project alongside.",
    caption: "Instructor is sharing screen · build along",
    chat: [
      { from: "out", text: <>Watch: I’m putting <b>“change x by 5”</b> inside <b>forever</b>. Now you try!</> },
      { from: "in", who: "Student", text: "Done! My cat is moving 🎉" },
    ],
  },
  {
    id: "play", icon: "i-sparkle", title: "An interactive learning environment",
    text: "Short challenges, discussions and show-and-tell keep children active for the whole hour.",
    caption: "2-minute class challenge",
    chat: [
      { from: "out", text: <>⏱ Challenge: make the star spin when the cat touches it!</> },
      { from: "in", who: "Student", text: "Finished! Can I show mine?" },
    ],
  },
];

const AUTO_MS = 6000;

/** Mock of a live online class that changes to illustrate the selected point. Decorative. */
function Classroom({ mode }: { mode: (typeof POINTS)[number] }) {
  return (
    <div className={`sx-class is-${mode.id}`} aria-hidden="true">
      <div className="sx-class-bar">
        <span className="sx-live-tag"><span className="sx-live-dot" />LIVE</span>
        <span className="sx-class-title">Scratch class · Live session</span>
        <span className="sx-class-time">00:24:16</span>
      </div>
      <div className="sx-class-body">
        <div className="sx-share">
          <span className="sx-share-label" key={mode.id}><svg><use href={mode.id === "talk" ? "#i-chat" : mode.id === "ask" ? "#i-hand" : "#i-laptop"} /></svg>{mode.caption}</span>
          <div className="sx-share-screen">
            <div className="script sx-share-script">
              <div className="blk hat events sm">when <svg className="flag-ico"><use href="#i-flag" /></svg> clicked</div>
              <div className="blk vars sm">set <span className="pill drop">lives</span> to <span className="pill">3</span></div>
              <div className="cblk control sm">
                <div className="c-top">forever</div>
                <div className="c-inner">
                  <div className="blk motion sm sx-type-in">change x by <span className="pill">5</span></div>
                </div>
                <div className="c-bottom"></div>
              </div>
            </div>
            <svg className="sx-share-stage" viewBox="0 0 160 120">
              <rect width="160" height="120" rx="8" fill="#DCEBFF" />
              <rect y="92" width="160" height="28" fill="#7FCB7A" />
              <g className="mg-pip"><use href="#cat" x="20" y="56" width="30" height="36" /></g>
              <g className="sx-star"><use href="#i-star-fill" x="112" y="40" width="20" height="20" /></g>
            </svg>
            <span className="sx-cursor"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L10 19z" fill="#0F1B3D" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg></span>
            <span className="sx-challenge"><b>⏱ 1:42</b> Make the star spin!</span>
          </div>
        </div>
        <div className="sx-people">
          <div className="sx-tile is-teacher"><span className="sx-avatar t">T</span><small>Instructor</small><svg className="sx-mic"><use href="#i-mic" /></svg></div>
          <div className="sx-tile s1"><span className="sx-avatar"><svg><use href="#cat" /></svg></span><small>Student</small><span className="sx-hand"><svg><use href="#i-hand" /></svg></span><svg className="sx-mic"><use href="#i-mic" /></svg></div>
          <div className="sx-tile s2"><span className="sx-avatar g"><svg><use href="#nova" /></svg></span><small>Student</small><svg className="sx-mic"><use href="#i-mic" /></svg></div>
          <div className="sx-tile s3"><span className="sx-avatar o">S</span><small>Student</small></div>
        </div>
      </div>
      <div className="sx-chat" key={mode.id}>
        {mode.chat.map((m, i) => (
          <div key={i} className={`msg ${m.from}`} style={{ animationDelay: `${i * 0.45}s` }}>
            {m.who && <b>{m.who}: </b>}{m.text}
          </div>
        ))}
        <div className="sx-typing" style={{ animationDelay: `${mode.chat.length * 0.45}s` }}><span /><span /><span /></div>
      </div>
    </div>
  );
}

/** The five points drive the classroom mock. They auto-advance while in view until the visitor picks one. */
function LiveShowcase() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Phones/tablets show the points as a swipeable strip (CSS, max-width 920px).
  const [strip, setStrip] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 920px)");
    const on = () => setStrip(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Desktop only: auto-advance while in view, until the visitor picks a point.
  useEffect(() => {
    if (strip || !auto || !inView || reduce) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % POINTS.length), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [active, auto, inView, reduce, strip]);

  // Strip: the card the visitor swipes to drives the classroom.
  useEffect(() => {
    const list = listRef.current;
    if (!strip || !list) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const first = (list.children[0] as HTMLElement).offsetLeft;
        let best = 0, bestD = Infinity;
        Array.from(list.children).forEach((c, i) => {
          const d = Math.abs((c as HTMLElement).offsetLeft - first - list.scrollLeft);
          if (d < bestD) { bestD = d; best = i; }
        });
        if (list.scrollLeft >= list.scrollWidth - list.clientWidth - 4) best = list.children.length - 1;
        setActive(best);
      });
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => { list.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [strip]);

  const pick = (i: number) => {
    setActive(i);
    setAuto(false);
    const list = listRef.current;
    if (strip && list) {
      const first = (list.children[0] as HTMLElement).offsetLeft;
      list.scrollTo({ left: (list.children[i] as HTMLElement).offsetLeft - first, behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <div className="sx-live-grid" ref={ref}>
      <div className="reveal sx-class-wrap"><Classroom mode={POINTS[active]} /></div>
      <ul className="sx-live-points" ref={listRef} aria-label="How a live class works">
        {POINTS.map((p, i) => (
          <li key={p.id} className="reveal">
            <button
              type="button"
              className={`sx-lp${i === active ? " is-active" : ""}`}
              aria-pressed={i === active}
              onClick={() => pick(i)}
            >
              <span className="sx-lp-ico"><svg><use href={`#${p.icon}`} /></svg></span>
              <span className="sx-lp-copy"><span className="sx-lp-title">{p.title}</span><span className="sx-lp-text">{p.text}</span></span>
              {i === active && auto && inView && !reduce && !strip && <span className="sx-lp-timer" key={`t${active}`} style={{ animationDuration: `${AUTO_MS}ms` }} aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LiveClasses() {
  return (
    <section className="section section-tint sx-live" id="live-classes" aria-labelledby="liveTitle">
      <div className="container">
        <div className="section-head reveal">
          <p className="kicker">How classes work</p>
          <h2 id="liveTitle">Live classes with a real instructor</h2>
          <p className="sx-live-banner">
            <span>100% Online</span><i aria-hidden="true">•</i><span>Live</span><i aria-hidden="true">•</i><span>Interactive</span>
          </p>
          <p className="section-sub">Your child joins live classes from home and learns with an instructor. They are not watching recorded videos.</p>
        </div>

        <LiveShowcase />

        {/* Schedule + facts (kept from the previous page) */}
        <div className="course-grid sx-schedule">
          <article className="course-card reveal">
            <div className="cc-head">
              <div>
                <span className="cc-label">Class details</span>
                <h3>Scratch Coding Program</h3>
              </div>
              <span className="cc-badge">Live online</span>
            </div>
            <dl className="facts">
              <div><dt><svg><use href="#i-cake" /></svg>Age Group</dt><dd>7–15 Years</dd></div>
              <div><dt><svg><use href="#i-hourglass" /></svg>Duration</dt><dd>4 Months</dd></div>
              <div><dt><svg><use href="#i-calendar" /></svg>Batch Starts</dt><dd>26 Dec 2026</dd></div>
              <div><dt><svg><use href="#i-video" /></svg>Format</dt><dd>Live Online</dd></div>
              <div><dt><svg><use href="#i-calendar" /></svg>Class Days</dt><dd>Sat &amp; Sun</dd></div>
              <div><dt><svg><use href="#i-clock" /></svg>Class Duration</dt><dd>1 Hour</dd></div>
              <div><dt><svg><use href="#i-repeat" /></svg>Classes / Week</dt><dd>2</dd></div>
            </dl>
            <div className="sx-support">
              <div className="chat" aria-label="Example of how student support works between classes">
                <p className="chat-label">Between classes: 24/7 learning support</p>
                <div className="msg in">My character won’t move when I press the arrow key 😕</div>
                <div className="msg out">Good try! Check that your <b>“when key pressed”</b> block is attached on top. Send me a screenshot if it still doesn’t work 👍</div>
                <div className="msg in">It works now!! 🎉</div>
              </div>
              <p className="cc-note"><svg><use href="#i-check" /></svg>Regular homework and practice after classes, plus help on WhatsApp whenever a student gets stuck.</p>
            </div>
          </article>

          <aside className="schedule-card reveal" aria-labelledby="schedTitle">
            <h3 id="schedTitle">Weekly schedule</h3>
            <ol className="week" aria-label="Class days: Saturday and Sunday">
              <li>Mon</li><li>Tue</li><li>Wed</li><li>Thu</li><li>Fri</li><li className="on">Sat</li><li className="on">Sun</li>
            </ol>
            <p className="slot-label">Choose one time slot</p>
            <div className="slots">
              <Link href="/enroll?course=scratch&batch=afternoon" className="slot">
                <span className="slot-ico sun" aria-hidden="true"></span>
                <span><b>3:00 PM – 4:00 PM</b><small>Afternoon batch · Sat &amp; Sun</small></span>
                <svg className="slot-arrow"><use href="#i-arrow" /></svg>
              </Link>
              <Link href="/enroll?course=scratch&batch=evening" className="slot">
                <span className="slot-ico moon" aria-hidden="true"></span>
                <span><b>8:00 PM – 9:00 PM</b><small>Evening batch · Sat &amp; Sun</small></span>
                <svg className="slot-arrow"><use href="#i-arrow" /></svg>
              </Link>
            </div>
            <p className="sx-tz">All times in Pakistan Standard Time (PKT).</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
