import { GUIDE_AGES } from "@/lib/guide";
import "./guidestart.css";

/** The guide's first question, right under the hero. Tapping an age opens the guide on its second question.
    Real links, so without JavaScript they lead to the list of courses. */
export default function GuideStart() {
  return (
    <section className="gs" aria-labelledby="gsTitle">
      <div className="container gs-in">
        <img className="gs-bot" src="/assets/camp/robot-420.webp" width={603} height={1000} alt="" loading="lazy" decoding="async" />
        <div className="gs-ask">
          <h2 id="gsTitle">How old is your child?</h2>
          <p>2 taps to the right course.</p>
        </div>
        <nav className="gs-ages" aria-labelledby="gsTitle">
          {GUIDE_AGES.map((n) => <a key={n} href="/courses" data-guide-open={n} aria-label={`${n} years old`}>{n}</a>)}
        </nav>
      </div>
    </section>
  );
}
