import Header, { type HeaderCta, type NavKey } from "./Header";
import Footer from "./Footer";
import WaFloat from "./WaFloat";
import CertBand from "./CertBand";

/** Header + <main> + footer + floating WhatsApp, shared by every page. */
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
  /** The 10-month plan above the footer; off on its own pages and on the course pages. */
  certBand?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header active={active} cta={cta} />
      <main id="main">{children}{certBand ? <CertBand /> : null}</main>
      <Footer />
      <WaFloat text={waText} />
    </>
  );
}
