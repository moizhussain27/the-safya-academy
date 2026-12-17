import Link from "next/link";
import HeroVisual from "@/components/scratch/HeroVisual";
import { PROJECT_RANGE } from "@/lib/scratchProgram";

/**
 * Homepage feature for the flagship Scratch course. Borrows the editor visual
 * from the Scratch course page so the two pages feel like one product.
 */
export default function FlagshipScratch() {
  return (
    <section className="home-flagship" id="flagship" aria-labelledby="flagshipTitle">
      <div className="hf-bg" aria-hidden="true" />
      <div className="container hf-grid">
        <div className="hf-copy reveal">
          <p className="hf-kicker"><svg aria-hidden="true"><use href="#i-star-fill" /></svg>Our flagship course</p>
          <h2 id="flagshipTitle">Scratch Coding for Kids</h2>
          <p className="hf-sub">Ages 7–15 · Live online · <b>4-month course</b> · Sat &amp; Sun · starts 19 Dec 2026</p>

          <ul className="hf-points">
            <li style={{ "--d": "80ms" } as React.CSSProperties}>
              <span className="hf-ico" aria-hidden="true"><svg><use href="#i-gamepad" /></svg></span>
              <span><b>{PROJECT_RANGE} real projects</b><small>Children build their own games, animations and interactive apps, not worksheets.</small></span>
            </li>
            <li style={{ "--d": "160ms" } as React.CSSProperties}>
              <span className="hf-ico" aria-hidden="true"><svg><use href="#i-video" /></svg></span>
              <span><b>100% live classes</b><small>A real instructor every Saturday and Sunday. Nothing is pre-recorded.</small></span>
            </li>
            <li style={{ "--d": "240ms" } as React.CSSProperties}>
              <span className="hf-ico" aria-hidden="true"><svg><use href="#i-trophy" /></svg></span>
              <span><b>Ends with their own 2D game</b><small>The course finishes with a final project each child designs and presents.</small></span>
            </li>
          </ul>

          <div className="hf-ctas">
            <Link href="/courses/scratch" className="btn btn-accent btn-lg">See the full Scratch course <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
            <Link href="/enroll?course=scratch" className="btn btn-lg hf-btn-light">Register Now</Link>
          </div>
          <p className="hf-price">
            From <b data-price-course="scratch" data-price-plan="monthly" data-price-part="active">Rs. 4,200</b> / month
            <span data-early-bird-only=""> · Early Bird until 19 Dec 2026</span>
          </p>
        </div>

        <div className="hf-visual reveal" style={{ "--d": "120ms" } as React.CSSProperties}>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
