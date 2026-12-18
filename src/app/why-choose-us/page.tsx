import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import UseCreate from "@/components/why/UseCreate";
import CourseFinder from "@/components/why/CourseFinder";
import { EARLY_BIRD_LABEL, SCRATCH_BATCH_START_LABEL } from "@/lib/courses";
import { CERT_PASS_MARK } from "@/lib/scratchProgram";
import "./why.css";

export const metadata: Metadata = pageMeta(
  "/why-choose-us",
  "Why Choose Us | The Safya Academy",
  "Why parents choose The Safya Academy: live online classes where children learn practical computer skills and create their own games, animations and projects.",
);

const METHOD = [
  { n: "1", t: "Learn it", d: "The teacher shows each new idea live, one step at a time, on a shared screen.", scene: "demo" },
  { n: "2", t: "Understand it", d: "Questions are answered on the spot. Stuck? Students share their screen and get help right there.", scene: "ask" },
  { n: "3", t: "Prepare it", d: "Students build it themselves, in their own project, with the teacher checking in.", scene: "build" },
  { n: "4", t: "Present it", d: "They show what they made and explain how it works. That is where confidence comes from.", scene: "show" },
];

const CHAT: { q: string; a: React.ReactNode }[] = [
  { q: "My child has never coded. Is this too advanced?", a: <>No. Scratch uses colourful blocks that snap together, so there is no typing of code. Lessons start from the very first block, for ages <b>7–15</b>. Computer Basics is made for beginners.</> },
  { q: "Will they actually be able to do something at the end?", a: <>Yes, that is the whole point. Every class ends in something they made. Scratch students complete <b>50–70 projects</b> and finish with their own platformer game.</> },
  { q: "Will the teaching be easy to follow?", a: <>Classes are <b>live</b>, never pre-recorded. Explanations stay simple and jargon-free, and mistakes are treated as part of learning.</> },
  { q: "Who helps if they get stuck?", a: <>The teacher, during class, through screen sharing. Between classes, students can message us on <b>WhatsApp</b> for help.</> },
];

export default function WhyChooseUsPage() {
  return (
    <PageShell
      active="why"
      ebBar={
        <>
          <span className="eb-tag">Early Bird</span>
          <span>Save up to <strong>Rs. 5,000</strong> on your child&apos;s course. <b className="eb-count" data-eb-countdown="">Ends {EARLY_BIRD_LABEL}</b></span>
          <Link className="eb-bar-link" href="/enroll">Claim Early Bird Fee →</Link>
        </>
      }
    >
      {/* ===== 1. Hero ===== */}
      <section className="wc-hero" aria-labelledby="wcTitle">
        <div className="container wc-hero-grid">
          <div className="wc-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Why Choose Us</span></nav>
            <p className="wc-eyebrow reveal">Why The Safya Academy</p>
            <h1 id="wcTitle" className="reveal">Most children already use computers. <span>We teach them to make things with one.</span></h1>
            <p className="wc-lead reveal">Live online classes where every lesson ends in something your child built: a typed report, a chart, a poster, an animation, a game of their own.</p>
            <div className="wc-hero-ctas reveal">
              <a href="#finder" className="btn btn-primary btn-lg">Find the right course <svg className="btn-ico"><use href="#i-arrow" /></svg></a>
              <Link href="/enroll" className="btn btn-accent btn-lg">Enroll Now</Link>
            </div>
          </div>

          <div className="wc-desk reveal" aria-hidden="true">
            <div className="wc-win wc-win-doc">
              <div className="wc-win-bar"><i /><i /><i /><span>my-report.docx</span></div>
              <div className="wc-doc">
                <b>My Science Project</b>
                <span className="l w90" /><span className="l w75" /><span className="l w85" />
                <div className="wc-doc-chart"><em style={{ height: "40%" }} /><em style={{ height: "72%" }} /><em style={{ height: "55%" }} /><em style={{ height: "88%" }} /></div>
                <span className="wc-caret">Typing<i>|</i></span>
              </div>
            </div>
            <div className="wc-win wc-win-scratch">
              <div className="wc-win-bar"><i /><i /><i /><span>my-first-game.sb3</span></div>
              <div className="wc-sc">
                <div className="wc-sc-code">
                  <span className="b ev"><svg><use href="#i-flag" /></svg> when clicked</span>
                  <span className="b ct">forever</span>
                  <span className="b mo in">move 10 steps</span>
                  <span className="b mo in">if on edge, bounce</span>
                </div>
                <div className="wc-sc-stage">
                  <span className="wc-sc-star"><svg><use href="#i-star-fill" /></svg></span>
                  <img src="/images/scratch-cat.webp" alt="" width="320" height="320" />
                  <span className="wc-sc-ground" />
                </div>
              </div>
            </div>
            <span className="wc-sticker">Made by a student, not watched</span>
          </div>
        </div>
      </section>

      {/* ===== 2. Using vs creating ===== */}
      <section className="wc-shift" aria-labelledby="shiftTitle">
        <div className="container wc-shift-grid">
          <div className="wc-shift-copy reveal">
            <p className="wc-eyebrow light">The real difference</p>
            <h2 id="shiftTitle">Screen time is not the problem. <span>What they do with it is.</span></h2>
            <p>Children spend hours on screens, mostly watching and scrolling. A few classes a week can change what that time looks like: from using things other people made to making their own.</p>
            <p className="wc-shift-hint">Flip the switch and see the same child, two different ways.</p>
          </div>
          <div className="reveal"><UseCreate /></div>
        </div>
      </section>

      {/* ===== 3. Why start early ===== */}
      <section className="wc-early" aria-labelledby="earlyTitle">
        <div className="container">
          <div className="wc-early-head reveal">
            <p className="wc-eyebrow">Why now, not later</p>
            <h2 id="earlyTitle">The earlier these skills start, the more natural they feel.</h2>
          </div>
          <ol className="wc-early-list">
            <li className="reveal">
              <span className="wc-big">01</span>
              <div><h3>School is already digital.</h3><p>Assignments, presentations and projects increasingly happen on a computer. A child who can type properly and format a document spends their energy on the work, not on fighting the keyboard.</p></div>
            </li>
            <li className="reveal">
              <span className="wc-big">02</span>
              <div><h3>Logic is a habit, and habits form young.</h3><p>Breaking a problem into steps, spotting what went wrong and trying again is exactly what building a Scratch game asks for, every single class.</p></div>
            </li>
            <li className="reveal">
              <span className="wc-big">03</span>
              <div><h3>Confidence comes from finishing things.</h3><p>Every project a child completes and shows to others is proof they can do it. That feeling carries over into everything else they learn.</p></div>
            </li>
          </ol>
        </div>
      </section>

      {/* ===== 4. Two paths ===== */}
      <section className="wc-paths" aria-labelledby="pathsTitle">
        <div className="container">
          <div className="wc-paths-head reveal">
            <p className="wc-eyebrow">Two programmes, two kinds of skill</p>
            <h2 id="pathsTitle">One teaches them to work <em>with</em> a computer. The other teaches them to create <em>on</em> it.</h2>
          </div>
          <div className="wc-paths-grid">
            <article className="wc-path is-cb reveal" aria-labelledby="pathCb">
              <div className="wc-path-top">
                <span className="wc-path-label">Computer Basics · 2 months</span>
                <h3 id="pathCb">Everyday digital confidence</h3>
                <p>The practical skills students use in school and daily life, taught on a real computer from day one.</p>
              </div>
              <ul className="wc-tools">
                <li><span className="wc-tool k">Aa</span><div><b>English typing</b><small>Proper finger technique for speed and accuracy</small></div></li>
                <li><span className="wc-tool w">W</span><div><b>MS Word</b><small>Clean, well-formatted documents and reports</small></div></li>
                <li><span className="wc-tool x">X</span><div><b>MS Excel</b><small>Organising data, formulas and charts</small></div></li>
                <li><span className="wc-tool c">C</span><div><b>Canva</b><small>Posters, slides and social graphics</small></div></li>
              </ul>
              <p className="wc-path-meta">Tue &amp; Thu · 1-hour live classes · beginners welcome</p>
              <Link href="/courses/computer-basics" className="wc-path-cta">Explore Computer Basics <svg><use href="#i-arrow" /></svg></Link>
            </article>

            <article className="wc-path is-sc reveal" aria-labelledby="pathSc">
              <div className="wc-path-top">
                <span className="wc-path-label">Scratch Programming · 4 months</span>
                <h3 id="pathSc">From player to game maker</h3>
                <p>Visual block coding that turns ideas into games and animations, while quietly teaching how programmers think.</p>
              </div>
              <ol className="wc-journey" aria-label="Scratch course journey">
                <li><span>Month 1</span><b>First blocks, characters &amp; animation</b></li>
                <li><span>Month 2</span><b>Movement and their first 2D games</b></li>
                <li><span>Month 3</span><b>Scores, levels and interactive stories</b></li>
                <li><span>Month 4</span><b>Game practice and their own platformer</b></li>
              </ol>
              <p className="wc-path-meta">Sat &amp; Sun · ages 7–15 · 50–70 projects · new batch {SCRATCH_BATCH_START_LABEL}</p>
              <Link href="/courses/scratch" className="wc-path-cta">Discover Scratch Programming <svg><use href="#i-arrow" /></svg></Link>
            </article>
          </div>

          <div className="wc-finder-wrap reveal" id="finder">
            <div className="wc-finder-intro">
              <p className="wc-eyebrow">Not sure where to start?</p>
              <h2>Find the right course in one tap.</h2>
              <img src="/images/scratch-cat.webp" alt="" width="320" height="320" loading="lazy" className="wc-finder-cat" aria-hidden="true" />
            </div>
            <CourseFinder />
          </div>
        </div>
      </section>

      {/* ===== 5. How a class works ===== */}
      <section className="wc-method" aria-labelledby="methodTitle">
        <div className="container">
          <div className="wc-method-head reveal">
            <p className="wc-eyebrow light">Inside a live class</p>
            <h2 id="methodTitle">Learning that goes beyond watching and listening.</h2>
            <p>Every class follows the same four steps, so children always know what comes next, and never just sit and watch.</p>
          </div>
          <ol className="wc-steps">
            {METHOD.map((m) => (
              <li key={m.n} className={`wc-step reveal s-${m.scene}`}>
                <div className="wc-step-scene" aria-hidden="true">
                  <span className="wc-step-num">{m.n}</span>
                  <i className="a" /><i className="b" /><i className="c" />
                </div>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== 6. Parent questions as a conversation ===== */}
      <section className="wc-talk" aria-labelledby="talkTitle">
        <div className="container wc-talk-grid">
          <div className="wc-talk-copy reveal">
            <p className="wc-eyebrow">For parents</p>
            <h2 id="talkTitle">The questions parents ask us before they enroll.</h2>
            <p>These are the honest answers we give every family. If yours isn&apos;t here, ask us directly.</p>
            <Link href="/contact" className="btn btn-ghost">Ask a question <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
          </div>
          <div className="wc-chat reveal" role="list">
            {CHAT.map((c) => (
              <div key={c.q} className="wc-chat-pair" role="listitem">
                <p className="wc-msg q"><span className="sr-only">Parent asks: </span>{c.q}</p>
                <p className="wc-msg a"><span className="sr-only">We answer: </span>{c.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 7. What they'll be able to do ===== */}
      <section className="wc-wall" aria-labelledby="wallTitle">
        <div className="container">
          <div className="wc-wall-head reveal">
            <p className="wc-eyebrow">After the course</p>
            <h2 id="wallTitle">Every new skill turns into something they can show you.</h2>
          </div>
          <div className="wc-bento">
            <figure className="wc-tile t-game reveal">
              <div className="wc-tile-art" aria-hidden="true">
                <span className="p1" /><span className="p2" /><span className="st"><svg><use href="#i-star-fill" /></svg></span>
                <img src="/images/scratch-cat.webp" alt="" width="320" height="320" loading="lazy" />
              </div>
              <figcaption><small>Scratch</small><b>Their own platformer game</b>Jumping, scores, levels and sound, built from scratch.</figcaption>
            </figure>
            <figure className="wc-tile t-story reveal">
              <div className="wc-tile-art" aria-hidden="true"><span className="bub">Once upon a time…</span><span className="bub r">…and then?</span></div>
              <figcaption><small>Scratch</small><b>Animated stories</b>Characters, scenes, dialogue and timing.</figcaption>
            </figure>
            <figure className="wc-tile t-word reveal">
              <div className="wc-tile-art" aria-hidden="true"><b>Report</b><span /><span /><span className="s" /></div>
              <figcaption><small>MS Word</small><b>A properly formatted report</b></figcaption>
            </figure>
            <figure className="wc-tile t-excel reveal">
              <div className="wc-tile-art" aria-hidden="true"><em style={{ height: "45%" }} /><em style={{ height: "80%" }} /><em style={{ height: "60%" }} /><em style={{ height: "95%" }} /></div>
              <figcaption><small>MS Excel</small><b>Charts from their own data</b></figcaption>
            </figure>
            <figure className="wc-tile t-canva reveal">
              <div className="wc-tile-art" aria-hidden="true"><span className="dot" /><b>SCIENCE FAIR</b><span className="bar" /></div>
              <figcaption><small>Canva</small><b>Posters and slides</b></figcaption>
            </figure>
            <figure className="wc-tile t-type reveal">
              <div className="wc-tile-art" aria-hidden="true"><span>a</span><span>s</span><span>d</span><span>f</span><span className="gap" /><span>j</span><span>k</span><span>l</span><span>;</span></div>
              <figcaption><small>Typing</small><b>Touch typing with the right fingers</b></figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ===== 8. Support & trust ===== */}
      <section className="wc-trust" aria-labelledby="trustTitle">
        <div className="container wc-trust-grid">
          <div className="wc-trust-copy reveal">
            <p className="wc-eyebrow">Guidance all the way through</p>
            <h2 id="trustTitle">Help doesn&apos;t stop when the class ends.</h2>
          </div>
          <ul className="wc-facts">
            <li className="reveal"><svg aria-hidden="true"><use href="#i-video" /></svg><b>100% live</b><span>A real teacher in every class. Nothing is pre-recorded.</span></li>
            <li className="reveal"><svg aria-hidden="true"><use href="#i-clock" /></svg><b>1 hour, twice a week</b><span>Afternoon or evening slot, whichever suits your family.</span></li>
            <li className="reveal"><svg aria-hidden="true"><use href="#i-whatsapp" /></svg><b>WhatsApp support</b><span>Questions between classes get answered, so no one stays stuck.</span></li>
            <li className="reveal"><svg aria-hidden="true"><use href="#i-award" /></svg><b>A certificate they earn</b><span>After the final exam, for students who score {CERT_PASS_MARK}% or higher.</span></li>
          </ul>
        </div>
      </section>

      {/* ===== 9. Final CTA ===== */}
      <section className="wc-end" aria-labelledby="endTitle">
        <div className="container">
          <div className="wc-end-box reveal">
            <h2 id="endTitle">Give them a reason to be proud of their screen time.</h2>
            <p>Choose a programme, pick a class time, and your child starts building in the very first class.</p>
            <div className="wc-end-paths">
              <Link href="/courses/computer-basics" className="wc-ticket is-cb"><small>2 months · Tue &amp; Thu</small><b>Computer Basics</b><span>Explore <svg><use href="#i-arrow" /></svg></span></Link>
              <Link href="/courses/scratch" className="wc-ticket is-sc"><small>4 months · Sat &amp; Sun</small><b>Scratch Programming</b><span>Discover <svg><use href="#i-arrow" /></svg></span></Link>
            </div>
            <Link href="/enroll" className="btn btn-accent btn-lg">Enroll Now <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
