"use client";

/* =========================================================
   Shared page behaviours, ported from the original js/site.js:
   reveal-on-scroll, Early Bird toggles, countdown text, declarative
   price tokens (data-price-*) and contextual WhatsApp links.
   Re-runs on every client-side route change.
   ========================================================= */
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { SAFYA_CONFIG, waLink, WA_NUMBER } from "@/lib/config";
import {
  CAMP_ID, EARLY_BIRD_LABEL, FIRST_MONTH, firstMonthOff, campFromPrice, formatPKR, getEarlyBirdDaysRemaining, getPlanPricing, isEarlyBirdActive, isOpenToJoin, liveText,
} from "@/lib/courses";
import { isPromoLive } from "@/lib/promo";

export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel) as NodeListOf<T>);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- Reveal on scroll ---------- */
    let observer: IntersectionObserver | null = null;
    const revealEls = $$(".reveal:not(.in)");
    if ("IntersectionObserver" in window && !reduceMotion) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer?.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
      revealEls.forEach((el) => {
        const sibIndex = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
        el.style.transitionDelay = Math.min(Math.max(sibIndex, 0), 5) * 60 + "ms";
        observer!.observe(el);
      });
    } else {
      revealEls.forEach((el) => el.classList.add("in"));
    }

    /* ---------- Pause looping decorative animations while off screen ---------- */
    let pauser: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window && !reduceMotion) {
      pauser = new IntersectionObserver((entries) => {
        entries.forEach((e) => e.target.classList.toggle("anim-paused", !e.isIntersecting));
      }, { rootMargin: "120px 0px" });
      $$("main > section, main > div > section").forEach((el) => pauser!.observe(el));
    }

    /* ---------- Early Bird & pricing hydration ---------- */
    const now = new Date();
    const earlyBird = isEarlyBirdActive(now);
    const daysLeft = getEarlyBirdDaysRemaining(now);
    document.documentElement.classList.toggle("is-early-bird", earlyBird);
    document.documentElement.classList.toggle("is-regular-pricing", !earlyBird);

    // data-eb-course: this offer follows one course's own deadline (the camps).
    $$("[data-early-bird-only]").forEach((el) => { el.hidden = !isEarlyBirdActive(now, el.dataset.ebCourse); });
    $$("[data-promo-only]").forEach((el) => { el.hidden = !isPromoLive(); });
    const firstMonth = firstMonthOff(FIRST_MONTH.courses[0], "monthly", now) > 0;
    $$("[data-first-month]").forEach((el) => { el.hidden = !firstMonth; });
    $$("[data-regular-only]").forEach((el) => { el.hidden = earlyBird; });

    $$("[data-eb-countdown]").forEach((el) => {
      if (!earlyBird) el.textContent = "Early Bird offer ended";
      else if (daysLeft === 0) el.textContent = "Ends tonight at 11:59 PM PKT";
      else if (daysLeft === 1) el.textContent = "Ends tomorrow · " + EARLY_BIRD_LABEL;
      else el.textContent = daysLeft + " days left · Ends " + EARLY_BIRD_LABEL;
    });

    // "from Rs. ..." for the Winter Camp: the lowest fee of one camp course today.
    $$("[data-camp-from]").forEach((el) => { el.textContent = formatPKR(campFromPrice(now)); });

    // Fees and start dates written by <Live>: the same text, for today.
    $$("[data-live]").forEach((el) => {
      const text = liveText(el.dataset.live || "", now);
      el.textContent = text;
      el.hidden = !text;
    });
    // What is only true while the Winter Camp can still be joined.
    const camp = isOpenToJoin(CAMP_ID, now);
    $$("[data-camp-open]").forEach((el) => { el.hidden = !camp; });

    $$("[data-price-course]").forEach((el) => {
      const p = getPlanPricing(el.dataset.priceCourse || "", el.dataset.pricePlan || "monthly", now);
      if (!p) return;
      const part = el.dataset.pricePart || "active";
      if (part === "active") el.textContent = p.formattedActive;
      else if (part === "active-number") el.textContent = Number(p.activeAmount).toLocaleString("en-PK");
      else if (part === "regular") el.textContent = p.formattedRegular;
      else if (part === "savings") el.textContent = formatPKR(p.savingsFromEarlyBird);
      else if (part === "bundle-savings") el.textContent = formatPKR(p.bundleSavings);
      else if (part === "course-total") el.textContent = formatPKR(p.courseTotal);
      else if (part === "per-month") el.textContent = formatPKR(Math.round(p.courseTotal / p.courseMonths));
      else if (part === "regular-course-total") el.textContent = formatPKR(p.planId === "monthly" ? p.regularAmount * p.courseMonths : p.regularAmount);
      else if (part === "tier") el.textContent = p.pricingTier;
    });

    /* ---------- Contextual WhatsApp links ---------- */
    if (WA_NUMBER) {
      $$<HTMLAnchorElement>("a[data-wa-link]").forEach((link) => {
        const msg = link.getAttribute("data-wa-link") || "Hello The Safya Academy! I would like to learn more about your courses.";
        link.href = waLink(msg);
        link.target = "_blank";
        link.rel = "noopener";
      });
    }
    if (SAFYA_CONFIG.whatsappDisplay) {
      $$("[data-wa-display]").forEach((el) => { el.textContent = SAFYA_CONFIG.whatsappDisplay; });
    }

    return () => { observer?.disconnect(); pauser?.disconnect(); };
  }, [pathname]);

  return null;
}
