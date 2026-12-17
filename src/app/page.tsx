// Converted from legacy-static/index.html. Content is unchanged from the static site.
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import FlagshipScratch from "@/components/home/FlagshipScratch";
import "./home.css";

export const metadata: Metadata = {
  title: "The Safya Academy | Live Online Courses in Scratch Programming & Computer Basics",
  description: "The Safya Academy is an online educational institution offering practical, live interactive courses in Scratch Programming and Computer Basics (Typing, MS Office & Canva).",
};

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
        <span className="eb-tag">Early Bird Open</span>
        <span>Save on both courses when you register by <strong>19 December 2026</strong> (<span data-eb-countdown="">Limited-time offer</span>).</span>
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
              <p className="lead">An online educational academy helping students build real-world confidence through live, project-based classes in <strong>Scratch Programming</strong> and <strong>Computer Basics</strong>.</p>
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
            <h2 id="coursesTitle">Choose the right path for your learning goals</h2>
            <p className="section-sub">Whether your child wants to start coding games or a learner wants practical everyday computer and design skills, both courses are taught live with step-by-step guidance.</p>
          </div>
          <div className="eb-notice reveal" data-early-bird-only=""><span className="eb-tag">Early Bird Pricing Active</span> <span>Discounted fees apply to registrations completed by <strong>19 December 2026</strong> (Pakistan Standard Time).</span></div>
          <div className="cc-grid">
            {/* COURSE 01: SCRATCH PROGRAMMING */}
            <article className="cc-card reveal" style={{ "--d": "0ms" } as React.CSSProperties}>
              <Link href="/courses/scratch" className="cc-media" tabIndex={-1} aria-hidden="true">
                <img src="/assets/home/course-scratch-1200.webp" srcSet="/assets/home/course-scratch-700.webp 700w, /assets/home/course-scratch-1200.webp 1200w" sizes="(max-width: 860px) 100vw, 600px" alt="" loading="lazy" decoding="async" />
                <span className="cc-badge">Flagship</span>
              </Link>
              <div className="cc-body">
                <p className="cc-eyebrow"><span>Course 01 · Programming</span><span>4 Months · Ages 7–15</span></p>
                <h3><Link href="/courses/scratch">Scratch Programming</Link></h3>
                <p className="cc-desc">A fun, structured introduction to real programming fundamentals where kids build games, animations and interactive projects.</p>
                <ul className="cc-meta">
                  <li><svg><use href="#i-calendar"></use></svg>Sat &amp; Sun</li>
                  <li><svg><use href="#i-video"></use></svg>Live online · 1 hr</li>
                </ul>
                <ul className="cc-list">
                  <li><svg><use href="#i-check"></use></svg>Visual block programming fundamentals (loops, events, variables)</li>
                  <li><svg><use href="#i-check"></use></svg>Interactive game development &amp; score-based projects</li>
                  <li><svg><use href="#i-check"></use></svg>Animated stories, characters &amp; creative art patterns</li>
                  <li><svg><use href="#i-check"></use></svg>Logical thinking, debugging &amp; problem-solving habits</li>
                </ul>
                <div className="cc-pricing">
                  <div><small>Monthly Fee</small> <strong><s data-early-bird-only="" data-price-course="scratch" data-price-plan="monthly" data-price-part="regular">Rs. 5,000</s> <span data-price-course="scratch" data-price-plan="monthly" data-price-part="active">Rs. 4,200</span></strong></div>
                  <div><small>One-Time (All 4 Months)</small> <strong><s data-early-bird-only="" data-price-course="scratch" data-price-plan="onetime" data-price-part="regular">Rs. 15,000</s> <span data-price-course="scratch" data-price-plan="onetime" data-price-part="active">Rs. 10,000</span></strong></div>
                </div>
                <div className="cc-actions"><Link href="/courses/scratch" className="btn btn-ghost">Course Details</Link> <Link href="/enroll?course=scratch" className="btn btn-primary">Enroll Now <svg className="btn-ico"><use href="#i-arrow"></use></svg></Link></div>
              </div>
            </article>
            {/* COURSE 02: COMPUTER BASICS */}
            <article className="cc-card is-cb reveal" style={{ "--d": "180ms" } as React.CSSProperties}>
              <Link href="/courses/computer-basics" className="cc-media" tabIndex={-1} aria-hidden="true">
                <img src="/assets/home/course-computer-basics-1200.webp" srcSet="/assets/home/course-computer-basics-700.webp 700w, /assets/home/course-computer-basics-1200.webp 1200w" sizes="(max-width: 860px) 100vw, 600px" alt="" loading="lazy" decoding="async" />
              </Link>
              <div className="cc-body">
                <p className="cc-eyebrow"><span>Course 02 · Practical Skills</span><span>2 Months · All Beginners</span></p>
                <h3><Link href="/courses/computer-basics">Computer Basics</Link></h3>
                <p className="cc-desc">Hands-on everyday computer literacy focused on typing accuracy, Microsoft Office documents and spreadsheets, plus graphic design with Canva.</p>
                <ul className="cc-meta">
                  <li><svg><use href="#i-calendar"></use></svg>Tue &amp; Thu</li>
                  <li><svg><use href="#i-clock"></use></svg>3–4 PM or 8–9 PM</li>
                </ul>
                <ul className="cc-list">
                  <li><svg><use href="#i-check"></use></svg>English typing practice for speed, posture &amp; accuracy</li>
                  <li><svg><use href="#i-check"></use></svg>Microsoft Word formatting, reports, tables &amp; documents</li>
                  <li><svg><use href="#i-check"></use></svg>Microsoft Excel spreadsheets, data tables &amp; essential formulas</li>
                  <li><svg><use href="#i-check"></use></svg>Canva graphic design for posters, slides &amp; creative projects</li>
                </ul>
                <div className="cc-pricing">
                  <div><small>Monthly Fee</small> <strong><s data-early-bird-only="" data-price-course="computer-basics" data-price-plan="monthly" data-price-part="regular">Rs. 3,500</s> <span data-price-course="computer-basics" data-price-plan="monthly" data-price-part="active">Rs. 3,000</span></strong></div>
                  <div><small>One-Time (2 Months)</small> <strong><s data-early-bird-only="" data-price-course="computer-basics" data-price-plan="onetime" data-price-part="regular">Rs. 6,000</s> <span data-price-course="computer-basics" data-price-plan="onetime" data-price-part="active">Rs. 5,500</span></strong></div>
                </div>
                <div className="cc-actions"><Link href="/courses/computer-basics" className="btn btn-ghost">Course Details</Link> <Link href="/enroll?course=computer-basics" className="btn btn-accent">Enroll Now <svg className="btn-ico"><use href="#i-arrow"></use></svg></Link></div>
              </div>
            </article>
          </div>
        </div>
      </section>
      {/* ============ COURSE COMPARISON ============ */}
      <section className="section" id="compare" aria-labelledby="compareTitle">
        <div className="container">
          <div className="section-head reveal">
            <p className="kicker">Compare Courses</p>
            <h2 id="compareTitle">Side-by-side overview</h2>
            <p className="section-sub">Not sure which course to start with? Compare schedules, focus areas, duration and fees at a glance.</p>
          </div>
          <div className="compare-wrap reveal">
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Scratch Programming</th>
                  <th scope="col">Computer Basics</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Focus</th>
                  <td>Programming logic, games &amp; animations</td>
                  <td>Practical computer literacy, office tools &amp; design</td>
                </tr>
                <tr>
                  <th scope="row">Duration</th>
                  <td><b>4 Months</b> (new batch starts 19 Dec 2026)</td>
                  <td><b>2 Months</b></td>
                </tr>
                <tr>
                  <th scope="row">Core Modules</th>
                  <td>Scratch blocks, game design, animations, interactive projects, problem-solving</td>
                  <td>English Typing, MS Word, MS Excel, Canva Graphic Design</td>
                </tr>
                <tr>
                  <th scope="row">Class Days</th>
                  <td>Saturday &amp; Sunday (1 hour/class)</td>
                  <td>Tuesday &amp; Thursday (1 hour/class)</td>
                </tr>
                <tr>
                  <th scope="row">Available Batches</th>
                  <td>3:00 PM – 4:00 PM or 8:00 PM – 9:00 PM</td>
                  <td>Batch 1: 3:00 PM – 4:00 PM · Batch 2: 8:00 PM – 9:00 PM</td>
                </tr>
                <tr>
                  <th scope="row">Monthly Fee</th>
                  <td><s data-early-bird-only="" data-price-course="scratch" data-price-plan="monthly" data-price-part="regular">Rs. 5,000</s> <b data-price-course="scratch" data-price-plan="monthly" data-price-part="active">Rs. 4,200</b> / month</td>
                  <td><s data-early-bird-only="" data-price-course="computer-basics" data-price-plan="monthly" data-price-part="regular">Rs. 3,500</s> <b data-price-course="computer-basics" data-price-plan="monthly" data-price-part="active">Rs. 3,000</b> / month</td>
                </tr>
                <tr>
                  <th scope="row">One-Time Fee</th>
                  <td><s data-early-bird-only="" data-price-course="scratch" data-price-plan="onetime" data-price-part="regular">Rs. 15,000</s> <b data-price-course="scratch" data-price-plan="onetime" data-price-part="active">Rs. 10,000</b> (all 4 months)</td>
                  <td><s data-early-bird-only="" data-price-course="computer-basics" data-price-plan="onetime" data-price-part="regular">Rs. 6,000</s> <b data-price-course="computer-basics" data-price-plan="onetime" data-price-part="active">Rs. 5,500</b> (2 months)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {/* ============ WHY CHOOSE THE SAFYA ACADEMY ============ */}
      <section className="section section-tint" aria-labelledby="whyAcademyTitle">
        <div className="container">
          <div className="section-head reveal">
            <p className="kicker">Why Choose Us</p>
            <h2 id="whyAcademyTitle">Built around real understanding, not passive watching</h2>
            <p className="section-sub">Every class at The Safya Academy follows our four-step philosophy: Learn it. Understand it. Prepare it. Present it.</p>
          </div>
          <div className="pillars-grid">
            <article className="pillar-card reveal">
              <span className="pillar-ico"><svg><use href="#i-video"></use></svg></span>
              <h3>Live Interactive Teaching</h3>
              <p>No pre-recorded video playlists. Students attend live online sessions, ask questions freely, and share their screens for immediate guidance.</p>
            </article>
            <article className="pillar-card reveal">
              <span className="pillar-ico orange"><svg><use href="#i-star"></use></svg></span>
              <h3>Practical Project-Based Classes</h3>
              <p>Every concept turns into real output — from playable Scratch games to formatted Word reports, Excel sheets and Canva designs.</p>
            </article>
            <article className="pillar-card reveal">
              <span className="pillar-ico green"><svg><use href="#i-whatsapp"></use></svg></span>
              <h3>24/7 Learning Support</h3>
              <p>Stuck on homework or a project between classes? Students can message for guidance anytime so progress never stalls.</p>
            </article>
          </div>
        </div>
      </section>
      {/* ============ LEARNING OUTCOMES ============ */}
      <section className="section" aria-labelledby="outcomesTitle">
        <div className="container">
          <div className="section-head reveal">
            <p className="kicker">Learning Outcomes</p>
            <h2 id="outcomesTitle">What students walk away able to do</h2>
          </div>
          <div className="outcomes-grid">
            <article className="outcome-card reveal">
              <h3>After Scratch Programming (4 Months)</h3>
              <p>Students gain a strong foundation in programming logic and creative problem-solving.</p>
              <ul className="outcome-list">
                <li><svg><use href="#i-check"></use></svg>Build interactive games with controls, scores, levels and sound</li>
                <li><svg><use href="#i-check"></use></svg>Create animated stories with dialogue, scenes and timing</li>
                <li><svg><use href="#i-check"></use></svg>Understand loops, conditions, events and variables</li>
                <li><svg><use href="#i-check"></use></svg>Debug mistakes independently with confidence</li>
              </ul>
            </article>
            <article className="outcome-card is-cb reveal">
              <h3>After Computer Basics (2 Months)</h3>
              <p>Students build practical computer fluency useful for school, work and personal projects.</p>
              <ul className="outcome-list">
                <li><svg><use href="#i-check"></use></svg>Type English faster and more accurately with proper technique</li>
                <li><svg><use href="#i-check"></use></svg>Create clean, well-formatted documents and reports in MS Word</li>
                <li><svg><use href="#i-check"></use></svg>Organize data, use formulas and build charts in MS Excel</li>
                <li><svg><use href="#i-check"></use></svg>Design posters, slides and social graphics in Canva</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
      {/* ============ FINAL CTA ============ */}
      <section className="final-cta" aria-labelledby="ctaTitle">
        <div className="container final-inner reveal">
          <h2 id="ctaTitle">Ready to start learning with us?</h2>
          <p>Reserve your seat in Scratch Programming or Computer Basics in less than a minute — or reach out on WhatsApp if you have any questions.</p>
          <div className="hero-ctas" style={{ justifyContent: "center", marginTop: "0" } as React.CSSProperties}><Link href="/enroll" className="btn btn-accent btn-lg">Enroll Now <svg className="btn-ico"><use href="#i-arrow"></use></svg></Link> <Link href="/contact" className="btn btn-ghost btn-lg">Ask a Question</Link></div>
        </div>
      </section>
    </PageShell>
  );
}
