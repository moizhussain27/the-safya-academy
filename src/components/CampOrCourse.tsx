import Link from "next/link";
import { CAMP_DATES_LABEL, CAMP_ID, campMinTotal, getCourse, isOpenToJoin } from "@/lib/courses";
import { PromoAmount } from "./camp/PromoFee";
import Live from "./Live";
import "./camp/nc.css";

/** The two kinds of class, side by side. Leaves the page with the camp. */
export default function CampOrCourse() {
  return (
    <section className="ncv" aria-labelledby="ncvTitle" data-camp-open="" hidden={!isOpenToJoin(CAMP_ID)} suppressHydrationWarning>
      <div className="container">
        <h2 id="ncvTitle">Camp or monthly course?</h2>
        <div className="ncv-pair">
          <Link className="ncv-card is-camp" href={getCourse(CAMP_ID)!.pagePath}>
            <span className="ncv-tag">Winter Camp</span>
            <b className="ncv-big">Holidays</b>
            <span className="ncv-what">A short try, ages 10–15</span>
            <span className="ncv-logos">{["scratch", "python", "roblox"].map((t) => <img key={t} src={`/assets/tools/sm/${t}.webp`} width={480} height={480} alt="" loading="lazy" />)}</span>
            <ul><li>{CAMP_DATES_LABEL}</li><li>Choose 2 or 3 small courses</li><li>From <PromoAmount usual={campMinTotal()}><Live of="camp-min:camp" /></PromoAmount>, paid once</li></ul>
            <span className="ncv-next">See the camp →</span>
          </Link>
          <span className="ncv-or" aria-hidden="true">or</span>
          <a className="ncv-card is-course" href="#monthly">
            <span className="ncv-tag">Monthly course</span>
            <b className="ncv-big">2–6 months</b>
            <span className="ncv-what">One subject, learned fully</span>
            <span className="ncv-logos is-pick"><img src="/assets/tools/sm/scratch.webp" width={480} height={480} alt="" loading="lazy" /><i>or</i><img src="/assets/tools/sm/python.webp" width={480} height={480} alt="" loading="lazy" /><i>or</i><img src="/assets/tools/sm/roblox.webp" width={480} height={480} alt="" loading="lazy" /></span>
            <ul><li>2 classes a week</li><li>Choose 1 course</li><li>Pay monthly or once</li></ul>
            <span className="ncv-next">See monthly courses ↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
