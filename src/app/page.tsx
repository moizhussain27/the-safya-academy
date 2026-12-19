// Converted from legacy-static/index.html. Content is unchanged from the static site.
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import FlagshipScratch from "@/components/home/FlagshipScratch";
import SeatsSticker from "@/components/SeatsSticker";
import "./home.css";

export const metadata: Metadata = pageMeta(
  "/",
  "The Safya Academy | Live Online Courses in Scratch Programming & Computer Basics",
  "Live online classes for ages 7–15 in Scratch Programming and Computer Basics (Typing, MS Office & Canva), taught live by an instructor with hands-on projects.",
  "The Safya Academy | Scratch Programming & Computer Basics",
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "The Safya Academy",
  "description": "Live online academy offering practical courses in Scratch Programming and Computer Basics.",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Courses at The Safya Academy",
    "itemListElement": [
      {
        "@type": "Course",
        "name": "Scratch Programming",
        "description": "4-month live online Scratch programming course for kids aged 7–15 covering game development, animations, and logical thinking."
      },
      {
        "@type": "Course",
        "name": "Computer Basics",
        "description": "2-month live online practical computer skills course covering English typing, MS Word, MS Excel, and Canva graphic design."
      }
    ]
  }
};

export default function HomePage() {
  return (
    <PageShell
      active="home"
      ebBar={
      <>
        <span className="eb-tag">Early Bird</span>
        <span>Save up to <strong>Rs. 5,000</strong> on your child&apos;s course. <b className="eb-count" data-eb-countdown="">Ends 20 December 2026</b></span>
        <Link className="eb-bar-link" href="/enroll">Claim Early Bird Fee →</Link>
      </>
    }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* ============ ACADEMY HERO ============ */}
      <section className="home-hero" aria-labelledby="heroTitle">
        <picture className="home-hero-media">
          <source media="(max-width: 900px)" srcSet="/assets/home/hero-laptop-mobile-900.webp 900w, /assets/home/hero-laptop-mobile-1400.webp 1400w" sizes="100vw" />
          <img
            src="/assets/home/hero-laptop-1600.webp"
            srcSet="/assets/home/hero-laptop-1280.webp 1280w, /assets/home/hero-laptop-1600.webp 1600w, /assets/home/hero-laptop-2000.webp 2000w"
            sizes="max(100vw, 1400px)"
            alt="A young boy wearing an orange headset smiles while working on a laptop during a live online class at home"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="home-hero-scrim" aria-hidden="true" />
        <div className="container home-hero-inner">
          <div className="home-hero-copy">
            <div className="home-hero-head">
              <p className="eyebrow"><span className="eyebrow-block" aria-hidden="true"></span>The Safya Academy · Live Online Learning</p>
              <h1 id="heroTitle">Practical Digital Skills, <span className="hl">Taught With Care.</span></h1>
            </div>
            <div className="home-hero-rest">
              <p className="lead">Live online classes in <strong>Scratch Programming</strong> for ages 7–15 and <strong>Computer Basics</strong> for beginners. Every class is taught live by an instructor, with practice in every session.</p>
              <ul className="hero-facts" aria-label="Academy highlights">
                <li><span className="fact-ico"><svg><use href="#i-video"></use></svg></span>Live Interactive Classes</li>
                <li><span className="fact-ico"><svg><use href="#i-seed"></use></svg></span>Beginner Friendly</li>
                <li><span className="fact-ico"><svg><use href="#i-whatsapp"></use></svg></span>24/7 Learning Support</li>
              </ul>
              <div className="hero-ctas"><a href="#courses" className="btn btn-primary btn-lg">Explore Our Courses <svg className="btn-ico"><use href="#i-arrow"></use></svg></a> <Link href="/enroll" className="btn btn-ghost btn-lg">Enroll Now</Link></div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FLAGSHIP: SCRATCH ============ */}
      <FlagshipScratch />

      {/* ============ OUR COURSES SHOWCASE ============ */}
      <section className="section section-tint home-courses" id="courses" aria-labelledby="coursesTitle">
        <div className="container">
          <div className="section-head reveal">
            <p className="kicker">Our Courses</p>
            <h2 id="coursesTitle">Two courses, both taught live</h2>
            <p className="section-sub">Scratch Programming teaches children to code by making games. Computer Basics teaches typing, Word, Excel and Canva.</p>
          </div>
          <div className="cc-grid">
            {/* COURSE 01: SCRATCH PROGRAMMING */}
            <article className="cc-card reveal" style={{ "--d": "0ms" } as React.CSSProperties}>
              <Link href="/courses/scratch" className="cc-media" tabIndex={-1} aria-hidden="true">
                <img src="/assets/home/course-scratch-2k-1200.webp" srcSet="/assets/home/course-scratch-2k-700.webp 700w, /assets/home/course-scratch-2k-1200.webp 1200w, /assets/home/course-scratch-2k-2000.webp 2000w" sizes="(max-width: 999px) 100vw, 55vw" width={1200} height={675} alt="" loading="lazy" decoding="async" />
                <span className="cc-badge">Flagship</span>
                <SeatsSticker course="scratch" className="cc-seats" />
              </Link>
              <div className="cc-body">
                <p className="cc-eyebrow"><span>Course 01 · Programming</span><span>4 Months · Ages 7–15</span></p>
                <h3><Link href="/courses/scratch">Scratch Programming</Link></h3>
                <p className="cc-desc">Children learn real programming ideas by building their own games, animations and stories, ending with a 2D platformer of their own.</p>
                <ul className="cc-meta">
                  <li><svg><use href="#i-calendar"></use></svg>Sat &amp; Sun</li>
                  <li><svg><use href="#i-video"></use></svg>Live online</li>
                </ul>
                <ul className="cc-list">
                  <li><svg><use href="#i-check"></use></svg>Visual block programming fundamentals (loops, events, variables)</li>
                  <li><svg><use href="#i-check"></use></svg>Interactive game development &amp; score-based projects</li>
                  <li><svg><use href="#i-check"></use></svg>Animated stories, characters &amp; creative art patterns</li>
                  <li><svg><use href="#i-check"></use></svg>Logical thinking, debugging &amp; problem-solving habits</li>
                </ul>
                <div className="cc-pricing">
                  <span className="cc-sticker" data-early-bird-only="" aria-hidden="true"><svg className="cc-horn" viewBox="0 0 40 32"><defs><linearGradient id="hornG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF8A5C" /><stop offset="1" stopColor="#E0342B" /></linearGradient></defs><path d="M6 12h7l15-9v26L13 20H6a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3Z" fill="url(#hornG)" /><path d="M9 20l3 8h5l-2-8" fill="#C42A22" /><path d="M33 10c2 1.5 3 3.5 3 6s-1 4.5-3 6" stroke="#FFD23F" strokeWidth="2.6" strokeLinecap="round" fill="none" /></svg><b>Early Bird</b></span>
                  <div><small>Monthly fee</small> <strong><span data-price-course="scratch" data-price-plan="monthly" data-price-part="active">Rs. 4,200</span> <em>/ month</em></strong> <span className="cc-was" data-early-bird-only=""><s data-price-course="scratch" data-price-plan="monthly" data-price-part="regular">Rs. 5,000</s> <span className="cc-save">Save <span data-price-course="scratch" data-price-plan="monthly" data-price-part="savings">Rs. 800</span>/mo</span></span></div>
                  <div><small>One-time fee</small> <strong><span data-price-course="scratch" data-price-plan="onetime" data-price-part="active">Rs. 10,000</span> <em>full course</em></strong> <span className="cc-was" data-early-bird-only=""><s data-price-course="scratch" data-price-plan="onetime" data-price-part="regular">Rs. 15,000</s> <span className="cc-save">Save <span data-price-course="scratch" data-price-plan="onetime" data-price-part="savings">Rs. 5,000</span></span></span></div>
                </div>
                <div className="cc-actions"><Link href="/courses/scratch" className="btn btn-ghost">Course Details</Link> <Link href="/enroll?course=scratch" className="btn btn-primary">Enroll Now <svg className="btn-ico"><use href="#i-arrow"></use></svg></Link></div>
              </div>
            </article>
            {/* COURSE 02: COMPUTER BASICS */}
            <article className="cc-card is-cb reveal" style={{ "--d": "180ms" } as React.CSSProperties}>
              <Link href="/courses/computer-basics" className="cc-media" tabIndex={-1} aria-hidden="true">
                <img src="/assets/home/course-computer-basics-2k-1200.webp" srcSet="/assets/home/course-computer-basics-2k-700.webp 700w, /assets/home/course-computer-basics-2k-1200.webp 1200w, /assets/home/course-computer-basics-2k-2000.webp 2000w" sizes="(max-width: 999px) 100vw, 55vw" width={1200} height={675} alt="" loading="lazy" decoding="async" />
                <SeatsSticker course="computer-basics" className="cc-seats is-warm" />
              </Link>
              <div className="cc-body">
                <p className="cc-eyebrow"><span>Course 02 · Practical Skills</span><span>2 Months · All Beginners</span></p>
                <h3><Link href="/courses/computer-basics">Computer Basics</Link></h3>
                <p className="cc-desc">Hands-on everyday computer literacy focused on typing accuracy, Microsoft Office documents and spreadsheets, plus graphic design with Canva.</p>
                <ul className="cc-meta">
                  <li><svg><use href="#i-calendar"></use></svg>Tue &amp; Thu</li>
                  <li><svg><use href="#i-video"></use></svg>Live online</li>
                </ul>
                <ul className="cc-list">
                  <li><svg><use href="#i-check"></use></svg>English typing practice for speed, posture &amp; accuracy</li>
                  <li><svg><use href="#i-check"></use></svg>Microsoft Word formatting, reports, tables &amp; documents</li>
                  <li><svg><use href="#i-check"></use></svg>Microsoft Excel spreadsheets, data tables &amp; essential formulas</li>
                  <li><svg><use href="#i-check"></use></svg>Canva graphic design for posters, slides &amp; creative projects</li>
                </ul>
                <div className="cc-pricing">
                  <span className="cc-sticker" data-early-bird-only="" aria-hidden="true"><svg className="cc-horn" viewBox="0 0 40 32"><defs><linearGradient id="hornG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF8A5C" /><stop offset="1" stopColor="#E0342B" /></linearGradient></defs><path d="M6 12h7l15-9v26L13 20H6a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3Z" fill="url(#hornG)" /><path d="M9 20l3 8h5l-2-8" fill="#C42A22" /><path d="M33 10c2 1.5 3 3.5 3 6s-1 4.5-3 6" stroke="#FFD23F" strokeWidth="2.6" strokeLinecap="round" fill="none" /></svg><b>Early Bird</b></span>
                  <div><small>Monthly fee</small> <strong><span data-price-course="computer-basics" data-price-plan="monthly" data-price-part="active">Rs. 3,000</span> <em>/ month</em></strong> <span className="cc-was" data-early-bird-only=""><s data-price-course="computer-basics" data-price-plan="monthly" data-price-part="regular">Rs. 3,500</s> <span className="cc-save">Save <span data-price-course="computer-basics" data-price-plan="monthly" data-price-part="savings">Rs. 500</span>/mo</span></span></div>
                  <div><small>One-time fee</small> <strong><span data-price-course="computer-basics" data-price-plan="onetime" data-price-part="active">Rs. 5,500</span> <em>full course</em></strong> <span className="cc-was" data-early-bird-only=""><s data-price-course="computer-basics" data-price-plan="onetime" data-price-part="regular">Rs. 6,000</s> <span className="cc-save">Save <span data-price-course="computer-basics" data-price-plan="onetime" data-price-part="savings">Rs. 500</span></span></span></div>
                </div>
                <div className="cc-actions"><Link href="/courses/computer-basics" className="btn btn-ghost">Course Details</Link> <Link href="/enroll?course=computer-basics" className="btn btn-accent">Enroll Now <svg className="btn-ico"><use href="#i-arrow"></use></svg></Link></div>
              </div>
            </article>
          </div>
        </div>
      </section>
      {/* ============ CERTIFICATE ============ */}
      <section className="section home-cert" aria-labelledby="certHomeTitle">
        <div className="container hc-grid">
          <figure className="hc-visual reveal" aria-label="Sample layout of the course completion certificate">
            <div className="hc-paper">
              <div className="hc-border">
                <img src="/assets/logo-mark.webp" width={44} height={44} alt="" className="hc-logo" loading="lazy" decoding="async" />
                <p className="hc-org">The Safya Academy</p>
                <p className="hc-type">Certificate of Course Completion</p>
                <p className="hc-small">This certifies that</p>
                <p className="hc-name">Student Name</p>
                <p className="hc-small">has successfully completed</p>
                <p className="hc-course">Scratch Programming <span>or</span> Computer Basics</p>
                <span className="hc-seal" aria-hidden="true"><svg><use href="#i-award" /></svg></span>
              </div>
            </div>
            <figcaption>Sample layout</figcaption>
          </figure>
          <div className="hc-copy reveal">
            <p className="kicker">Course certificate</p>
            <h2 id="certHomeTitle">A certificate your child earns</h2>
            <p className="section-sub">Both courses, <b>Scratch Programming</b> and <b>Computer Basics</b>, end with a final exam. A score of <b>75% or above</b> earns The Safya Academy course completion certificate.</p>
            <ul className="hc-points">
              <li><svg aria-hidden="true"><use href="#i-check" /></svg><span><b>Earned, not automatic.</b> It reflects what your child can really do.</span></li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg><span><b>Two retests</b> if the first attempt is below 75%, each with a week to prepare.</span></li>
              <li><svg aria-hidden="true"><use href="#i-check" /></svg><span><b>Real work to show, too:</b> their own games in Scratch, and documents and designs in Computer Basics.</span></li>
            </ul>
            <Link href="/courses/scratch#certificate" className="btn btn-ghost">How the certificate works <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
          </div>
        </div>
      </section>
      {/* ============ COURSE COMPARISON ============ */}
      <section className="section cv-section" id="compare" aria-labelledby="compareTitle">
        <div className="container">
          <div className="section-head reveal">
            <p className="kicker">Compare Courses</p>
            <h2 id="compareTitle">Which course fits your child?</h2>
            <p className="section-sub">Schedules, focus, duration and fees side by side.</p>
          </div>
          <div className="cv-grid">
            <article className="cv-card is-scratch reveal">
              <header className="cv-head">
                <span className="cv-ico"><svg><use href="#i-gamepad" /></svg></span>
                <div><small>Ages 7–15 · coding</small><h3>Scratch Programming</h3></div>
              </header>
              <ul className="cv-rows">
                <li><span>Focus</span><div>Programming logic, games &amp; animations</div></li><li><span>Duration</span><div><b>4 months</b> · starts 26 Dec 2026</div></li><li><span>Class days</span><div>Saturday &amp; Sunday</div></li><li><span>Times</span><div><em>3:00 – 4:00 PM</em> <em>8:00 – 9:00 PM</em></div></li><li><span>Monthly</span><div><s data-early-bird-only="" data-price-course="scratch" data-price-plan="monthly" data-price-part="regular">Rs. 5,000</s> <b data-price-course="scratch" data-price-plan="monthly" data-price-part="active">Rs. 4,200</b> / month</div></li><li><span>One-time</span><div><s data-early-bird-only="" data-price-course="scratch" data-price-plan="onetime" data-price-part="regular">Rs. 15,000</s> <b data-price-course="scratch" data-price-plan="onetime" data-price-part="active">Rs. 10,000</b></div></li>
                <li className="cv-mods"><span>Modules</span><div className="cv-chips"><i>Scratch basics</i><i>Characters &amp; animation</i><i>Movement</i><i>2D games</i><i>Scores &amp; levels</i><i>Stories</i><i>Game practice</i><i>Final platformer</i></div></li>
              </ul>
              <Link href="/enroll?course=scratch" className="btn cv-btn">Enroll in Scratch <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
            </article>
            <span className="cv-vs" aria-hidden="true">or</span>
            <article className="cv-card is-cb reveal">
              <header className="cv-head">
                <span className="cv-ico"><svg><use href="#i-laptop" /></svg></span>
                <div><small>Ages 7+ &amp; beginners</small><h3>Computer Basics</h3></div>
              </header>
              <ul className="cv-rows">
                <li><span>Focus</span><div>Computer literacy, office tools &amp; design</div></li><li><span>Duration</span><div><b>2 months</b></div></li><li><span>Class days</span><div>Tuesday &amp; Thursday</div></li><li><span>Times</span><div><em>3:00 – 4:00 PM</em> <em>8:00 – 9:00 PM</em></div></li><li><span>Monthly</span><div><s data-early-bird-only="" data-price-course="computer-basics" data-price-plan="monthly" data-price-part="regular">Rs. 3,500</s> <b data-price-course="computer-basics" data-price-plan="monthly" data-price-part="active">Rs. 3,000</b> / month</div></li><li><span>One-time</span><div><s data-early-bird-only="" data-price-course="computer-basics" data-price-plan="onetime" data-price-part="regular">Rs. 6,000</s> <b data-price-course="computer-basics" data-price-plan="onetime" data-price-part="active">Rs. 5,500</b></div></li>
                <li className="cv-mods"><span>Modules</span><div className="cv-chips"><i>English typing</i><i>MS Word</i><i>MS Excel</i><i>Canva design</i></div></li>
              </ul>
              <Link href="/enroll?course=computer-basics" className="btn cv-btn">Enroll in Computer Basics <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
            </article>
          </div>
        </div>
      </section>
      {/* ============ WHY CHOOSE THE SAFYA ACADEMY ============ */}
      <section className="section wy-section" aria-labelledby="whyAcademyTitle">
        <div className="container wy-grid">
          <div className="wy-intro reveal">
            <p className="kicker">Why Choose Us</p>
            <h2 id="whyAcademyTitle">Built around real understanding, not passive watching</h2>
            <p className="section-sub">Every class follows our four-step philosophy.</p>
            <ol className="wy-steps" aria-label="Our four steps">
              <li>Learn it</li><li>Understand it</li><li>Prepare it</li><li>Present it</li>
            </ol>
            <Link href="/why-choose-us" className="wy-more">See everything that makes us different <svg><use href="#i-arrow" /></svg></Link>
            <div className="wy-cat" aria-hidden="true">
              <span className="wy-bubble">Here&apos;s why parents pick us!</span>
              <img src="/images/scratch-cat.webp" alt="" width="320" height="320" loading="lazy" />
            </div>
          </div>
          <div className="wy-script reveal" role="list">
            <article className="wy-block is-event" role="listitem">
              <span className="wy-ico"><svg><use href="#i-video" /></svg></span>
              <div><h3>Live interactive teaching</h3><p>No pre-recorded playlists. Students join live, ask questions freely and share their screen for instant help.</p></div>
            </article>
            <article className="wy-block is-motion" role="listitem">
              <span className="wy-ico"><svg><use href="#i-star" /></svg></span>
              <div><h3>Practical, project-based classes</h3><p>Every concept becomes real work: playable Scratch games, Word reports, Excel sheets and Canva designs.</p></div>
            </article>
            <article className="wy-block is-ops" role="listitem">
              <span className="wy-ico"><svg><use href="#i-whatsapp" /></svg></span>
              <div><h3>24/7 learning support</h3><p>Stuck between classes? Students can message us on WhatsApp any time, so they never stay stuck until the next class.</p></div>
            </article>
          </div>
        </div>
      </section>
      {/* ============ LEARNING OUTCOMES ============ */}
      <section className="section ho-section" aria-labelledby="outcomesTitle">
        <div className="container">
          <div className="section-head reveal">
            <p className="kicker">Learning Outcomes</p>
            <h2 id="outcomesTitle">Real skills your child will <span className="ho-hl">take home</span></h2>
          </div>
          <div className="ho-grid">
            <article className="ho-card is-scratch reveal">
              <header className="ho-head">
                <span className="ho-badge"><svg><use href="#i-gamepad" /></svg></span>
                <div>
                  <h3>Scratch Programming</h3>
                  <p>Ages 7–15 · by the end of the course, they can:</p>
                </div>
                <span className="ho-chip">4 months</span>
              </header>
              <ul className="ho-list">
                <li><span className="ho-ico"><svg><use href="#i-gamepad" /></svg></span><b>Build games</b><small>Controls, scores, levels and sound</small></li>
                <li><span className="ho-ico"><svg><use href="#i-film" /></svg></span><b>Animate stories</b><small>Dialogue, scenes and timing</small></li>
                <li><span className="ho-ico"><svg><use href="#i-repeat" /></svg></span><b>Think like a coder</b><small>Loops, conditions, events, variables</small></li>
                <li><span className="ho-ico"><svg><use href="#i-bulb" /></svg></span><b>Fix their own bugs</b><small>Find and solve mistakes alone</small></li>
              </ul>
              <Link href="/courses/scratch" className="ho-link">See the Scratch course <svg><use href="#i-arrow" /></svg></Link>
            </article>
            <article className="ho-card is-cb reveal">
              <header className="ho-head">
                <span className="ho-badge"><svg><use href="#i-laptop" /></svg></span>
                <div>
                  <h3>Computer Basics</h3>
                  <p>Ages 7+ and beginners · by the end, they can:</p>
                </div>
                <span className="ho-chip">2 months</span>
              </header>
              <ul className="ho-list">
                <li><span className="ho-ico"><svg><use href="#i-hand" /></svg></span><b>Type faster</b><small>Accurate English typing technique</small></li>
                <li><span className="ho-ico"><svg><use href="#i-book" /></svg></span><b>MS Word</b><small>Clean documents and reports</small></li>
                <li><span className="ho-ico"><svg><use href="#i-code" /></svg></span><b>MS Excel</b><small>Data, formulas and charts</small></li>
                <li><span className="ho-ico"><svg><use href="#i-sparkle" /></svg></span><b>Canva design</b><small>Posters, slides and graphics</small></li>
              </ul>
              <Link href="/courses/computer-basics" className="ho-link">See Computer Basics <svg><use href="#i-arrow" /></svg></Link>
            </article>
          </div>
        </div>
      </section>
      {/* ============ FINAL CTA ============ */}
      <section className="hc-cta" aria-labelledby="ctaTitle">
        <div className="container">
          <div className="hc-box reveal">
            <div className="hc-copy">
              <p className="hc-kicker">New batch · 26 December</p>
              <h2 id="ctaTitle">Ready to start learning with us?</h2>
              <p className="hc-lead">Register online for Scratch Programming or Computer Basics, or message us on WhatsApp if you&apos;d like to ask something first.</p>
              <div className="hc-ctas">
                <Link href="/enroll" className="btn btn-accent btn-lg">Enroll Now <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
                <Link href="/contact" className="btn hc-ghost btn-lg">Ask a Question</Link>
              </div>
            </div>
            <div className="hc-stage" aria-hidden="true">
              <div className="hc-scene">
                <span className="hc-block hc-b1"><svg><use href="#i-flag" /></svg> when clicked</span>
                <span className="hc-block hc-b2">move 10 steps</span>
                <span className="hc-block hc-b3">repeat 10</span>
                <span className="hc-star hc-s1"><svg><use href="#i-star-fill" /></svg></span>
                <span className="hc-star hc-s2"><svg><use href="#i-star-fill" /></svg></span>
                <div className="hc-platform"><i /></div>
                <div className="hc-cat">
                  <span className="hc-bubble">Let&apos;s code!</span>
                  <img src="/images/scratch-cat.webp" alt="" width="320" height="320" loading="lazy" />
                </div>
                <span className="hc-shadow" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
