// Converted from legacy-static/courses/computer-basics.html. Content is unchanged from the static site.
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import "./computer-basics.css";
import { CanvaLogo, ExcelLogo, WordLogo } from "@/components/BrandLogos";

export const metadata: Metadata = {
  title: "Computer Basics Course (Typing, MS Office & Canva) | The Safya Academy",
  description: "2-month live online Computer Basics course covering English typing, Microsoft Word, Microsoft Excel, and Canva graphic design. Classes every Tuesday & Thursday with two batch timings.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Computer Basics",
  "description": "A 2-month live online practical computer skills course covering English typing, Microsoft Word, Microsoft Excel, and Canva graphic design.",
  "provider": {
    "@type": "EducationalOrganization",
    "name": "The Safya Academy"
  },
  "educationalLevel": "Beginner",
  "inLanguage": "en",
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": "online",
    "courseSchedule": {
      "@type": "Schedule",
      "byDay": [
        "https://schema.org/Tuesday",
        "https://schema.org/Thursday"
      ],
      "duration": "PT1H",
      "repeatFrequency": "P1W"
    }
  }
};

export default function ComputerBasicsPage() {
  return (
    <PageShell
      active="courses"
      cta={{"label":"Enroll in Computer Basics","href":"/enroll?course=computer-basics","variant":"accent"}}
      waText="Hello The Safya Academy! I have a question about the Computer Basics course."
      ebBar={
      <>
        <span className="eb-tag">Early Bird Offer</span>
        <span>Computer Basics starts at <strong>Rs. 3,000/mo</strong> or <strong>Rs. 5,500 one-time</strong> until <strong>19 December 2026</strong>.</span>
        <Link className="eb-bar-link" href="/enroll?course=computer-basics">Enroll Now →</Link>
      </>
    }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* ============ HERO ============ */}
      <section className="hero" aria-labelledby="heroTitle">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/#courses">Our Courses</Link> <span aria-hidden="true">/</span> <span>Computer Basics</span></nav>
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-block" aria-hidden="true"></span>Course 02 · Practical Digital Skills</p>
            <h1 id="heroTitle">Everyday Computer Skills, <span className="hl">Mastered Practically.</span></h1>
            <p className="lead">A focused 2-month live online course built for real-world productivity — covering <strong>English Typing</strong>, <strong>Microsoft Word</strong>, <strong>Microsoft Excel</strong>, and <strong>Canva Graphic Design</strong>.</p>
            <ul className="hero-facts" aria-label="Course highlights">
              <li><span className="fact-ico"><svg><use href="#i-hourglass"></use></svg></span>2 Months</li>
              <li><span className="fact-ico"><svg><use href="#i-calendar"></use></svg></span>Tue &amp; Thu Classes</li>
              <li><span className="fact-ico"><svg><use href="#i-laptop"></use></svg></span>Hands-On Practice</li>
            </ul>
            <div className="hero-ctas"><Link href="/enroll?course=computer-basics" className="btn btn-accent btn-lg">Enroll in Computer Basics <svg className="btn-ico"><use href="#i-arrow"></use></svg></Link> <a href="#schedule" className="btn btn-ghost btn-lg">See Batches &amp; Fees</a></div>
          </div>
          {/* Computer Basics hero visual: typing, documents, spreadsheets and design around one laptop */}
          <figure className="cb-hero-art">
            <img
              src="/assets/cb/cb-hero-1100.webp"
              srcSet="/assets/cb/cb-hero-700.webp 700w, /assets/cb/cb-hero-1100.webp 1100w, /assets/cb/cb-hero-1600.webp 1600w"
              sizes="(max-width: 900px) 92vw, 560px"
              width={1100} height={886}
              alt="Illustration of a laptop surrounded by a document, a spreadsheet with a chart, a design canvas and a keyboard with the home-row keys highlighted"
              fetchPriority="high" decoding="async"
            />
            <figcaption className="cb-hero-tags">
              <span><svg className="cb-tag-logo is-kb" aria-hidden="true"><use href="#i-laptop" /></svg>Typing</span>
              <span><WordLogo className="cb-tag-logo" />Word</span>
              <span><ExcelLogo className="cb-tag-logo" />Excel</span>
              <span><CanvaLogo className="cb-tag-logo" />Canva</span>
            </figcaption>
          </figure>
        </div>
      </section>
      {/* ============ COMPLETE CURRICULUM ============ */}
      <section className="section section-tint" id="curriculum" aria-labelledby="currTitle">
        <div className="container">
          <div className="section-head reveal">
            <p className="kicker">Complete Curriculum</p>
            <h2 id="currTitle">Four practical modules that students use every day</h2>
            <p className="section-sub">This is a hands-on computer skills course — not a programming class. Students practise every tool live and complete practical assignments in each module.</p>
          </div>
          <div className="cbm-grid">
            {/* 01 · Typing */}
            <article className="cbm cbm-typing reveal" style={{ "--d": "0ms" } as React.CSSProperties}>
              <div className="cbm-art" aria-hidden="true">
                <span className="cbm-logo is-kb"><svg><use href="#i-laptop" /></svg></span>
                <div className="cbm-kb">
                  {["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"].map((row) => (
                    <div className="cbm-kb-row" key={row}>
                      {row.split("").map((k) => <span key={k} className={k === "F" || k === "J" ? "is-home" : undefined} />)}
                    </div>
                  ))}
                  <div className="cbm-kb-row"><span className="is-space" /></div>
                </div>
                <div className="cbm-meter"><span>Accuracy</span><i><b /></i></div>
              </div>
              <div className="cbm-body">
                <p className="cbm-num">Module 01 · Typing</p>
                <h3>English Typing Practice</h3>
                <p className="cbm-desc">Correct finger placement first, then accuracy, then speed, so every other computer task gets easier.</p>
                <ul className="cbm-chips">
                  <li>Home-row technique</li><li>Accuracy drills</li><li>Speed tracking</li><li>Shortcuts</li>
                </ul>
                <p className="cbm-outcome"><svg><use href="#i-check" /></svg>Faster, cleaner typing with confident keyboard control</p>
              </div>
            </article>

            {/* 02 · Word */}
            <article className="cbm cbm-word reveal" style={{ "--d": "90ms" } as React.CSSProperties}>
              <div className="cbm-art" aria-hidden="true">
                <span className="cbm-logo"><WordLogo /></span>
                <div className="cbm-doc">
                  <span className="cbm-doc-h" />
                  <span /><span /><span className="is-short" />
                  <div className="cbm-doc-split"><span className="cbm-doc-img" /><div><span /><span /><span className="is-short" /></div></div>
                  <span /><span className="is-short" />
                </div>
                <span className="cbm-tag">PDF</span>
              </div>
              <div className="cbm-body">
                <p className="cbm-num">Module 02 · Documents</p>
                <h3>Microsoft Word</h3>
                <p className="cbm-desc">Create, format and polish documents for school assignments, applications and everyday work.</p>
                <ul className="cbm-chips">
                  <li>Layout &amp; typography</li><li>Tables &amp; images</li><li>Headers &amp; page numbers</li><li>Export to PDF</li>
                </ul>
                <p className="cbm-outcome"><svg><use href="#i-check" /></svg>Well-structured reports, letters and school projects</p>
              </div>
            </article>

            {/* 03 · Excel */}
            <article className="cbm cbm-excel reveal" style={{ "--d": "180ms" } as React.CSSProperties}>
              <div className="cbm-art" aria-hidden="true">
                <span className="cbm-logo"><ExcelLogo /></span>
                <div className="cbm-sheet">
                  <div className="cbm-fx"><b>fx</b><span>=SUM(B2:B5)</span></div>
                  <div className="cbm-cells">
                    {Array.from({ length: 15 }, (_, i) => <span key={i} className={i < 3 ? "is-head" : i === 14 ? "is-sum" : undefined} />)}
                  </div>
                </div>
                <div className="cbm-chart"><i style={{ "--h": "45%" } as React.CSSProperties} /><i style={{ "--h": "70%" } as React.CSSProperties} /><i style={{ "--h": "55%" } as React.CSSProperties} /><i style={{ "--h": "90%" } as React.CSSProperties} /></div>
              </div>
              <div className="cbm-body">
                <p className="cbm-num">Module 03 · Spreadsheets</p>
                <h3>Microsoft Excel</h3>
                <p className="cbm-desc">Organise information, calculate automatically and turn numbers into clear charts, without the fear.</p>
                <ul className="cbm-chips">
                  <li>Clean data tables</li><li>SUM, AVERAGE, COUNT</li><li>Sort &amp; filter</li><li>Charts</li>
                </ul>
                <p className="cbm-outcome"><svg><use href="#i-check" /></svg>Budgets, mark sheets, trackers and charts</p>
              </div>
            </article>

            {/* 04 · Canva & graphic design */}
            <article className="cbm cbm-design reveal" style={{ "--d": "270ms" } as React.CSSProperties}>
              <div className="cbm-art" aria-hidden="true">
                <span className="cbm-logo"><CanvaLogo /></span>
                <div className="cbm-canvas">
                  <span className="cbm-shape s-circle" />
                  <span className="cbm-shape s-tri" />
                  <span className="cbm-shape s-bar" />
                  <span className="cbm-shape s-star"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg></span>
                </div>
                <div className="cbm-swatches"><i /><i /><i /><i /></div>
              </div>
              <div className="cbm-body">
                <p className="cbm-num">Module 04 · Graphic Design</p>
                <h3>Canva Graphic Design</h3>
                <p className="cbm-desc">Practical design basics (colour, fonts and alignment) to turn ideas into eye-catching visuals.</p>
                <ul className="cbm-chips">
                  <li>Templates &amp; elements</li><li>Colour &amp; typography</li><li>Posters &amp; slides</li><li>Print &amp; digital export</li>
                </ul>
                <p className="cbm-outcome"><svg><use href="#i-check" /></svg>A mini portfolio of posters, slides and designs</p>
              </div>
            </article>
          </div>
          <p className="cbm-tm">Microsoft Word and Microsoft Excel are trademarks of Microsoft Corporation. Canva is a trademark of Canva Pty Ltd. They are named here only to describe the software students learn; The Safya Academy is not affiliated with or endorsed by these companies.</p>
        </div>
      </section>
      {/* ============ COURSE DETAILS & SCHEDULE (TUESDAY & THURSDAY ONLY) ============ */}
      <section className="section" id="schedule" aria-labelledby="schedHeading">
        <div className="container">
          <div className="section-head reveal">
            <p className="kicker">Schedule &amp; Batches</p>
            <h2 id="schedHeading">Two convenient Tuesday &amp; Thursday batches</h2>
            <p className="section-sub">Both batches cover the exact same 2-month Computer Basics curriculum. Choose the timing that fits your routine.</p>
          </div>
          <div className="course-grid">
            <article className="course-card reveal">
              <div className="cc-head">
                <div>
                  <span className="cc-label">Course 02</span>
                  <h3>Computer Basics</h3>
                </div>
                <span className="cc-badge">Live online</span>
              </div>
              <dl className="facts">
                <div>
                  <dt><svg><use href="#i-hourglass"></use></svg>Duration</dt>
                  <dd>2 Months</dd>
                </div>
                <div>
                  <dt><svg><use href="#i-calendar"></use></svg>Class Days</dt>
                  <dd>Tuesday &amp; Thursday</dd>
                </div>
                <div>
                  <dt><svg><use href="#i-clock"></use></svg>Class Duration</dt>
                  <dd>1 Hour</dd>
                </div>
                <div>
                  <dt><svg><use href="#i-repeat"></use></svg>Classes Per Week</dt>
                  <dd>2</dd>
                </div>
                <div>
                  <dt><svg><use href="#i-video"></use></svg>Format</dt>
                  <dd>Live Interactive</dd>
                </div>
                <div>
                  <dt><svg><use href="#i-seed"></use></svg>Level</dt>
                  <dd>Beginner Friendly</dd>
                </div>
              </dl>
              <p className="cc-note"><svg><use href="#i-check"></use></svg>No prior computer experience required. Students follow along live with step-by-step screen guidance and receive 24/7 support between classes.</p>
            </article>
            <aside className="schedule-card reveal" aria-labelledby="cbSchedTitle">
              <h3 id="cbSchedTitle">Computer Basics schedule</h3>
              <ol className="week" aria-label="Computer Basics class days: Tuesday and Thursday">
                <li>Mon</li>
                <li className="on">Tue</li>
                <li>Wed</li>
                <li className="on">Thu</li>
                <li>Fri</li>
                <li>Sat</li>
                <li>Sun</li>
              </ol>
              <p className="slot-label">Select your preferred batch (Tue &amp; Thu)</p>
              <div className="slots"><Link href="/enroll?course=computer-basics&batch=batch-1" className="slot"><span className="slot-ico sun" aria-hidden="true"></span> <span><b>Batch 1 · 3:00 PM – 4:00 PM</b><small>Tuesday &amp; Thursday</small></span> <svg className="slot-arrow"><use href="#i-arrow"></use></svg></Link> <Link href="/enroll?course=computer-basics&batch=batch-2" className="slot"><span className="slot-ico moon" aria-hidden="true"></span> <span><b>Batch 2 · 8:00 PM – 9:00 PM</b><small>Tuesday &amp; Thursday</small></span> <svg className="slot-arrow"><use href="#i-arrow"></use></svg></Link></div>
            </aside>
          </div>
        </div>
      </section>
      {/* ============ PRICING ============ */}
      <section className="section section-tint" id="pricing" aria-labelledby="priceTitle">
        <div className="container">
          <div className="section-head reveal">
            <p className="kicker">Computer Basics Fees</p>
            <h2 id="priceTitle">Transparent pricing for the complete 2-month course</h2>
            <p className="section-sub">Choose monthly payments or save more with a single one-time payment for all 4 modules.</p>
          </div>
          <div className="eb-notice reveal" data-early-bird-only=""><span className="eb-tag">Early Bird Discount</span> <span>Register by <strong>19 December 2026</strong> (Asia/Karachi time) to get Early Bird pricing. Regular pricing applies automatically after the deadline.</span></div>
          <div className="price-grid">
            <article className="price-card reveal" aria-labelledby="cbMonthly">
              <h3 id="cbMonthly">Monthly Plan</h3>
              <p className="price"><span className="cur">Rs.</span> <span data-price-course="computer-basics" data-price-plan="monthly" data-price-part="active-number">3,000</span> <span className="per">/ month</span></p>
              <p className="price-compare" data-early-bird-only=""><s data-price-course="computer-basics" data-price-plan="monthly" data-price-part="regular">Rs. 3,500</s> <span className="eb-save-chip">Save <span data-price-course="computer-basics" data-price-plan="monthly" data-price-part="savings">Rs. 500</span>/mo</span></p>
              <p className="price-note" data-regular-only="">Regular monthly fee · Pay month by month</p>
              <ul className="price-list">
                <li><svg><use href="#i-check"></use></svg>Flexible monthly payments across 2 months</li>
                <li><svg><use href="#i-check"></use></svg>Includes Typing, MS Word, MS Excel &amp; Canva</li>
                <li><svg><use href="#i-check"></use></svg>Live Tue &amp; Thu classes (Batch 1 or Batch 2)</li>
              </ul>
              <Link href="/enroll?course=computer-basics&plan=monthly" className="btn btn-outline btn-block">Enroll Monthly</Link>
            </article>
            <article className="price-card featured reveal" aria-labelledby="cbOnetime">
              <span className="ribbon">Best Value · Save <span data-price-course="computer-basics" data-price-plan="onetime" data-price-part="bundle-savings">Rs. 500</span></span>
              <h3 id="cbOnetime">One-Time Payment Plan</h3>
              <p className="price"><span className="cur">Rs.</span> <span data-price-course="computer-basics" data-price-plan="onetime" data-price-part="active-number">5,500</span> <span className="per">/ 2 months</span></p>
              <p className="price-compare" data-early-bird-only=""><s data-price-course="computer-basics" data-price-plan="onetime" data-price-part="regular">Rs. 6,000</s> <span className="eb-save-chip">Early Bird · Save Rs. 500</span></p>
              <p className="price-note" data-regular-only="">Regular one-time fee · Save Rs. 1,000 vs monthly</p>
              <ul className="price-list">
                <li><svg><use href="#i-check"></use></svg>Complete 2-month Computer Basics course paid once</li>
                <li><svg><use href="#i-check"></use></svg>Includes Typing, MS Word, MS Excel &amp; Canva</li>
                <li><svg><use href="#i-check"></use></svg>Live Tue &amp; Thu classes + 24/7 learning support</li>
              </ul>
              <Link href="/enroll?course=computer-basics&plan=onetime" className="btn btn-accent btn-block">Enroll One-Time</Link>
            </article>
          </div>
        </div>
      </section>
      {/* ============ FAQ ============ */}
      <section className="section" id="faqs" aria-labelledby="faqTitle">
        <div className="container faq-grid">
          <div className="faq-intro reveal">
            <p className="kicker">FAQs</p>
            <h2 id="faqTitle">Computer Basics questions</h2>
            <p className="section-sub">Have another question about batches, software or enrollment? Reach out directly on WhatsApp.</p>
            <a href="/contact" className="btn btn-ghost" data-wa-link="Hello The Safya Academy! I have a question about the Computer Basics course.">Ask on WhatsApp <svg className="btn-ico"><use href="#i-arrow"></use></svg></a>
          </div>
          <div className="faq-list reveal">
            <details className="faq" open>
              <summary>Is Computer Basics a programming course?<span className="faq-ico" aria-hidden="true"></span></summary>
              <div className="faq-body">
                <p>No. Computer Basics focuses strictly on practical everyday computer skills: English typing, Microsoft Word, Microsoft Excel, and Canva graphic design. If you are looking for coding, explore our <Link href="/scratch" style={{ color: "var(--blue)", fontWeight: "700" } as React.CSSProperties}>Scratch Programming</Link> course.</p>
              </div>
            </details>
            <details className="faq">
              <summary>What days and times are classes held?<span className="faq-ico" aria-hidden="true"></span></summary>
              <div className="faq-body">
                <p>Computer Basics classes run every <b>Tuesday and Thursday</b>. You can pick <b>Batch 1 (3:00 PM – 4:00 PM)</b> or <b>Batch 2 (8:00 PM – 9:00 PM)</b> during registration.</p>
              </div>
            </details>
            <details className="faq">
              <summary>Do students need prior computer knowledge?<span className="faq-ico" aria-hidden="true"></span></summary>
              <div className="faq-body">
                <p>Not at all. The course is beginner-friendly and starts with clear, step-by-step guidance.</p>
              </div>
            </details>
            <details className="faq">
              <summary>How long does the Early Bird discount last?<span className="faq-ico" aria-hidden="true"></span></summary>
              <div className="faq-body">
                <p>Early Bird pricing (<b>Rs. 3,000/month</b> or <b>Rs. 5,500 one-time</b>) is valid for registrations completed by <b>19 December 2026</b> (Asia/Karachi time). Regular pricing (Rs. 3,500/month or Rs. 6,000 one-time) applies automatically afterward.</p>
              </div>
            </details>
          </div>
        </div>
      </section>
      {/* ============ FINAL CTA ============ */}
      <section className="final-cta" aria-labelledby="ctaTitle">
        <div className="container final-inner reveal">
          <h2 id="ctaTitle">Build Practical Computer Confidence in 2 Months.</h2>
          <p>Select Batch 1 (3:00 PM – 4:00 PM) or Batch 2 (8:00 PM – 9:00 PM) on Tuesday &amp; Thursday and reserve your seat today.</p>
          <Link href="/enroll?course=computer-basics" className="btn btn-accent btn-lg">Enroll in Computer Basics <svg className="btn-ico"><use href="#i-arrow"></use></svg></Link>
        </div>
      </section>
    </PageShell>
  );
}
