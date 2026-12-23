import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import EnrollForm from "@/components/enroll/EnrollForm";
import { PromoAmount, PromoTag } from "@/components/camp/PromoFee";
import TenSaves from "@/components/home/TenSaves";
import Seal from "@/components/home/Seal";
import RoadmapPeek from "./RoadmapPeek";
import { COURSES, TEN_MONTHS_FEE, TEN_MONTHS_ID } from "@/lib/courses";
import "../enroll.css";
import "@/components/home/ten.css";
import "./premium-enroll.css";

export const metadata: Metadata = pageMeta(
  "/enroll/certified-game-developer",
  "Enroll: Certified Game Developer, 10-Month Plan | The Safya Academy",
  "Premium enrollment for the 10-month plan: Scratch, then Roblox, ending with the title Certified Game Developer (TSACGD). Rs. 55,000 paid once.",
);

const plan = COURSES[TEN_MONTHS_ID];
const SEPARATE = COURSES.scratch.pricing.onetime!.regular + COURSES["game-creator"].pricing.monthly!.regular * COURSES["game-creator"].durationMonths;
const rs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;
const INCLUDED = [
  "First 4 months: Scratch coding",
  "Next 6 months: Roblox game development",
  "A Scratch and a Roblox certificate",
  "The title Certified Game Developer (TSACGD)",
  "24/7 learning support on WhatsApp",
];

export default function PremiumEnrollPage() {
  return (
    <PageShell active="enroll" certBand={false} waText="Hello The Safya Academy! I have a question about enrolling in the 10-month Certified Game Developer plan.">
      <div className="erp">
        <section className="erp-hero" aria-labelledby="erpTitle">
          <div className="container erp-grid">
            <div className="erp-copy">
              <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href={plan.pagePath}>10-Month Plan</Link> <span aria-hidden="true">/</span> <span>Enroll</span></nav>
              <p className="erp-kicker">Premium enrollment</p>
              <p className="erp-gamer">From Gamer to a Game Developer</p>
              <h1 id="erpTitle">Enroll your child as a future <span>Certified Game Developer</span></h1>
              <p className="erp-lead">10 months of live classes: Scratch first, then Roblox. One payment now, and the title TSACGD at the end.</p>
              <dl className="erp-facts">
                <div><dt>Starts</dt><dd>{plan.startsOn}</dd></div>
                <div><dt>Classes</dt><dd>{plan.schedule.shortDays}</dd></div>
                <div><dt>Ages</dt><dd>{plan.ageGroup.replace(" Years", "")}</dd></div>
                <div><dt>Length</dt><dd>10 months</dd></div>
              </dl>
              <RoadmapPeek />
            </div>
            <aside className="erp-pass" aria-label="What the plan includes">
              <div className="erp-pass-in">
                <div className="erp-pass-top">
                  <p>10-month pass</p>
                  <Seal id="erp-seal" />
                </div>
                <p className="erp-price"><b><PromoAmount usual={TEN_MONTHS_FEE} /></b> <s>{rs(SEPARATE)}</s> <PromoTag /></p>
                <p className="erp-save">You save <TenSaves /> · paid once</p>
                <ul>{INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </aside>
          </div>
        </section>
        <EnrollForm lock={TEN_MONTHS_ID} />
      </div>
    </PageShell>
  );
}
