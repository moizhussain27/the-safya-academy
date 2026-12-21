"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/config";

export const DONE_KEY = "safya-registration-done";

type Done = { reference: string; studentName: string; courseName: string; whatsapp: string };

/** Thank-you screen shown after a registration is saved. Details come from
    sessionStorage (never the URL), so they stay on this device only. */
export default function RegistrationDone() {
  const [done, setDone] = useState<Done | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    try {
      const raw = sessionStorage.getItem(DONE_KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch { /* storage blocked: show the general message */ }
  }, []);

  // Reference and course only: no names or phone numbers in the link.
  const shotLink = waLink(done?.reference
    ? `Hello The Safya Academy! I have registered for ${done.courseName}. My reference number is ${done.reference}. Here is my payment screenshot:`
    : "Hello The Safya Academy! I have completed my registration. Here is my payment screenshot:");

  const first = done?.studentName.split(" ")[0];

  return (
    <section className="oc-hero rd-hero" aria-labelledby="rdTitle">
      <div className="container">
        <div className="rd-check" aria-hidden="true">
          <svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg>
        </div>
        <p className="oc-tag">Registration complete</p>
        <h1 id="rdTitle">{first ? <>You&apos;re registered, <span>{first}!</span></> : <>Registration <span>done!</span></>}</h1>
        <p className="oc-lead">
          {done
            ? <>Thank you! We have received the registration for <b>{done.courseName}</b>. You will receive a message from our WhatsApp on <b>{done.whatsapp}</b> once we verify your payment and confirm your seat.</>
            : <>Thank you! We have received your registration. You will receive a message from our WhatsApp once we verify your payment and confirm your seat.</>}
        </p>

        {done?.reference ? (
          <div className="rd-ref">
            <small>Your reference number</small>
            <b>{done.reference}</b>
            <button
              type="button" className="link-btn"
              onClick={() => navigator.clipboard?.writeText(done.reference).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }, () => {})}
            >
              {copied ? "Copied!" : "Copy reference"}
            </button>
          </div>
        ) : null}

        <div className="rd-shot">
          <a href={shotLink} target="_blank" rel="noopener" className="btn btn-lg rd-shot-btn">
            <svg className="btn-ico" aria-hidden="true"><use href="#i-whatsapp" /></svg> Send Payment Screenshot
          </a>
          <p>WhatsApp opens with your message ready. Attach the screenshot and tap send.</p>
        </div>

        <ol className="rd-next" aria-label="What happens next">
          <li><span>1</span><div><b>We check your payment</b><small>Our team matches your Easypaisa screenshot.</small></div></li>
          <li><span>2</span><div><b>You get our WhatsApp message</b><small>Seat confirmation and class details.</small></div></li>
          <li><span>3</span><div><b>Classes begin</b><small>Join live with your instructor.</small></div></li>
        </ol>

        <div className="rd-actions">
          <Link href="/" className="btn btn-primary btn-lg">Go to Homepage</Link>
          <Link href="/enroll" className="btn btn-ghost btn-lg">Register another student</Link>
        </div>
      </div>
    </section>
  );
}
