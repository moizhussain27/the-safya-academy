import Link from "next/link";
import { classTimes, courseKind, courseTitle, enrollHref, feeParts, getCourse, TEN_MONTHS_FEE, TEN_MONTHS_ID } from "@/lib/courses";
import Seal from "./home/Seal";
import Live from "./Live";
import { PromoAmount, PromoPay, PromoTag, PromoWas } from "./camp/PromoFee";
import "./home/ten.css";
import "./courselist.css";

/* The monthly courses on /courses. Fees, ages, dates and times come from courses.ts. */
const CARDS = [
  { id: "scratch", tone: "scratch", text: "Make games with colourful blocks.", art: "/assets/home/course-scratch-2k" },
  { id: "computer-basics", tone: "cb", text: "Typing, Word, Excel and Canva.", art: "/assets/home/course-computer-basics-2k" },
  { id: "young-ai-creators", tone: "ai", text: "Stories, pictures and videos with AI.", art: "/assets/camp/young-ai-creators" },
  { id: "python", tone: "python", text: "Real code, from the first line.", art: "/assets/camp/python" },
  { id: "game-creator", tone: "roblox", text: "Build a full 3D game.", art: "/assets/camp/roblox-crew" },
];

export default function CourseList() {
  return (
    <>
      <ul className="cl">
        {CARDS.map((r) => {
          const c = getCourse(r.id)!;
          return (
            <li key={r.id} id={r.id}>
              <article className={`cl-card is-${r.tone}`}>
                <Link className="cl-art" href={c.pagePath} tabIndex={-1} aria-hidden="true">
                  <img src={`${r.art}-700.webp`} srcSet={`${r.art}-700.webp 700w, ${r.art}-1200.webp 1200w`} sizes="(max-width: 700px) 100vw, 600px" width={700} height={394} alt="" loading="lazy" decoding="async" />
                </Link>
                <div className="cl-body">
                  <p className="cl-tags"><span className="cl-kind">{courseKind(r.id)}</span><Live className="cl-seats" of={`seats:${r.id}`} /></p>
                  <h3><Link href={c.pagePath}>{c.name}</Link></h3>
                  <p className="cl-text">{r.text}</p>
                  <dl className="cl-facts">
                    <div><dt>Ages</dt><dd>{c.enrollment.minAge}–{c.enrollment.maxAge}</dd></div>
                    <div><dt>Starts</dt><dd><Live of={`start:${r.id}`} /></dd></div>
                    <div><dt>Class</dt><dd>{classTimes(r.id).map((t) => <span key={t.days}>{t.days} <small>{t.time}</small></span>)}</dd></div>
                  </dl>
                  <PromoPay id={r.id} />
                  <div className="cl-pay">
                    <p className="cl-fee"><b><Live of={`fee:${r.id}`} /></b><span>/month</span><Live className="cl-was" of={`was:${r.id}`} /></p>
                    <Live className="cl-offer" of={`offer:${r.id}`} />
                  </div>
                  <p className="cl-btns">
                    <Link className="btn btn-primary" href={enrollHref(r.id)}>Enroll<span className="sr-only"> in {c.name}</span></Link>
                    <Link className="btn btn-outline" href={c.pagePath}>Details<span className="sr-only"> of {c.name}</span></Link>
                  </p>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      <TenMonthCard />
    </>
  );
}

/** The 10-month plan: one wide card, the most important one on the page. */
function TenMonthCard() {
  const c = getCourse(TEN_MONTHS_ID)!;
  const p = feeParts(TEN_MONTHS_ID);
  const scratch = getCourse("scratch")!.durationMonths;
  return (
    <article className="cx" id={TEN_MONTHS_ID} aria-labelledby="cxTitle">
      <div className="cx-main">
        <p className="cx-tag">Premium · {c.durationMonths} months</p>
        <h3 id="cxTitle"><Link href={c.pagePath}>{courseTitle(TEN_MONTHS_ID)}</Link></h3>
        <ol className="cx-path">
          <li><img src="/assets/tools/sm/scratch.webp" width={480} height={480} alt="" loading="lazy" /><b>Scratch</b><small>{scratch} months</small></li>
          <li><img src="/assets/tools/sm/roblox.webp" width={480} height={480} alt="" loading="lazy" /><b>Roblox</b><small>{c.durationMonths - scratch} months</small></li>
          <li><Seal id="cx-seal" /><b>Certificate</b><small>TSACGD</small></li>
        </ol>
      </div>
      <div className="cx-pay">
        <p className="cx-fee"><PromoWas usual={TEN_MONTHS_FEE} /><b><PromoAmount usual={TEN_MONTHS_FEE} /></b><span>{p.per}</span><PromoTag /></p>
        <dl>
          <div><dt>Ages</dt><dd>{c.enrollment.minAge}–{c.enrollment.maxAge}</dd></div>
          <div><dt>Starts</dt><dd><Live of={`start:${TEN_MONTHS_ID}`} /></dd></div>
        </dl>
        <Link className="btn btn-lg cx-go" href={enrollHref(TEN_MONTHS_ID)}>Enroll<span className="sr-only"> in {courseTitle(TEN_MONTHS_ID)}</span></Link>
        <Link className="cx-more" href={c.pagePath}>See all {c.durationMonths} months</Link>
      </div>
    </article>
  );
}
