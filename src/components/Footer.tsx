import Link from "next/link";
import { SAFYA_CONFIG, WA_NUMBER } from "@/lib/config";
import CurrentYear from "./CurrentYear";

const SOCIAL_NAMES: Record<string, string> = { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok" };

export default function Footer() {
  const social = SAFYA_CONFIG.social;
  const socials = Object.keys(SOCIAL_NAMES).filter((k) => social[k]);

  return (
    <footer className="site-footer">
      <div className="f-mark" aria-hidden="true">
        {"The Safya Academy".split("").map((ch, i) => (ch === " " ? <i key={i}> </i> : <span key={i}>{ch}</span>))}
      </div>
      <div className="container footer-grid">
        <div className="f-brand">
          <Link href="/" className="brand brand-light" aria-label="The Safya Academy — Home">
            <span className="brand-badge" aria-hidden="true">
              <img src="/assets/logo-mark.webp" width={44} height={44} alt="" />
            </span>
            <span className="brand-text"><b>THE SAFYA</b><small>ACADEMY</small></span>
          </Link>
          <p>Live online classes in Scratch Programming and Computer Basics for ages 7–15.</p>
          <p className="f-tagline">Learn it. Understand it. Prepare it. Present it.</p>
          <Link href="/enroll" className="btn btn-accent f-cta">Register Now <svg className="btn-ico"><use href="#i-arrow" /></svg></Link>
        </div>

        <div className="f-col">
          <h3>Our Courses</h3>
          <ul>
            <li><Link href="/courses/scratch">Scratch Programming (4 Months)</Link></li>
            <li><Link href="/courses/computer-basics">Computer Basics (2 Months)</Link></li>
            <li><Link href="/#compare">Compare Courses</Link></li>
            <li><Link href="/enroll">Enroll Now</Link></li>
          </ul>
        </div>

        <div className="f-col">
          <h3>Academy</h3>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/courses/scratch#faqs">Scratch FAQs</Link></li>
            <li><Link href="/courses/computer-basics#faqs">Computer Basics FAQs</Link></li>
          </ul>
        </div>

        <div className="f-col" id="footerContact">
          <h3>Contact</h3>
          <ul id="contactList">
            {WA_NUMBER ? (
              <li>
                <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener">
                  <svg><use href="#i-whatsapp" /></svg>
                  {SAFYA_CONFIG.whatsappDisplay || "+" + WA_NUMBER}
                </a>
              </li>
            ) : null}
            {SAFYA_CONFIG.email ? (
              <li>
                <a href={`mailto:${encodeURI(SAFYA_CONFIG.email)}`}>
                  <svg><use href="#i-mail" /></svg>
                  {SAFYA_CONFIG.email}
                </a>
              </li>
            ) : null}
            <li className="f-hours"><b>Scratch</b> Sat &amp; Sun · 3–4 PM / 8–9 PM</li>
            <li className="f-hours"><b>Computer Basics</b> Tue &amp; Thu · 3–4 PM / 8–9 PM</li>
            {!WA_NUMBER && !SAFYA_CONFIG.email ? (
              <li><Link href="/enroll"><svg><use href="#i-arrow" /></svg>Enrollment form</Link></li>
            ) : null}
          </ul>
          <div className="socials" id="socialList">
            {socials.map((k) => (
              <a key={k} href={encodeURI(social[k])} target="_blank" rel="noopener">{SOCIAL_NAMES[k]}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="container f-bottom">
        <p>© <CurrentYear /> The Safya Academy. All rights reserved.</p>
        <p>Scratch is a project of the Scratch Foundation. The Safya Academy is not affiliated with the Scratch Foundation.</p>
      </div>
    </footer>
  );
}
