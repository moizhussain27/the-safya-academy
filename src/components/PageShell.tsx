import Header, { type HeaderCta, type NavKey } from "./Header";
import Footer from "./Footer";
import WaFloat from "./WaFloat";

/** Header + <main> + footer + floating WhatsApp, shared by every page. */
export default function PageShell({
  active,
  cta,
  waText,
  children,
}: {
  active?: NavKey;
  cta?: HeaderCta;
  waText?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header active={active} cta={cta} />
      <main id="main">{children}</main>
      <Footer />
      <WaFloat text={waText} />
    </>
  );
}
