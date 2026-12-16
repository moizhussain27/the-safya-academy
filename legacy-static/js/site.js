/* =========================================================
   THE SAFYA ACADEMY — Shared site interactions & pricing hydration
   No dependencies. Loaded with `defer` on every page.
   ========================================================= */
(function () {
  "use strict";

  var CONFIG = window.SAFYA_CONFIG || {};
  var COURSES_API = window.SAFYA_COURSES || null;
  var WA_NUMBER = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  /* ---------- Header: scrolled state ---------- */
  var header = $("#siteHeader");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = $("#navToggle");
  var nav = $("#mainNav");
  if (navToggle && nav) {
    function setNav(open) {
      nav.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    navToggle.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !navToggle.contains(e.target)) {
        setNav(false);
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      var rev = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            rev.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

      revealEls.forEach(function (el) {
        var sibIndex = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
        el.style.transitionDelay = Math.min(Math.max(sibIndex, 0), 5) * 60 + "ms";
        rev.observe(el);
      });
    } else {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    }
  }

  /* ---------- Centralized Early Bird & Pricing Hydration ---------- */
  if (COURSES_API) {
    var now = new Date();
    var earlyBirdActive = COURSES_API.isEarlyBirdActive(now);
    var daysLeft = COURSES_API.getEarlyBirdDaysRemaining(now);

    document.documentElement.classList.toggle("is-early-bird", earlyBirdActive);
    document.documentElement.classList.toggle("is-regular-pricing", !earlyBirdActive);

    // Toggle conditional Early Bird / Regular elements
    $$("[data-early-bird-only]").forEach(function (el) { el.hidden = !earlyBirdActive; });
    $$("[data-regular-only]").forEach(function (el) { el.hidden = earlyBirdActive; });

    // Countdown text where present
    $$("[data-eb-countdown]").forEach(function (el) {
      if (!earlyBirdActive) {
        el.textContent = "Early Bird offer ended";
      } else if (daysLeft === 0) {
        el.textContent = "Ends tonight at 11:59 PM PKT";
      } else if (daysLeft === 1) {
        el.textContent = "Ends tomorrow · " + COURSES_API.EARLY_BIRD_LABEL;
      } else {
        el.textContent = daysLeft + " days left · Ends " + COURSES_API.EARLY_BIRD_LABEL;
      }
    });

    // Hydrate every declarative price token from SAFYA_COURSES
    $$("[data-price-course]").forEach(function (el) {
      var courseId = el.getAttribute("data-price-course");
      var planId = el.getAttribute("data-price-plan") || "monthly";
      var part = el.getAttribute("data-price-part") || "active";
      var p = COURSES_API.getPlanPricing(courseId, planId, now);
      if (!p) return;

      if (part === "active") {
        el.textContent = p.formattedActive;
      } else if (part === "active-number") {
        el.textContent = Number(p.activeAmount).toLocaleString("en-PK");
      } else if (part === "regular") {
        el.textContent = p.formattedRegular;
      } else if (part === "savings") {
        el.textContent = COURSES_API.formatPKR(p.savingsFromEarlyBird);
      } else if (part === "bundle-savings") {
        el.textContent = COURSES_API.formatPKR(p.bundleSavings);
      } else if (part === "tier") {
        el.textContent = p.pricingTier;
      }
    });
  }

  /* ---------- Footer contact (verified details only) ---------- */
  var contactList = $("#contactList");
  if (contactList) {
    var enrollHref = contactList.getAttribute("data-enroll-href") || "enroll.html";
    var items = [];
    if (WA_NUMBER) {
      items.push(
        '<li><a href="https://wa.me/' + WA_NUMBER + '" target="_blank" rel="noopener">' +
        '<svg><use href="#i-whatsapp"/></svg>' +
        escapeHtml(CONFIG.whatsappDisplay || "+" + WA_NUMBER) +
        "</a></li>"
      );
    }
    if (CONFIG.email) {
      items.push(
        '<li><a href="mailto:' + encodeURI(CONFIG.email) + '">' +
        '<svg><use href="#i-mail"/></svg>' +
        escapeHtml(CONFIG.email) +
        "</a></li>"
      );
    }
    if (!items.length) {
      items.push('<li><a href="' + enrollHref + '"><svg><use href="#i-arrow"/></svg>Enrollment form</a></li>');
    }
    contactList.innerHTML = items.join("");
  }

  var socialList = $("#socialList");
  if (socialList) {
    var social = CONFIG.social || {};
    var socialNames = { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok" };
    var socialHtml = Object.keys(socialNames).filter(function (k) { return social[k]; }).map(function (k) {
      return '<a href="' + encodeURI(social[k]) + '" target="_blank" rel="noopener">' + socialNames[k] + "</a>";
    }).join("");
    socialList.innerHTML = socialHtml;
  }

  /* ---------- Floating WhatsApp button + contextual WhatsApp links ---------- */
  var waFloat = $("#waFloat");
  if (waFloat && WA_NUMBER) {
    var customPrompt = waFloat.getAttribute("data-wa-text") ||
      "Hello The Safya Academy! I have a question about your courses.";
    waFloat.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(customPrompt);
    waFloat.hidden = false;
  }

  $$("[data-wa-link]").forEach(function (link) {
    if (!WA_NUMBER) return;
    var msg = link.getAttribute("data-wa-link") || "Hello The Safya Academy! I would like to learn more about your courses.";
    link.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    link.target = "_blank";
    link.rel = "noopener";
  });

  $$("[data-wa-display]").forEach(function (el) {
    if (CONFIG.whatsappDisplay) el.textContent = CONFIG.whatsappDisplay;
  });

  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
