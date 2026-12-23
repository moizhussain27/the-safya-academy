import Link from "next/link";
import Seal from "@/components/home/Seal";
import { COURSES, TEN_MONTHS_FEE, TEN_MONTHS_ID } from "@/lib/courses";
import { PromoAmount, PromoTag } from "@/components/camp/PromoFee";
import "@/components/home/ten.css";
import "./certband.css";

const SEPARATE = COURSES.scratch.pricing.onetime!.regular + COURSES["game-creator"].pricing.monthly!.regular * COURSES["game-creator"].durationMonths;
const rs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;

/** Above the footer, except on the course pages: the 10-month plan and its title. */
export default function CertBand() {
  const plan = COURSES[TEN_MONTHS_ID];
  return (
    <section className="cb2" aria-labelledby="cb2Title">
      <div className="container cb2-in">
        <Seal id="cb2-seal" />
        <div className="cb2-text">
          <p className="cb2-tag">Premium · 10-month program</p>
          <p className="cb2-gamer">From Gamer to a Game Developer</p>
          <h2 id="cb2Title">Become a <span>Certified Game Developer</span></h2>
          <p className="cb2-sub">Turn Screen Time into a Real Skill.</p>
          <p className="cb2-price"><PromoTag /><b><PromoAmount usual={TEN_MONTHS_FEE} /></b> paid once <s>{rs(SEPARATE)}</s> <span>Starts {plan.startsOn}</span></p>
        </div>
        <div className="cb2-go">
          <Link className="btn btn-lg cb2-btn" href="/enroll/certified-game-developer">Enroll now</Link>
          <Link className="cb2-link" href={plan.pagePath}>See the 10-month plan <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
