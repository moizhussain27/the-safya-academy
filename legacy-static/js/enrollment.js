/* =========================================================
   THE SAFYA ACADEMY — Unified Multi-Course Enrollment System
   Driven centrally by window.SAFYA_COURSES and window.SAFYA_CONFIG.
   ========================================================= */
(function () {
  "use strict";

  var CONFIG = window.SAFYA_CONFIG || {};
  var COURSES_API = window.SAFYA_COURSES;
  if (!COURSES_API) return;

  var WA_NUMBER = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
  var EASYPAISA = CONFIG.easypaisa || {};
  var CLOUDINARY = CONFIG.cloudinary || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };

  var form = $("#enrollForm");
  if (!form) return;

  var result = $("#formResult");
  var courseChoicesEl = $("#courseChoices");
  var batchLegendEl = $("#batchLegend");
  var batchChoicesEl = $("#batchChoices");
  var planChoicesEl = $("#planChoices");

  var sumCourse = $("#sumCourse");
  var sumDuration = $("#sumDuration");
  var sumDays = $("#sumDays");
  var sumBatch = $("#sumBatch");
  var sumPlan = $("#sumPlan");
  var sumFee = $("#sumFee");
  var sumTier = $("#summaryTier");
  var sumNote = $("#sumNote");
  var transferAmountEl = $("#transferAmount");

  var parentReqLabel = $("#parentReqLabel");
  var parentHint = $("#parentHint");
  var studentAgeInput = $("#studentAge");

  var receiptInput = $("#paymentReceipt");
  var receiptStatus = $("#receiptStatus");
  var receiptRemove = $("#removeReceipt");
  var receiptUrl = "";
  var receiptUploading = false;
  var receiptUploadId = 0;

  var easypaisaTitle = $("#easypaisaTitle");
  var easypaisaNumber = $("#easypaisaNumber");
  if (easypaisaTitle) easypaisaTitle.textContent = EASYPAISA.title || "";
  if (easypaisaNumber) easypaisaNumber.textContent = EASYPAISA.accountNumber || "";

  var state = {
    courseId: "scratch",
    batchId: "",
    planId: "monthly"
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  /* ---------- 1. Render Course Choices ---------- */
  function renderCourses() {
    var all = COURSES_API.getAllCourses();
    courseChoicesEl.innerHTML = all.map(function (c) {
      var checked = c.id === state.courseId ? " checked" : "";
      return (
        '<label class="choice">' +
          '<input type="radio" name="courseId" value="' + escapeHtml(c.id) + '"' + checked + ' required />' +
          '<span>' +
            '<b>' + escapeHtml(c.name) + '</b>' +
            '<small>' + escapeHtml(c.duration + " · " + c.schedule.shortDays) + '</small>' +
          '</span>' +
        '</label>'
      );
    }).join("");
  }

  /* ---------- 2. Render Course-Specific Batches ---------- */
  function renderBatches() {
    var course = COURSES_API.getCourse(state.courseId);
    if (!course) return;

    batchLegendEl.textContent = "2. " + course.schedule.batchFieldLabel;
    var batches = course.schedule.batches;
    var validBatch = COURSES_API.getBatch(course.id, state.batchId);
    if (!validBatch) state.batchId = "";

    batchChoicesEl.innerHTML = batches.map(function (b) {
      var checked = b.id === state.batchId ? " checked" : "";
      return (
        '<label class="choice">' +
          '<input type="radio" name="batchId" value="' + escapeHtml(b.id) + '"' + checked + ' required />' +
          '<span>' +
            '<b>' + escapeHtml(b.label + " · " + b.time) + '</b>' +
            '<small>' + escapeHtml(b.days) + '</small>' +
          '</span>' +
        '</label>'
      );
    }).join("");
  }

  /* ---------- 3. Render Dynamic Payment Plans ---------- */
  function renderPlans() {
    var course = COURSES_API.getCourse(state.courseId);
    if (!course) return;
    var now = new Date();
    var plans = ["monthly", "onetime"];

    planChoicesEl.innerHTML = plans.map(function (planId) {
      var p = COURSES_API.getPlanPricing(course.id, planId, now);
      if (!p) return "";
      var checked = planId === state.planId ? " checked" : "";
      var priceSub = p.isEarlyBird
        ? p.formattedActive + " " + p.periodLabel + " (Early Bird · Reg. " + p.formattedRegular + ")"
        : p.formattedActive + " " + p.periodLabel;
      return (
        '<label class="choice">' +
          '<input type="radio" name="paymentPlan" value="' + escapeHtml(planId) + '"' + checked + ' required />' +
          '<span>' +
            '<b>' + escapeHtml(p.planName) + '</b>' +
            '<small>' + escapeHtml(priceSub) + '</small>' +
          '</span>' +
        '</label>'
      );
    }).join("");
  }

  /* ---------- 4. Update Course-Specific Input Rules & Summary ---------- */
  function isParentRequired() {
    var course = COURSES_API.getCourse(state.courseId);
    if (!course) return true;
    if (course.enrollment.parentAlwaysRequired) return true;
    var ageVal = parseInt(studentAgeInput.value.trim(), 10);
    if (!isNaN(ageVal) && ageVal < course.enrollment.parentRequiredUnderAge) return true;
    return false;
  }

  function syncCourseFieldRules() {
    var course = COURSES_API.getCourse(state.courseId);
    if (!course) return;

    studentAgeInput.min = String(course.enrollment.minAge);
    studentAgeInput.max = String(course.enrollment.maxAge);
    studentAgeInput.placeholder = course.enrollment.agePlaceholder;

    var req = isParentRequired();
    parentReqLabel.textContent = req ? "(Required)" : "(Optional for ages 16+)";
    parentHint.textContent = course.enrollment.parentAlwaysRequired
      ? "Required for Scratch Programming (ages 7–15)."
      : "Required for students under 16; optional for older learners.";
  }

  function updateSummary() {
    var course = COURSES_API.getCourse(state.courseId);
    if (!course) return;
    var batch = COURSES_API.getBatch(course.id, state.batchId);
    var pricing = state.planId ? COURSES_API.getPlanPricing(course.id, state.planId, new Date()) : null;

    sumCourse.textContent = course.name + " (" + course.code + ")";
    sumDuration.textContent = course.duration;
    sumDays.textContent = course.schedule.days;
    sumBatch.textContent = batch ? (batch.label + " · " + batch.time) : "Please select a batch";

    if (pricing) {
      sumPlan.textContent = pricing.planName;
      sumFee.textContent = pricing.formattedActive + " " + pricing.periodLabel;
      sumTier.textContent = pricing.isEarlyBird ? "Early Bird Pricing" : "Regular Pricing";
      sumNote.textContent = pricing.isEarlyBird
        ? "Early Bird discount active through " + pricing.deadlineLabel + " (Asia/Karachi). Regular fee: " + pricing.formattedRegular + "."
        : "Standard regular fee applies (" + pricing.timezone + ").";
      transferAmountEl.textContent = pricing.formattedActive + " (" + pricing.pricingTier + ")";
    } else {
      sumPlan.textContent = "Please select a plan";
      sumFee.textContent = "—";
      transferAmountEl.textContent = "Select a plan";
    }
  }

  /* ---------- Event Delegation for Radio Groups ---------- */
  courseChoicesEl.addEventListener("change", function (e) {
    if (e.target && e.target.name === "courseId") {
      state.courseId = e.target.value;
      state.batchId = ""; // Never carry over another course's batch
      renderBatches();
      renderPlans();
      syncCourseFieldRules();
      updateSummary();
      validateField("courseId");
      clearFieldError("batchId");
      if (studentAgeInput.value.trim()) validateField("studentAge");
      if (form.elements.parentName.getAttribute("aria-invalid") === "true") validateField("parentName");
    }
  });

  batchChoicesEl.addEventListener("change", function (e) {
    if (e.target && e.target.name === "batchId") {
      state.batchId = e.target.value;
      updateSummary();
      validateField("batchId");
    }
  });

  planChoicesEl.addEventListener("change", function (e) {
    if (e.target && e.target.name === "paymentPlan") {
      state.planId = e.target.value;
      updateSummary();
      validateField("paymentPlan");
    }
  });

  /* ---------- Receipt Upload (Cloudinary — preserved) ---------- */
  function setReceiptStatus(message, isError, isUploading) {
    receiptStatus.textContent = message;
    receiptStatus.classList.toggle("error", !!isError);
    receiptStatus.classList.toggle("uploading", !!isUploading);
  }

  function clearReceipt() {
    receiptUploadId++;
    receiptInput.value = "";
    receiptUrl = "";
    receiptUploading = false;
    receiptRemove.hidden = true;
    setReceiptStatus("", false);
  }

  receiptInput.addEventListener("change", function () {
    var file = receiptInput.files && receiptInput.files[0];
    var uploadId = ++receiptUploadId;
    receiptUrl = "";
    receiptUploading = false;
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
      setReceiptStatus("Screenshot upload is unavailable right now. Please try again later.", true);
      return;
    }

    receiptUploading = true;
    setReceiptStatus("UPLOADING...", false, true);
    var body = new FormData();
    body.append("file", file);
    body.append("upload_preset", CLOUDINARY.uploadPreset);

    var uploadController = new AbortController();
    var uploadTimeout = window.setTimeout(function () {
      uploadController.abort();
    }, 30000);

    fetch("https://api.cloudinary.com/v1_1/" + encodeURIComponent(CLOUDINARY.cloudName) + "/image/upload", {
      method: "POST",
      body: body,
      signal: uploadController.signal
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
      receiptUploading = false;
      setReceiptStatus("Screenshot uploaded: " + file.name, false);
    }).catch(function (error) {
      if (uploadId !== receiptUploadId) return;
      receiptUploading = false;
      receiptUrl = "";
      if (error.name === "AbortError") {
        setReceiptStatus("Upload timed out after 30 seconds. Check your connection and try again.", true);
      } else {
        setReceiptStatus("Upload failed: " + (error.message || "Please try again."), true);
      }
    }).then(function () {
      window.clearTimeout(uploadTimeout);
    });
  });

  receiptRemove.addEventListener("click", clearReceipt);

  /* ---------- Copy Easypaisa Number ---------- */
  var copyBtn = $("#copyEasypaisaNumber");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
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
        if (!document.execCommand("copy")) throw new Error("Copy failed");
        showResult("Copied!");
      } catch (error) {
        showResult("Copy failed");
      }
      input.remove();
    });
  }

  /* ---------- Validation ---------- */
  var NAME_RE = /^[\p{L}][\p{L}\s.'-]{1,59}$/u;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var validators = {
    courseId: function () {
      return COURSES_API.getCourse(state.courseId) ? "" : "Please select a course.";
    },
    batchId: function () {
      return COURSES_API.getBatch(state.courseId, state.batchId) ? "" : "Please select your preferred batch.";
    },
    paymentPlan: function () {
      return COURSES_API.getPlanPricing(state.courseId, state.planId) ? "" : "Please choose a payment plan.";
    },
    studentName: function (v) {
      v = v.trim();
      if (!v) return "Please enter the student’s name.";
      if (!NAME_RE.test(v)) return "Please enter a valid name (letters only).";
      return "";
    },
    studentAge: function (v) {
      var course = COURSES_API.getCourse(state.courseId);
      v = v.trim();
      if (!v) return "Please enter the student’s age.";
      if (!/^\d{1,2}$/.test(v)) return "Please enter the age as a number.";
      var n = parseInt(v, 10);
      if (course && (n < course.enrollment.minAge || n > course.enrollment.maxAge)) {
        return course.enrollment.ageError;
      }
      return "";
    },
    parentName: function (v) {
      v = v.trim();
      if (!v) {
        return isParentRequired() ? "Please enter the parent or guardian’s name." : "";
      }
      if (!NAME_RE.test(v)) return "Please enter a valid name (letters only).";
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
    }
  };

  function clearFieldError(name) {
    var errEl = document.getElementById(name + "-err");
    if (errEl) errEl.textContent = "";
    var group = errEl && errEl.closest(".choice-group");
    if (group) group.classList.remove("invalid");
  }

  function validateField(name) {
    var msg = "";
    var errEl = document.getElementById(name + "-err");
    if (name === "courseId" || name === "batchId" || name === "paymentPlan") {
      msg = validators[name]();
      var group = errEl && errEl.closest(".choice-group");
      if (group) group.classList.toggle("invalid", !!msg);
    } else {
      var input = form.elements[name];
      msg = validators[name](input.value);
      input.setAttribute("aria-invalid", msg ? "true" : "false");
    }
    if (errEl) errEl.textContent = msg;
    return !msg;
  }

  ["studentName", "studentAge", "parentName", "whatsapp", "email"].forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener("blur", function () {
      if (name === "studentAge") syncCourseFieldRules();
      if (input.value.trim()) validateField(name);
    });
    input.addEventListener("input", function () {
      if (name === "studentAge") syncCourseFieldRules();
      if (input.getAttribute("aria-invalid") === "true") validateField(name);
    });
  });

  /* ---------- Authoritative Registration Record & WhatsApp Message ---------- */
  function buildRegistrationRecord() {
    var submittedAt = new Date();
    var course = COURSES_API.getCourse(state.courseId);
    var batch = COURSES_API.getBatch(course.id, state.batchId);
    // Re-evaluate pricing fresh at exact submission instant (Asia/Karachi)
    var pricing = COURSES_API.getPlanPricing(course.id, state.planId, submittedAt);

    return {
      courseId: course.id,
      courseName: course.name,
      courseDuration: course.duration,
      batchId: batch.id,
      batchLabel: batch.label,
      batchTime: batch.time,
      classDays: batch.days,
      paymentPlanId: pricing.planId,
      paymentPlanName: pricing.planName,
      pricingTier: pricing.pricingTier,
      applicableFee: pricing.activeAmount,
      formattedFee: pricing.formattedActive + " " + pricing.periodLabel,
      studentName: form.elements.studentName.value.trim().replace(/\s+/g, " "),
      studentAge: form.elements.studentAge.value.trim(),
      parentName: form.elements.parentName.value.trim().replace(/\s+/g, " "),
      whatsapp: form.elements.whatsapp.value.trim(),
      email: form.elements.email.value.trim(),
      receiptUrl: receiptUrl,
      registrationTimestampPKT: COURSES_API.getKarachiTimestamp(submittedAt),
      registrationTimestampISO: submittedAt.toISOString(),
      registrationStatus: "Pending Payment Verification"
    };
  }

  function buildWhatsAppMessage(r) {
    var lines = [
      "Hello The Safya Academy!",
      "I would like to register for *" + r.courseName + "*.",
      "",
      "*Course:* " + r.courseName + " (" + r.courseDuration + ")",
      "*Course ID:* " + r.courseId,
      "*Selected Batch:* " + r.batchLabel + " — " + r.batchTime,
      "*Class Schedule:* " + r.classDays,
      "*Payment Plan:* " + r.paymentPlanName,
      "*Pricing Tier:* " + r.pricingTier,
      "*Applicable Fee:* " + r.formattedFee,
      "",
      "*Student Name:* " + r.studentName,
      "*Student Age:* " + r.studentAge
    ];
    if (r.parentName) {
      lines.push("*Parent/Guardian:* " + r.parentName);
    }
    lines.push(
      "*WhatsApp:* " + r.whatsapp,
      "*Email:* " + r.email,
      "*Easypaisa Account:* " + (EASYPAISA.title || "") + " (" + (EASYPAISA.accountNumber || "") + ")",
      "*Payment Screenshot:* " + r.receiptUrl,
      "*Registration Time:* " + r.registrationTimestampPKT,
      "*Status:* " + r.registrationStatus,
      "",
      "Please verify my payment and confirm the seat. Thank you!"
    );
    return lines.join("\n");
  }

  var lastMessage = "";

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    syncCourseFieldRules();

    var order = ["courseId", "batchId", "paymentPlan", "studentName", "studentAge", "parentName", "whatsapp", "email"];
    var firstInvalid = null;
    order.forEach(function (name) {
      if (!validateField(name) && !firstInvalid) firstInvalid = name;
    });

    var receiptMissing = !receiptInput.files || !receiptInput.files.length;
    var receiptNotReady = !receiptMissing && !receiptUrl;
    if (receiptMissing) {
      setReceiptStatus("Please upload a payment screenshot to continue.", true);
    } else if (receiptNotReady) {
      if (receiptUploading) setReceiptStatus("UPLOADING...", false, true);
      else if (!receiptStatus.textContent) setReceiptStatus("Please upload the screenshot again.", true);
    }

    if (firstInvalid) {
      var target = form.elements[firstInvalid];
      if (target && target.length && !target.tagName) target = target[0];
      if (target && target.focus) target.focus();
      return;
    }
    if (receiptMissing || receiptNotReady) {
      receiptInput.focus();
      return;
    }

    var record = buildRegistrationRecord();
    lastMessage = buildWhatsAppMessage(record);
    $("#resultMsg").textContent = lastMessage;

    var waBtn = $("#resultWaBtn");
    if (WA_NUMBER) {
      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lastMessage);
      waBtn.href = url;
      waBtn.hidden = false;
      result.classList.remove("warn");
      $("#resultTitle").textContent = "Almost done — send your registration";
      $("#resultText").innerHTML =
        "WhatsApp has opened with your registration summary. Press <b>Send</b> in WhatsApp so our team can verify your payment and confirm your seat. Status remains <b>Pending Verification</b> until confirmed.";
      window.open(url, "_blank", "noopener");
    } else {
      waBtn.hidden = true;
      result.classList.add("warn");
      $("#resultTitle").textContent = "Your registration summary is ready";
      $("#resultText").textContent =
        "WhatsApp is not connected yet, so this registration has NOT been sent. Please copy your summary below and send it to The Safya Academy directly.";
    }

    form.hidden = true;
    result.hidden = false;
    result.focus({ preventScroll: true });
    result.closest(".form-card").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });

  $("#resultEditBtn").addEventListener("click", function () {
    result.hidden = true;
    form.hidden = false;
    form.elements.studentName.focus();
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
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (err) { label.textContent = "Select the text to copy"; }
      ta.remove();
    }
  });

  /* ---------- Initialize from URL Query Parameters ---------- */
  function initFromQuery() {
    var params = new URLSearchParams(window.location.search);
    var qCourse = params.get("course");
    var qBatch = params.get("batch") || params.get("slot");
    var qPlan = params.get("plan");

    if (qCourse && COURSES_API.getCourse(qCourse)) {
      state.courseId = qCourse;
    }
    if (qBatch) {
      var matchedBatch = COURSES_API.getBatch(state.courseId, qBatch);
      if (matchedBatch) state.batchId = matchedBatch.id;
    }
    if (qPlan) {
      var normPlan = qPlan.toLowerCase().replace(/[^a-z]/g, "");
      if (normPlan === "monthly" || normPlan === "onetime") {
        state.planId = normPlan;
      }
    }

    renderCourses();
    renderBatches();
    renderPlans();
    syncCourseFieldRules();
    updateSummary();
  }

  initFromQuery();
})();
