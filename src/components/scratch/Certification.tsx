import { CERT_PASS_MARK } from "@/lib/scratchProgram";

const ATTEMPTS = [
  { label: "Final exam", sub: "Attempt 1", tone: "a1" },
  { gap: true },
  { label: "Retest 1", sub: "If below 75%", tone: "a2" },
  { gap: true },
  { label: "Retest 2", sub: "If still below 75%", tone: "a3" },
] as const;

export default function Certification() {
  return (
    <section className="section section-tint sx-cert" id="certificate" aria-labelledby="certTitle">
      <div className="container">
        <div className="section-head reveal">
          <p className="kicker">Final exam &amp; certificate</p>
          <h2 id="certTitle">A certificate your child earns</h2>
          <p className="section-sub">At the end of the course, students take a final examination. A score of <b>{CERT_PASS_MARK}% or above</b> earns the official course completion certificate.</p>
        </div>

        <div className="sx-cert-grid">
          {/* Certificate-style visual (sample layout, no real student) */}
          <figure className="sx-certificate reveal" aria-label="Sample layout of The Safya Academy course completion certificate">
            <div className="sx-cert-paper">
              <div className="sx-cert-border">
                <img src="/assets/logo-mark.webp" width={52} height={52} alt="" className="sx-cert-logo" />
                <p className="sx-cert-org">The Safya Academy</p>
                <p className="sx-cert-type">Certificate of Course Completion</p>
                <p className="sx-cert-small">This certifies that</p>
                <p className="sx-cert-name">Student Name</p>
                <p className="sx-cert-small">has successfully completed</p>
                <p className="sx-cert-course">Scratch Programming</p>
                <div className="sx-cert-foot">
                  <span>Final exam score<b>{CERT_PASS_MARK}%+</b></span>
                  <span className="sx-cert-seal" aria-hidden="true"><svg><use href="#i-award" /></svg></span>
                  <span>Issued by<b>The Safya Academy</b></span>
                </div>
              </div>
            </div>
            <figcaption>Sample certificate layout</figcaption>
          </figure>

          <div className="sx-cert-info">
            <div className="sx-rule reveal">
              <span className="sx-rule-num">{CERT_PASS_MARK}<small>%</small></span>
              <div>
                <b>Minimum score to qualify</b>
                <p>The certificate is awarded only to students who score {CERT_PASS_MARK}% or higher in the final exam. It is not given automatically.</p>
              </div>
            </div>

            <div className="sx-attempts reveal">
              <p className="sx-attempts-title"><b>3 opportunities</b> in total: the first attempt + 2 retests</p>
              <ol className="sx-attempt-track">
                {ATTEMPTS.map((a, i) =>
                  "gap" in a ? (
                    <li key={i} className="sx-gap" aria-label="One week preparation gap">
                      <span className="sx-gap-line" aria-hidden="true" />
                      <span className="sx-gap-label"><svg aria-hidden="true"><use href="#i-calendar" /></svg>1 week to prepare</span>
                    </li>
                  ) : (
                    <li key={i} className={`sx-attempt ${a.tone}`}>
                      <span className="sx-attempt-dot" aria-hidden="true">{i === 0 ? 1 : i === 2 ? 2 : 3}</span>
                      <b>{a.label}</b>
                      <small>{a.sub}</small>
                    </li>
                  ),
                )}
              </ol>
              <p className="sx-attempts-note">Students who don’t reach {CERT_PASS_MARK}% on the first attempt get <b>two more chances</b>, each with a <b>one-week preparation gap</b> to review and practise.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
