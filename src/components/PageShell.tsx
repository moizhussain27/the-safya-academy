import Link from "next/link";
import { CAMP_EARLY_BIRD_LABEL, CAMP_ID } from "@/lib/courses";
import CampPrice from "./camp/CampPrice";
import Header, { type HeaderCta, type NavKey } from "./Header";
import Footer from "./Footer";
import PromoBar from "./PromoBar";
import WaFloat from "./WaFloat";
import CertBand from "./CertBand";

const campBar = (
  <>
    <span className="eb-tag">Winter Camp</span>
    <span>Start 2027 by building your own game. Save <strong><CampPrice id={CAMP_ID} part="savings" /></strong> with the Early Bird fee. <b className="eb-count">Ends {CAMP_EARLY_BIRD_LABEL}</b></span>
    <Link className="eb-bar-link" href={`/enroll?course=${CAMP_ID}`}>Enroll Now →</Link>
  </>
);

/** Header + Early Bird bar + <main> + footer + floating WhatsApp, shared by every page. */
export default function PageShell({
  active,
  cta,
  ebBar,
  ebCourse,
  waText,
  certBand = true,
  children,
}: {
  active?: NavKey;
  cta?: HeaderCta;
  ebBar?: React.ReactNode;
  /** The bar is about one course: it keeps that course's deadline and skips the site promo.
      A page without a bar of its own shows the Winter Camp. */
  ebCourse?: string;
  waText?: string;
  /** The 10-month plan above the footer; off on its own pages. */
  certBand?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      {active === "enroll" && !ebBar ? null : (
        <div className="eb-bar" data-early-bird-only="" data-eb-course={ebBar ? ebCourse : CAMP_ID}>
          <div className="container eb-bar-inner">{active === "enroll" || ebCourse ? ebBar : <PromoBar>{ebBar ?? campBar}</PromoBar>}</div>
        </div>
      )}
      <Header active={active} cta={cta} />
      <main id="main">{children}{certBand ? <CertBand /> : null}</main>
      <Footer />
      <WaFloat text={waText} />
    </>
  );
}
