/* =========================================================
   THE SAFYA ACADEMY — interactions & enrollment
   No dependencies. Loaded with `defer`.
   ========================================================= */
(function () {
  "use strict";

  var CONFIG = window.SAFYA_CONFIG || {};
  var WA_NUMBER = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
  var EASYPAISA = CONFIG.easypaisa || {};
  var CLOUDINARY = CONFIG.cloudinary || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Header: scrolled state ---------- */
  var header = $("#siteHeader");
  var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  var navToggle = $("#navToggle");
  var nav = $("#mainNav");
  function setNav(open) {
    nav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  navToggle.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("open") && !nav.contains(e.target) && !navToggle.contains(e.target)) setNav(false);
  });

  /* ---------- Active nav link ---------- */
  var navLinks = $$("[data-nav]");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (l) {
          var on = l.getAttribute("href") === "#" + id;
          l.classList.toggle("active", on);
          if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["home", "about", "course", "pricing", "faqs"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          rev.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el, i) {
      // light stagger for siblings in grids
      var sibIndex = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(sibIndex, 5) * 70 + "ms";
      rev.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Hero: subtle 3D tilt ---------- */
  var heroVisual = $(".hero-visual");
  var editor = $("#heroEditor");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (heroVisual && editor && finePointer && !reduceMotion) {
    var raf = null;
    heroVisual.addEventListener("mousemove", function (e) {
      var r = heroVisual.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        editor.style.transform = "rotateY(" + (-7 + x * 8).toFixed(2) + "deg) rotateX(" + (4 - y * 6).toFixed(2) + "deg)";
      });
    });
    heroVisual.addEventListener("mouseleave", function () { editor.style.transform = ""; });
  }

  /* ---------- Hero: score ticks when Pip reaches the star ---------- */
  var heroStar = $(".hero-star");
  var heroScore = $("#heroScore");
  if (heroStar && heroScore && !reduceMotion) {
    var hs = 0;
    var tick = function () {
      setTimeout(function () { hs = hs >= 99 ? 1 : hs + 1; heroScore.textContent = hs; }, 1550);
    };
    heroStar.addEventListener("animationstart", tick);
    heroStar.addEventListener("animationiteration", tick);
  }

  /* ---------- Projects: accessible tabs ---------- */
  var tabs = $$(".proj-tab");
  function activateTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !on;
      panel.classList.toggle("is-active", on);
    });
    if (focus) tab.focus();
    // keep the active tab visible in the horizontal scroller (mobile)
    if (tab.parentNode.scrollWidth > tab.parentNode.clientWidth) {
      tab.parentNode.scrollTo({ left: tab.offsetLeft - 8, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { activateTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var idx = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") idx = (i + 1) % tabs.length;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") idx = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") idx = 0;
      if (e.key === "End") idx = tabs.length - 1;
      if (idx !== null) { e.preventDefault(); activateTab(tabs[idx], true); }
    });
  });

  /* ---------- Projects: playable "Star Catcher" ---------- */
  var playStar = $("#playStar");
  var playStage = $("#playStage");
  if (playStar && playStage) {
    var score = 0;
    var best = 0;
    try { best = parseInt(localStorage.getItem("safya-best") || "0", 10) || 0; } catch (e) {}
    $("#playBest").textContent = best;
    var hints = ["Nice! Keep going…", "You’re fast!", "Great reflexes!", "That’s how a game works: click → score changes!"];
    playStar.addEventListener("click", function () {
      score += 1;
      $("#playScore").textContent = score;
      if (score > best) {
        best = score;
        $("#playBest").textContent = best;
        try { localStorage.setItem("safya-best", String(best)); } catch (e) {}
      }
      // floating +1
      var plus = document.createElement("span");
      plus.className = "score-plus";
      plus.textContent = "+1";
      plus.style.left = playStar.style.left || "50%";
      plus.style.top = playStar.style.top || "50%";
      plus.style.transform = "translate(-50%, -100%)";
      playStage.appendChild(plus);
      setTimeout(function () { plus.remove(); }, 800);
      // move star
      var x = 10 + Math.random() * 80;
      var y = 22 + Math.random() * 56;
      playStar.style.left = x + "%";
      playStar.style.top = y + "%";
      playStar.classList.remove("pop");
      void playStar.offsetWidth;
      playStar.classList.add("pop");
      $("#playHint").textContent = hints[Math.min(Math.floor(score / 4), hints.length - 1)];
    });
  }

  /* ---------- Projects: generate the pen-art pattern ---------- */
  var spiro = $("#spiro");
  if (spiro) {
    var NS = "http://www.w3.org/2000/svg";
    for (var i = 0; i < 12; i++) {
      var el = document.createElementNS(NS, "ellipse");
      el.setAttribute("cx", "52"); el.setAttribute("cy", "0");
      el.setAttribute("rx", "52"); el.setAttribute("ry", "17");
      el.setAttribute("fill", "none");
      el.setAttribute("stroke", "hsl(" + (i * 30) + " 90% 64%)");
      el.setAttribute("stroke-width", "3");
      el.setAttribute("transform", "rotate(" + (i * 30) + ")");
      spiro.appendChild(el);
    }
    for (var j = 0; j < 24; j++) {
      var c = document.createElementNS(NS, "circle");
      var a = (j / 24) * Math.PI * 2;
      c.setAttribute("cx", (Math.cos(a) * 118).toFixed(1));
      c.setAttribute("cy", (Math.sin(a) * 118).toFixed(1));
      c.setAttribute("r", j % 2 ? "3" : "5");
      c.setAttribute("fill", "hsl(" + (j * 15) + " 90% 66%)");
      spiro.appendChild(c);
    }
  }

  /* =========================================================
     ENROLLMENT FORM
     ========================================================= */
  var form = $("#enrollForm");
  var result = $("#formResult");
  var receiptInput = $("#paymentReceipt");
  var receiptStatus = $("#receiptStatus");
  var receiptRemove = $("#removeReceipt");
  var receiptUrl = "";
  var receiptUploadId = 0;
  var easypaisaTitle = $("#easypaisaTitle");
  var easypaisaNumber = $("#easypaisaNumber");

  easypaisaTitle.textContent = EASYPAISA.title || "";
  easypaisaNumber.textContent = EASYPAISA.accountNumber || "";

  function setReceiptStatus(message, isError) {
    receiptStatus.textContent = message;
    receiptStatus.classList.toggle("error", !!isError);
  }

  function clearReceipt() {
    receiptUploadId++;
    receiptInput.value = "";
    receiptUrl = "";
    receiptRemove.hidden = true;
    setReceiptStatus("", false);
  }

  receiptInput.addEventListener("change", function () {
    var file = receiptInput.files && receiptInput.files[0];
    var uploadId = ++receiptUploadId;
    receiptUrl = "";
    receiptRemove.hidden = !file;

    if (!file) {
      setReceiptStatus("", false);
      return;
    }

    var allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (allowedTypes.indexOf(file.type) === -1) {
      receiptInput.value = "";
      receiptRemove.hidden = true;
      setReceiptStatus("Choose a JPG, PNG or WebP image.", true);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      receiptInput.value = "";
      receiptRemove.hidden = true;
      setReceiptStatus("The screenshot must be 5 MB or smaller.", true);
      return;
    }
    if (!CLOUDINARY.cloudName || !CLOUDINARY.uploadPreset) {
      setReceiptStatus("Receipt upload is not configured. You can remove the screenshot and continue without it.", true);
      return;
    }

    setReceiptStatus("Uploading " + file.name + "…", false);
    var body = new FormData();
    body.append("file", file);
    body.append("upload_preset", CLOUDINARY.uploadPreset);

    fetch("https://api.cloudinary.com/v1_1/" + encodeURIComponent(CLOUDINARY.cloudName) + "/image/upload", {
      method: "POST",
      body: body
    }).then(function (response) {
      return response.json().then(function (payload) {
        if (!response.ok) {
          throw new Error(payload.error && payload.error.message ? payload.error.message : "Cloudinary rejected the upload.");
        }
        return payload;
      });
    }).then(function (payload) {
      if (uploadId !== receiptUploadId) return;
      var uploadedUrl;
      try {
        uploadedUrl = new URL(payload.secure_url);
      } catch (error) {
        throw new Error("Cloudinary returned an invalid receipt link.");
      }
      if (uploadedUrl.protocol !== "https:" || !uploadedUrl.hostname.endsWith(".cloudinary.com")) {
        throw new Error("Cloudinary returned an invalid receipt link.");
      }
      receiptUrl = uploadedUrl.href;
      setReceiptStatus("Screenshot uploaded: " + file.name, false);
    }).catch(function (error) {
      if (uploadId !== receiptUploadId) return;
      receiptUrl = "";
      setReceiptStatus("Upload failed: " + (error.message || "Please try again."), true);
    });
  });

  receiptRemove.addEventListener("click", clearReceipt);

  $("#copyEasypaisaNumber").addEventListener("click", function () {
    var button = this;
    var originalLabel = "Copy number";
    function showResult(message) {
      button.lastChild.textContent = " " + message;
      window.setTimeout(function () { button.lastChild.textContent = " " + originalLabel; }, 2000);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EASYPAISA.accountNumber || "").then(function () {
        showResult("Copied!");
      }, function () {
        showResult("Copy failed");
      });
      return;
    }
    var input = document.createElement("textarea");
    input.value = EASYPAISA.accountNumber || "";
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    try {
      if (!document.execCommand("copy")) throw new Error("Copy command failed");
      showResult("Copied!");
    } catch (error) {
      showResult("Copy failed");
    }
    input.remove();
  });

  // Pre-select options from slot / pricing buttons elsewhere on the page
  function preselect(name, value) {
    var input = form.querySelector('input[name="' + name + '"][value="' + value + '"]');
    if (input) { input.checked = true; validateField(name); }
  }
  $$("[data-slot]").forEach(function (el) {
    el.addEventListener("click", function () { preselect("timeSlot", el.getAttribute("data-slot")); });
  });
  $$("[data-plan]").forEach(function (el) {
    el.addEventListener("click", function () { preselect("payment", el.getAttribute("data-plan")); });
  });

  var NAME_RE = /^[\p{L}][\p{L}\s.'-]{1,59}$/u;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var validators = {
    parentName: function (v) {
      v = v.trim();
      if (!v) return "Please enter the parent or guardian’s name.";
      if (!NAME_RE.test(v)) return "Please enter a valid name (letters only).";
      return "";
    },
    studentName: function (v) {
      v = v.trim();
      if (!v) return "Please enter the student’s name.";
      if (!NAME_RE.test(v)) return "Please enter a valid name (letters only).";
      return "";
    },
    studentAge: function (v) {
      v = v.trim();
      if (!v) return "Please enter the student’s age.";
      if (!/^\d{1,2}$/.test(v)) return "Please enter the age as a number.";
      var n = parseInt(v, 10);
      if (n < 7 || n > 15) return "This course is designed for ages 7–15.";
      return "";
    },
    whatsapp: function (v) {
      var clean = v.replace(/[\s\-().]/g, "");
      if (!clean) return "Please enter a WhatsApp number.";
      if (!/^\+?\d{10,15}$/.test(clean)) return "Please enter a valid WhatsApp number (e.g. 0300 1234567).";
      return "";
    },
    email: function (v) {
      v = v.trim();
      if (!v) return "Please enter an email address.";
      if (!EMAIL_RE.test(v)) return "Please enter a valid email address.";
      return "";
    },
    timeSlot: function () {
      return form.querySelector('input[name="timeSlot"]:checked') ? "" : "Please choose a time slot.";
    },
    payment: function () {
      return form.querySelector('input[name="payment"]:checked') ? "" : "Please choose a payment option.";
    }
  };

  function validateField(name) {
    var msg = "";
    var errEl = document.getElementById(name + "-err");
    if (name === "timeSlot" || name === "payment") {
      msg = validators[name]();
      var group = errEl.closest(".choice-group");
      group.classList.toggle("invalid", !!msg);
    } else {
      var input = form.elements[name];
      msg = validators[name](input.value);
      input.setAttribute("aria-invalid", msg ? "true" : "false");
    }
    errEl.textContent = msg;
    return !msg;
  }

  // validate text fields on blur, re-check while typing once flagged
  ["parentName", "studentName", "studentAge", "whatsapp", "email"].forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener("blur", function () { if (input.value.trim()) validateField(name); });
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") validateField(name);
    });
  });
  $$('input[type="radio"]', form).forEach(function (r) {
    r.addEventListener("change", function () { validateField(r.name); });
  });

  function buildMessage(d) {
    var price = d.payment === "Monthly" ? "Rs. 5,000 / month" : "Rs. 17,000 / 4 months";
    return [
      "Hello The Safya Academy! 👋",
      "I would like to enroll my child in the *Scratch Programming* course.",
      "",
      "*Parent/Guardian:* " + d.parentName,
      "*Student Name:* " + d.studentName,
      "*Student Age:* " + d.studentAge,
      "*WhatsApp:* " + d.whatsapp,
      "*Email:* " + d.email,
      "*Preferred Time Slot:* " + d.timeSlot + " (Sat & Sun)",
      "*Payment Preference:* " + d.payment + " (" + price + ")",
      "*Easypaisa Account Title:* " + (EASYPAISA.title || ""),
      "*Easypaisa Account Number:* " + (EASYPAISA.accountNumber || ""),
      d.receiptUrl ? "*Payment Screenshot:* " + d.receiptUrl : "",
      "",
      "Please share the next steps. Thank you!"
    ].join("\n");
  }

  var lastMessage = "";

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var order = ["parentName", "studentName", "studentAge", "whatsapp", "email", "timeSlot", "payment"];
    var firstInvalid = null;
    order.forEach(function (name) {
      if (!validateField(name) && !firstInvalid) firstInvalid = name;
    });
    if (firstInvalid) {
      var target = form.elements[firstInvalid];
      if (target && target.length && !target.tagName) target = target[0]; // RadioNodeList
      if (target && target.focus) target.focus();
      return;
    }
    if (receiptInput.files && receiptInput.files.length && !receiptUrl) {
      setReceiptStatus("Please wait for the screenshot upload to finish, or remove it to continue without a screenshot.", true);
      receiptInput.focus();
      return;
    }

    var data = {
      parentName: form.elements.parentName.value.trim().replace(/\s+/g, " "),
      studentName: form.elements.studentName.value.trim().replace(/\s+/g, " "),
      studentAge: form.elements.studentAge.value.trim(),
      whatsapp: form.elements.whatsapp.value.trim(),
      email: form.elements.email.value.trim(),
      timeSlot: form.querySelector('input[name="timeSlot"]:checked').value,
      payment: form.querySelector('input[name="payment"]:checked').value,
      receiptUrl: receiptUrl
    };
    lastMessage = buildMessage(data);
    $("#resultMsg").textContent = lastMessage;

    var waBtn = $("#resultWaBtn");
    if (WA_NUMBER) {
      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lastMessage);
      waBtn.href = url;
      waBtn.hidden = false;
      result.classList.remove("warn");
      $("#resultTitle").textContent = "Almost done — send your message";
      $("#resultText").innerHTML = "WhatsApp has opened with your enrollment details. Press <b>Send</b> in WhatsApp to complete your request. If it didn’t open, use the button below.";
      window.open(url, "_blank", "noopener");
    } else {
      // Honest fallback: never pretend the request was delivered.
      waBtn.hidden = true;
      result.classList.add("warn");
      $("#resultTitle").textContent = "Your details are ready";
      $("#resultText").textContent = "Online enrollment isn’t connected yet, so this request has NOT been sent. Please copy your details below and send them to The Safya Academy directly.";
    }

    form.hidden = true;
    result.hidden = false;
    result.focus({ preventScroll: true });
    result.closest(".form-card").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });

  $("#resultEditBtn").addEventListener("click", function () {
    result.hidden = true;
    form.hidden = false;
    form.elements.parentName.focus();
  });

  $("#resultCopyBtn").addEventListener("click", function () {
    var btn = this;
    var label = btn.querySelector("span");
    var done = function () {
      label.textContent = "Copied!";
      setTimeout(function () { label.textContent = "Copy details"; }, 2000);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(lastMessage).then(done, fallbackCopy);
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      var ta = document.createElement("textarea");
      ta.value = lastMessage;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (err) { label.textContent = "Select the text to copy"; }
      ta.remove();
    }
  });

  /* ---------- Footer contact (verified details only) ---------- */
  var contactList = $("#contactList");
  var items = [];
  if (WA_NUMBER) {
    items.push('<li><a href="https://wa.me/' + WA_NUMBER + '" target="_blank" rel="noopener"><svg><use href="#i-whatsapp"/></svg>' +
      escapeHtml(CONFIG.whatsappDisplay || "+" + WA_NUMBER) + "</a></li>");
  }
  if (CONFIG.email) {
    items.push('<li><a href="mailto:' + encodeURI(CONFIG.email) + '"><svg><use href="#i-mail"/></svg>' + escapeHtml(CONFIG.email) + "</a></li>");
  }
  if (!items.length) {
    items.push('<li><a href="#enroll"><svg><use href="#i-arrow"/></svg>Enrollment form</a></li>');
  }
  contactList.innerHTML = items.join("");

  var social = CONFIG.social || {};
  var socialNames = { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok" };
  var socialHtml = Object.keys(socialNames).filter(function (k) { return social[k]; }).map(function (k) {
    return '<a href="' + encodeURI(social[k]) + '" target="_blank" rel="noopener">' + socialNames[k] + "</a>";
  }).join("");
  $("#socialList").innerHTML = socialHtml;

  var waFloat = $("#waFloat");
  if (WA_NUMBER) {
    var askUrl = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent("Hello The Safya Academy! I have a question about the Scratch Programming course.");
    waFloat.href = askUrl;
    waFloat.hidden = false;
    var faqBtn = $("#faqEnrollBtn");
    if (faqBtn) {
      faqBtn.href = askUrl;
      faqBtn.target = "_blank";
      faqBtn.rel = "noopener";
      faqBtn.innerHTML = '<svg class="btn-ico"><use href="#i-whatsapp"/></svg> Ask on WhatsApp';
    }
  }

  $("#year").textContent = new Date().getFullYear();

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
})();
