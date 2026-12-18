// Converted from legacy-static/contact.html. Content is unchanged from the static site.
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Contact Us | The Safya Academy",
  description: "Contact The Safya Academy on WhatsApp for questions about Scratch Programming, Computer Basics, class timings, fees or enrollment.",
};

export default function ContactPage() {
  return (
    <PageShell
      active="contact"
      ebBar={
      <>
        <span className="eb-tag">Early Bird</span>
        <span>Save up to <strong>Rs. 5,000</strong> on your child&apos;s course. <b className="eb-count" data-eb-countdown="">Ends 19 December 2026</b></span>
        <Link className="eb-bar-link" href="/enroll">Claim Early Bird Fee →</Link>
      </>
    }
    >
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Contact</span></nav>
          <h1>We’re happy to help.</h1>
          <p className="lead">Have questions about Scratch Programming, Computer Basics, class timings, fees or enrollment? Message us directly on WhatsApp for a quick, clear response.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card reveal">
            <h2>Direct WhatsApp Support</h2>
            <p>Reach The Safya Academy team directly for course guidance, class timings or payment verification.</p>
            <div className="account-details" style={{ marginBottom: "20px" } as React.CSSProperties}>
              <div><span>WhatsApp Number</span> <b data-wa-display="">+92 310 6534721</b></div>
              <div><span>Online Classes</span> <b>Pakistan Standard Time (PKT)</b></div>
              <div><span>Email</span> <b><a href="mailto:thesafyaacademy@gmail.com">thesafyaacademy@gmail.com</a></b></div>
            </div>
            <a href="#" className="btn btn-primary btn-lg btn-block" data-wa-link="Hello The Safya Academy! I have a question about your courses."><svg className="btn-ico"><use href="#i-whatsapp"></use></svg> Chat on WhatsApp</a>
          </div>
          <div className="contact-card reveal">
            <h2>Quick Inquiry Topics</h2>
            <p>Select a topic to open WhatsApp with a pre-filled message.</p>
            <div className="topic-list"><a href="#" className="topic-item" data-wa-link="Hello The Safya Academy! I have a question about the Scratch Programming course (4 months)."><span><b>Scratch Programming Inquiry</b><small>Curriculum, ages 7–15, Sat &amp; Sun timings</small></span> <svg><use href="#i-arrow"></use></svg></a> <a href="#" className="topic-item" data-wa-link="Hello The Safya Academy! I have a question about the Computer Basics course (Typing, MS Word, Excel & Canva)."><span><b>Computer Basics Inquiry</b><small>2-month course, Tue &amp; Thu, 3–4 PM or 8–9 PM</small></span> <svg><use href="#i-arrow"></use></svg></a> <a href="#" className="topic-item" data-wa-link="Hello The Safya Academy! I would like help with fees, Early Bird discount, or Easypaisa payment."><span><b>Fees &amp; Payment Help</b><small>Early Bird offer, monthly vs one-time payment</small></span> <svg><use href="#i-arrow"></use></svg></a> <Link href="/enroll" className="topic-item"><span><b>Ready to Register?</b><small>Go straight to the registration form</small></span> <svg><use href="#i-arrow"></use></svg></Link></div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
