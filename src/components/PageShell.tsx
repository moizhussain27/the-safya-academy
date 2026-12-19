import Header, { type HeaderCta, type NavKey } from "./Header";
import Footer from "./Footer";
import PromoBar from "./PromoBar";
import WaFloat from "./WaFloat";

/** Header + optional Early Bird bar + <main> + footer + floating WhatsApp, shared by every page. */
export default function PageShell({
  active,
  cta,
  ebBar,
  waText,
  children,
}: {
  active?: NavKey;
  cta?: HeaderCta;
  ebBar?: React.ReactNode;
  waText?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      {ebBar ? (
        <div className="eb-bar" data-early-bird-only="">
          <div className="container eb-bar-inner">{active === "enroll" ? ebBar : <PromoBar>{ebBar}</PromoBar>}</div>
        </div>
      ) : null}
      <Header active={active} cta={cta} />
      <main id="main">{children}</main>
      <Footer />
      <WaFloat text={waText} />
    </>
  );
}
