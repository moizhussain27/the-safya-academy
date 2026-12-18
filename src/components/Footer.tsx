import Link from "next/link";
import { SAFYA_CONFIG, WA_NUMBER } from "@/lib/config";
import CurrentYear from "./CurrentYear";
import FooterMark from "./FooterMark";

const SOCIAL_NAMES: Record<string, string> = { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok" };

export default function Footer() {
  const social = SAFYA_CONFIG.social;
  const socials = Object.keys(SOCIAL_NAMES).filter((k) => social[k]);

  return (
    <footer className="site-footer">
      <FooterMark />
      <div className="container footer-grid">
        <div className="f-brand">
          <Link href="/" className="f-logo" aria-label="The Safya Academy — Home">
            <img src="/assets/logo-mark.webp" width={72} height={72} alt="" />
          </Link>
          <div className="f-icons">
            {WA_NUMBER ? (
              <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener" aria-label="WhatsApp"><svg aria-hidden="true"><use href="#i-whatsapp" /></svg></a>
            ) : null}
            {SAFYA_CONFIG.email ? (
              <a href={`mailto:${encodeURI(SAFYA_CONFIG.email)}`} aria-label="Email"><svg aria-hidden="true"><use href="#i-mail" /></svg></a>
            ) : null}
            {socials.map((k) => (
              <a key={k} href={encodeURI(social[k])} target="_blank" rel="noopener">{SOCIAL_NAMES[k]}</a>
            ))}
            <Link href="/enroll" aria-label="Register"><svg aria-hidden="true"><use href="#i-arrow" /></svg></Link>
          </div>
        </div>

        <div className="f-col">
          <h3>Academy</h3>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/courses/scratch#faqs">Scratch FAQs</Link></li>
            <li><Link href="/courses/computer-basics#faqs">Computer Basics FAQs</Link></li>
            <li><Link href="/enroll">Enroll Now</Link></li>
          </ul>
        </div>

        <div className="f-col">
          <h3>Courses</h3>
          <ul>
            <li><Link href="/courses/scratch">Scratch Programming</Link></li>
            <li><Link href="/courses/computer-basics">Computer Basics</Link></li>
            <li><Link href="/courses">All Courses</Link></li>
            <li><Link href="/#compare">Compare Courses</Link></li>
          </ul>
        </div>

        <div className="f-col" id="footerContact">
          <h3>Contact</h3>
          <ul id="contactList">
            <li className="f-line"><b>Scratch: Sat &amp; Sun</b> 3–4 PM / 8–9 PM</li>
            <li className="f-line"><b>Computer Basics: Tue &amp; Thu</b> 3–4 PM / 8–9 PM</li>
            {WA_NUMBER ? (
              <li><a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener">WhatsApp {SAFYA_CONFIG.whatsappDisplay || "+" + WA_NUMBER}</a></li>
            ) : null}
            {SAFYA_CONFIG.email ? (
              <li><a href={`mailto:${encodeURI(SAFYA_CONFIG.email)}`}>{SAFYA_CONFIG.email}</a></li>
            ) : null}
            {!WA_NUMBER && !SAFYA_CONFIG.email ? (
              <li><Link href="/enroll">Enrollment form</Link></li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="container f-bottom">
        <p>© <CurrentYear /> The Safya Academy. All rights reserved.</p>
      </div>
    </footer>
  );
}
