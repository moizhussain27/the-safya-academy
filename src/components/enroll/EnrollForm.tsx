"use client";

/* =========================================================
   THE SAFYA ACADEMY — Unified Multi-Course Enrollment
   React port of the original js/enrollment.js. Same fields, same
   validation rules, same Cloudinary receipt upload and the same
   WhatsApp registration message.
   ========================================================= */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SAFYA_CONFIG, WA_NUMBER } from "@/lib/config";
import {
  formatPKR, getAllCourses, getBatch, getCourse, getKarachiTimestamp, getPlanPricing, type PlanId,
} from "@/lib/courses";
import { useEarlyBird } from "@/lib/useEarlyBird";
import { FIELD_ORDER as ORDER, fieldError, type FieldName, type TextField } from "@/lib/registration";

const COURSE_THUMBS: Record<string, string> = {
  scratch: "/assets/home/course-scratch-2k-700.webp",
  "computer-basics": "/assets/home/course-computer-basics-2k-700.webp",
};

/** "3:00 PM – 4:00 PM" -> "3:00 – 4:00 PM" when both ends share AM/PM. */
function shortTime(t: string) {
  return t.replace(/^(\S+) (AM|PM) – (\S+) \2$/, "$1 – $3 $2");
}

const EASYPAISA = SAFYA_CONFIG.easypaisa;
const CLOUDINARY = SAFYA_CONFIG.cloudinary;

type Receipt = { status: "idle" | "uploading" | "done" | "error"; message: string; url: string; hasFile: boolean };

function copyText(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      if (!document.execCommand("copy")) throw new Error("Copy failed");
      resolve();
    } catch (e) {
      reject(e);
    }
    ta.remove();
  });
}

export default function EnrollForm() {
  const { now } = useEarlyBird();
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const receiptInputRef = useRef<HTMLInputElement>(null);
  const uploadIdRef = useRef(0);

  const [courseId, setCourseId] = useState("scratch");
  const [batchId, setBatchId] = useState("");
  const [planId, setPlanId] = useState<PlanId>("monthly");
  const [values, setValues] = useState<Record<TextField, string>>({ studentName: "", studentAge: "", parentName: "", whatsapp: "", email: "" });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [receipt, setReceipt] = useState<Receipt>({ status: "idle", message: "", url: "", hasFile: false });
  // Local preview of the chosen screenshot (thumbnail, name, size).
  const [preview, setPreview] = useState<{ src: string; name: string; size: string } | null>(null);
  const previewRef = useRef<string>("");
  const showPreview = (file: File | null) => {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = file ? URL.createObjectURL(file) : "";
    setPreview(file ? {
      src: previewRef.current, name: file.name,
      size: file.size >= 1048576 ? `${(file.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`,
    } : null);
  };
  useEffect(() => () => { if (previewRef.current) URL.revokeObjectURL(previewRef.current); }, []);
  // reference set = saved in the database; empty = WhatsApp-only fallback.
  const [result, setResult] = useState<{ message: string; url: string; reference: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy details");
  const [epCopyLabel, setEpCopyLabel] = useState("Copy number");

  /* ---------- Initialize from URL query (?course=&batch=&plan=) ---------- */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qCourse = params.get("course");
    const qBatch = params.get("batch") || params.get("slot");
    const qPlan = params.get("plan");
    const c = qCourse && getCourse(qCourse) ? qCourse : "scratch";
    setCourseId(c);
    if (qBatch) {
      const b = getBatch(c, qBatch);
      if (b) setBatchId(b.id);
    }
    if (qPlan) {
      const p = qPlan.toLowerCase().replace(/[^a-z]/g, "");
      if (p === "monthly" || p === "onetime") setPlanId(p);
    }
  }, []);

  const course = getCourse(courseId)!;
  const batch = getBatch(courseId, batchId);
  const pricingNow = now ?? new Date("2026-12-01T12:00:00+05:00");
  const pricing = getPlanPricing(courseId, planId, pricingNow);

  /* ---------- Validation (shared with the /api/register endpoint) ---------- */
  const validate = useCallback(
    (name: FieldName, vals = values, cId = courseId, bId = batchId, pId: string = planId): string =>
      fieldError(name, { ...vals, courseId: cId, batchId: bId, planId: pId }),
    [values, courseId, batchId, planId],
  );

  const setFieldError = (name: FieldName, msg: string) => setErrors((e) => ({ ...e, [name]: msg }));

  /* ---------- Choice handlers ---------- */
  function onCourseChange(id: string) {
    setCourseId(id);
    setBatchId(""); // Never carry over another course's batch
    setErrors((e) => {
      const next = { ...e, courseId: getCourse(id) ? "" : "Please select a course.", batchId: "" };
      if (values.studentAge.trim()) next.studentAge = validate("studentAge", values, id);
      if (e.parentName) next.parentName = validate("parentName", values, id);
      return next;
    });
  }

  function onTextChange(name: TextField, v: string) {
    const nextVals = { ...values, [name]: v };
    setValues(nextVals);
    if (errors[name]) setFieldError(name, validate(name, nextVals));
  }

  function onTextBlur(name: TextField) {
    if (values[name].trim()) setFieldError(name, validate(name));
  }

  /* ---------- Receipt upload (Cloudinary — preserved) ---------- */
  function clearReceipt() {
    uploadIdRef.current++;
    if (receiptInputRef.current) receiptInputRef.current.value = "";
    setReceipt({ status: "idle", message: "", url: "", hasFile: false });
    showPreview(null);
  }

  /* Shrink phone screenshots (often 2–5 MB PNG) to a small JPEG before
     upload, so the upload takes a second instead of a long wait. */
  async function shrinkImage(file: File): Promise<Blob> {
    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const w = Math.round(bmp.width * scale), h = Math.round(bmp.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return file;
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
      ctx.drawImage(bmp, 0, 0, w, h);
      bmp.close();
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
      return blob && blob.size < file.size ? blob : file;
    } catch {
      return file;
    }
  }

  async function onReceiptChange(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget;
    const file = input.files && input.files[0];
    const uploadId = ++uploadIdRef.current;

    if (!file) {
      setReceipt({ status: "idle", message: "", url: "", hasFile: false });
      showPreview(null);
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      input.value = "";
      setReceipt({ status: "error", message: "Choose a JPG, PNG or WebP image.", url: "", hasFile: false });
      showPreview(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      input.value = "";
      setReceipt({ status: "error", message: "The screenshot must be 5 MB or smaller.", url: "", hasFile: false });
      showPreview(null);
      return;
    }
    if (!CLOUDINARY.cloudName || !CLOUDINARY.uploadPreset) {
      setReceipt({ status: "error", message: "Screenshot upload is unavailable right now. Please try again later.", url: "", hasFile: true });
      return;
    }

    showPreview(file);
    setReceipt({ status: "uploading", message: "Uploading screenshot…", url: "", hasFile: true });
    const small = await shrinkImage(file);
    if (uploadId !== uploadIdRef.current) return;
    const body = new FormData();
    body.append("file", small, small === file ? file.name : file.name.replace(/\.\w+$/, "") + ".jpg");
    body.append("upload_preset", CLOUDINARY.uploadPreset);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(CLOUDINARY.cloudName)}/image/upload`, {
        method: "POST", body, signal: controller.signal,
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error && payload.error.message ? payload.error.message : "Cloudinary rejected the upload.");
      }
      if (uploadId !== uploadIdRef.current) return;
      let uploadedUrl: URL;
      try {
        uploadedUrl = new URL(payload.secure_url);
      } catch {
        throw new Error("Cloudinary returned an invalid receipt link.");
      }
      if (uploadedUrl.protocol !== "https:" || !uploadedUrl.hostname.endsWith(".cloudinary.com")) {
        throw new Error("Cloudinary returned an invalid receipt link.");
      }
      setReceipt({ status: "done", message: "Screenshot uploaded", url: uploadedUrl.href, hasFile: true });
    } catch (error) {
      if (uploadId !== uploadIdRef.current) return;
      const err = error as Error;
      setReceipt({
        status: "error",
        message: err.name === "AbortError"
          ? "Upload timed out after 30 seconds. Check your connection and try again."
          : "Upload failed: " + (err.message || "Please try again."),
        url: "",
        hasFile: true,
      });
    } finally {
      window.clearTimeout(timeout);
    }
  }

  /* ---------- WhatsApp message ---------- */
  function buildMessage(reference = ""): string {
    const submittedAt = new Date();
    const b = getBatch(courseId, batchId)!;
    const p = getPlanPricing(courseId, planId, submittedAt)!; // re-evaluated at the exact submission instant
    const r = {
      courseName: course.name,
      courseDuration: course.duration,
      studentName: values.studentName.trim().replace(/\s+/g, " "),
      studentAge: values.studentAge.trim(),
      parentName: values.parentName.trim().replace(/\s+/g, " "),
      whatsapp: values.whatsapp.trim(),
      email: values.email.trim(),
    };
    const lines = reference ? [
      "Hello The Safya Academy!",
      "I just registered on your website. My reference is *" + reference + "*.",
      "",
      "*Course:* " + r.courseName + " (" + r.courseDuration + ")",
      "*Student Name:* " + r.studentName,
    ] : [
      "Hello The Safya Academy!",
      "I would like to register for *" + r.courseName + "*.",
      "",
      "*Course:* " + r.courseName + " (" + r.courseDuration + ")",
      "*Course ID:* " + course.id,
      "*Class Time:* " + b.label + " — " + b.time,
      "*Class Schedule:* " + b.days,
      "*Payment Plan:* " + p.planName,
      "*Pricing Tier:* " + p.pricingTier,
      "*Applicable Fee:* " + p.formattedActive + " " + p.periodLabel,
      "",
      "*Student Name:* " + r.studentName,
      "*Student Age:* " + r.studentAge,
    ];
    if (r.parentName) lines.push("*Father/Guardian:* " + r.parentName);
    if (reference) return lines.join("\n");
    lines.push(
      "*WhatsApp:* " + r.whatsapp,
      "*Email:* " + r.email,
      "*Easypaisa Account:* " + (EASYPAISA.title || "") + " (" + (EASYPAISA.accountNumber || "") + ")",
      "*Payment Screenshot:* " + receipt.url,
      "*Registration Time:* " + getKarachiTimestamp(submittedAt),
      "*Status:* Pending Payment Verification",
      "",
      "Please verify my payment and confirm the seat. Thank you!",
    );
    return lines.join("\n");
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: Partial<Record<FieldName, string>> = {};
    let firstInvalid: FieldName | null = null;
    for (const name of ORDER) {
      const msg = validate(name);
      nextErrors[name] = msg;
      if (msg && !firstInvalid) firstInvalid = name;
    }
    setErrors(nextErrors);

    const receiptMissing = !receipt.hasFile;
    const receiptNotReady = !receiptMissing && !receipt.url;
    if (receiptMissing) {
      setReceipt((r) => ({ ...r, status: "error", message: "Please upload a payment screenshot to continue." }));
    } else if (receiptNotReady && receipt.status !== "uploading" && !receipt.message) {
      setReceipt((r) => ({ ...r, status: "error", message: "Please upload the screenshot again." }));
    }

    const form = formRef.current!;
    if (firstInvalid) {
      const el = form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`);
      el?.focus();
      return;
    }
    if (receiptMissing || receiptNotReady) {
      receiptInputRef.current?.focus();
      return;
    }

    void save();
  }

  /** WhatsApp-only route, used when the database is not set up. */
  function sendViaWhatsApp() {
    const message = buildMessage();
    const url = WA_NUMBER ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}` : "";
    setSubmitError("");
    setResult({ message, url, reference: "" });
    if (url) window.open(url, "_blank", "noopener");
  }

  async function save() {
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId, batchId, planId, ...values, receiptUrl: receipt.url, website: honeypot,
        }),
        signal: AbortSignal.timeout(20000),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && data.reference) {
        const reference = String(data.reference);
        const message = buildMessage(reference);
        const url = WA_NUMBER ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}` : "";
        setResult({ message: reference, url, reference });
        return;
      }
      if (res.status === 503 && data.error === "not_configured") {
        sendViaWhatsApp();
        return;
      }
      if (res.status === 422 && data.fields) {
        const f = data.fields as Record<string, string>;
        setErrors((e) => ({ ...e, ...f }));
        if (f.receipt) setReceipt((r) => ({ ...r, status: "error", message: f.receipt }));
        const first = ORDER.find((n) => f[n]);
        if (first) formRef.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
        else receiptInputRef.current?.focus();
        return;
      }
      setSubmitError(res.status === 429
        ? "Too many attempts. Please wait a few minutes and try again."
        : "We couldn’t save your registration right now. Please try again in a moment.");
    } catch {
      setSubmitError("Connection problem. Check your internet and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    if (!result || !resultRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resultRef.current.focus({ preventScroll: true });
    resultRef.current.closest(".form-card")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [result]);

  /* ---------- Derived summary ---------- */
  const summaryNote = pricing
    ? [
        pricing.bundleSavings > 0
          ? `Paying for all ${pricing.courseMonths} months at once saves ${formatPKR(pricing.bundleSavings)} compared with paying monthly.`
          : pricing.planId === "monthly"
            ? `${pricing.courseMonths} monthly payments · ${formatPKR(pricing.courseTotal)} in total.`
            : "",
        pricing.isEarlyBird
          ? pricing.regularAmount > pricing.activeAmount
            ? `Early Bird discount active through ${pricing.deadlineLabel} (Asia/Karachi). Regular fee: ${pricing.formattedRegular}.`
            : ""
          : `Standard regular fee applies (${pricing.timezone}).`,
      ].filter(Boolean).join(" ")
    : "Select a course and payment plan to see the applicable fee.";

  const courses = useMemo(() => getAllCourses(), []);

  const err = (name: FieldName) => (
    <p className="err" id={`${name}-err`} aria-live="polite">{errors[name] || ""}</p>
  );
  const textProps = (name: TextField) => ({
    id: name,
    name,
    value: values[name],
    onChange: (ev: React.ChangeEvent<HTMLInputElement>) => onTextChange(name, ev.target.value),
    onBlur: () => onTextBlur(name),
    "aria-invalid": errors[name] ? true : errors[name] === "" ? false : undefined,
    "aria-describedby": `${name}-err`,
  });

  return (
    <div className="container enroll-grid">
      {/* Sticky Left Column: Steps + Live Registration Summary */}
      <aside className="enroll-aside">
        <p className="kicker">How Enrollment Works</p>
        <h2 id="enrollHeading">Simple, transparent registration</h2>

        <ol className="steps">
          <li><span>1</span><div><b>Choose course &amp; time</b><small>Pick Scratch Programming or Computer Basics with your preferred class slot.</small></div></li>
          <li><span>2</span><div><b>Transfer fee &amp; attach receipt</b><small>Send the applicable fee via Easypaisa and upload the screenshot.</small></div></li>
          <li><span>3</span><div><b>Submit &amp; get confirmed</b><small>Submit the form. Our team verifies your receipt and confirms your seat on WhatsApp.</small></div></li>
        </ol>

        <div className="summary-card" id="summaryCard" aria-live="polite">
          <div className="summary-card-head">
            <h3>Registration Summary</h3>
            <span className="status-pill" id="summaryTier">{pricing?.isEarlyBird ? "Early Bird Pricing" : "Regular Pricing"}</span>
          </div>
          <dl className="summary-rows">
            <div><dt>Course</dt><dd id="sumCourse">{course.name} ({course.code})</dd></div>
            <div><dt>Duration</dt><dd id="sumDuration">{course.duration}</dd></div>
            <div><dt>Class Days</dt><dd id="sumDays">{course.schedule.days}</dd></div>
            <div><dt>Class Time</dt><dd id="sumBatch">{batch ? `${batch.label} · ${batch.time}` : "Please select a time"}</dd></div>
            <div><dt>Payment Plan</dt><dd id="sumPlan">{pricing ? pricing.planName : "Please select a plan"}</dd></div>
            <div><dt>Status</dt><dd>Pending Payment Verification</dd></div>
          </dl>
          <div className="summary-total">
            <span>Applicable Fee</span>
            <strong id="sumFee">{pricing ? `${pricing.formattedActive} ${pricing.periodLabel}` : "—"}</strong>
          </div>
          <p className="summary-note" id="sumNote">{summaryNote}</p>
        </div>
      </aside>

      {/* Right Column: Unified Multi-Course Form */}
      <div className="form-card">
        <form id="enrollForm" ref={formRef} noValidate aria-describedby="formIntro" onSubmit={onSubmit} hidden={!!result}>
          <p id="formIntro" className="form-intro">Select your course first — class times and fees update automatically.</p>

          {/* 1. Course */}
          <fieldset className={`field choice-group${errors.courseId ? " invalid" : ""}`} aria-describedby="courseId-err">
            <legend>1. Select Course</legend>
            <div className="choices pick-courses" id="courseChoices">
              {courses.map((c) => (
                <label className="choice pick" key={c.id}>
                  <input type="radio" name="courseId" value={c.id} checked={courseId === c.id} onChange={() => onCourseChange(c.id)} required />
                  <span className="pick-card">
                    <img className="pick-thumb" src={COURSE_THUMBS[c.id]} alt="" width={96} height={72} loading="lazy" decoding="async" />
                    <span className="pick-copy">
                      <b>{c.name}</b>
                      <small>{c.duration} · {c.schedule.shortDays}</small>
                    </span>
                    <span className="pick-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></svg></span>
                  </span>
                </label>
              ))}
            </div>
            {err("courseId")}
          </fieldset>

          {/* 2. Batch */}
          <fieldset className={`field choice-group${errors.batchId ? " invalid" : ""}`} aria-describedby="batchId-err">
            <legend id="batchLegend">2. Choose a Time Slot</legend>
            <p className="pick-hint">Classes on <b>{course.schedule.days}</b> · Pakistan time (PKT)</p>
            <div className="choices" id="batchChoices">
              {course.schedule.batches.map((b) => (
                <label className="choice pick" key={b.id}>
                  <input
                    type="radio" name="batchId" value={b.id} checked={batchId === b.id} required
                    onChange={() => { setBatchId(b.id); setFieldError("batchId", ""); }}
                  />
                  <span className="pick-card">
                    <span className={`slot-ico ${b.icon}`} aria-hidden="true" />
                    <span className="pick-copy">
                      <b>{shortTime(b.time)}</b>
                      <small>{b.icon === "moon" ? "Evening" : "Afternoon"}</small>
                    </span>
                    <span className="pick-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></svg></span>
                  </span>
                </label>
              ))}
            </div>
            {err("batchId")}
          </fieldset>

          {/* 3. Plan */}
          <fieldset className={`field choice-group${errors.paymentPlan ? " invalid" : ""}`} aria-describedby="paymentPlan-err">
            <legend>3. Select Payment Plan</legend>
            <div className="plan-switch" id="planChoices">
              {(["monthly", "onetime"] as PlanId[]).map((pid) => {
                const p = getPlanPricing(courseId, pid, pricingNow);
                if (!p) return null;
                return (
                  <label className="plan-switch-opt" key={pid}>
                    <input
                      type="radio" name="paymentPlan" value={pid} checked={planId === pid} required
                      onChange={() => { setPlanId(pid); setFieldError("paymentPlan", ""); }}
                    />
                    <span>
                      {pid === "monthly" ? "Monthly" : "One-Time"}
                      {p.bundleSavings > 0 && <em>Save {formatPKR(p.bundleSavings)}</em>}
                    </span>
                  </label>
                );
              })}
            </div>
            {pricing && (
              <div className="plan-detail" key={`${courseId}-${pricing.planId}`} aria-live="polite">
                {pricing.isEarlyBird && pricing.savingsFromEarlyBird > 0 && (
                  <span className="plan-eb">Early Bird · Save {formatPKR(pricing.savingsFromEarlyBird)}{pricing.planId === "monthly" ? " / month" : ""}</span>
                )}
                <p className="plan-detail-name">{pricing.planName}</p>
                <p className="plan-detail-price">
                  <strong>{pricing.formattedActive}</strong> <small>{pricing.periodLabel}</small>
                  {pricing.isEarlyBird && pricing.regularAmount > pricing.activeAmount && <s>{pricing.formattedRegular}</s>}
                </p>
                <p className="plan-detail-sub">
                  {pricing.planId === "monthly"
                    ? `Pay month by month · ${pricing.courseMonths} payments · ${formatPKR(pricing.courseTotal)} in total`
                    : `Pay once for the complete ${pricing.courseMonths}-month course · ${formatPKR(pricing.bundleSavings)} less than paying monthly`}
                </p>
              </div>
            )}
            {err("paymentPlan")}
          </fieldset>

          {/* 4. Student & Parent details */}
          <div className="field-row" style={{ marginTop: 14 }}>
            <div className="field">
              <label htmlFor="studentName">Student Name</label>
              <input {...textProps("studentName")} type="text" autoComplete="off" placeholder="Enter your full name" required minLength={2} maxLength={60} />
              {err("studentName")}
            </div>
            <div className="field field-age">
              <label htmlFor="studentAge">Student Age</label>
              <input
                {...textProps("studentAge")} type="number" inputMode="numeric" required
                min={course.enrollment.minAge} max={course.enrollment.maxAge} placeholder={course.enrollment.agePlaceholder}
              />
              {err("studentAge")}
            </div>
          </div>

          <div className="field">
            <label htmlFor="parentName">
              Father&apos;s / Guardian Name
            </label>
            <input {...textProps("parentName")} type="text" autoComplete="name" placeholder="Enter Father's Name" required maxLength={60} />
            {err("parentName")}
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="whatsapp">WhatsApp Number</label>
              <input {...textProps("whatsapp")} type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 0300 1234567" required maxLength={20} />
              {err("whatsapp")}
            </div>
            <div className="field">
              <label htmlFor="email">Email Address</label>
              <input {...textProps("email")} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
              {err("email")}
            </div>
          </div>

          {/* 5. Easypaisa */}
          <section className="payment-details" aria-labelledby="easypaisaHeading">
            <div className="payment-details-top">
              <h3 id="easypaisaHeading">Easypaisa Payment</h3>
              <button
                type="button" className="copy-number" id="copyEasypaisaNumber"
                onClick={() => {
                  copyText(EASYPAISA.accountNumber || "").then(() => setEpCopyLabel("Copied!"), () => setEpCopyLabel("Copy failed"));
                  window.setTimeout(() => setEpCopyLabel("Copy number"), 2000);
                }}
              >
                <svg className="btn-ico"><use href="#i-copy" /></svg> {epCopyLabel}
              </button>
            </div>
            <div className="fee-transfer-banner">
              <span className="ftb-label">Amount to transfer{pricing?.planId === "monthly" ? " (first month)" : ""}</span>
              <span className="ftb-amount">
                <strong id="transferAmount">{pricing ? pricing.formattedActive : "Select a plan"}</strong>
                {pricing?.isEarlyBird && pricing.savingsFromEarlyBird > 0 && <s>{pricing.formattedRegular}</s>}
              </span>
              {pricing?.isEarlyBird && pricing.savingsFromEarlyBird > 0 && (
                <span className="ftb-save">Early Bird price · you save {formatPKR(pricing.savingsFromEarlyBird)}{pricing.planId === "monthly" ? " every month" : ""}</span>
              )}
            </div>
            <div className="account-details">
              <div><span>Account title</span><b id="easypaisaTitle">{EASYPAISA.title}</b></div>
              <div><span>Account number</span><b id="easypaisaNumber">{EASYPAISA.accountNumber}</b></div>
            </div>
            <p>Transfer the applicable fee to the Easypaisa account above and upload your payment screenshot below.</p>
          </section>

          {/* 6. Receipt */}
          <div className="field receipt-field">
            <label htmlFor="paymentReceipt">Payment Screenshot <span>(Required)</span></label>
            <div className={`receipt-upload${preview ? " has-file is-" + receipt.status : ""}`}>
              {preview ? (
                <>
                  <img className="ru-thumb" src={preview.src} alt="" />
                  <span className="ru-info">
                    <b className="ru-name">{preview.name}</b>
                    <small>
                      {preview.size} ·{" "}
                      {receipt.status === "uploading" ? "Uploading…" : receipt.status === "done" ? "Uploaded" : receipt.status === "error" ? "Upload failed" : ""}
                    </small>
                    <span className="ru-bar" aria-hidden="true"><i /></span>
                    <small className="ru-change">Tap to change</small>
                  </span>
                  <span className="ru-state" aria-hidden="true">
                    {receipt.status === "done" ? <svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></svg>
                      : receipt.status === "error" ? <svg viewBox="0 0 24 24"><path d="M12 7v6m0 4h.01" /></svg>
                      : <i className="ru-spin" />}
                  </span>
                </>
              ) : (
                <>
                  <span className="ru-ico"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 16V4m0 0L7 9m5-5 5 5M5 14v5h14v-5" /></svg></span>
                  <span className="ru-empty"><b>Click to upload <em>or drag &amp; drop</em></b><small id="receiptHelp">Payment screenshot · JPG, PNG or WebP · max 5 MB</small></span>
                </>
              )}
              <input
                ref={receiptInputRef} id="paymentReceipt" name="paymentReceipt" type="file" accept="image/jpeg,image/png,image/webp" required
                aria-label="Upload payment screenshot" aria-describedby="receiptStatus" onChange={onReceiptChange}
              />
              {preview ? (
                <button type="button" className="ru-remove" id="removeReceipt" onClick={clearReceipt} aria-label="Remove screenshot" title="Remove">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              ) : null}
            </div>
            <p
              className={`receipt-status${receipt.status === "error" ? " error" : ""}${preview && receipt.status !== "error" ? " sr-only" : ""}`}
              id="receiptStatus" aria-live="polite"
            >
              {receipt.message}
            </p>
          </div>

          {/* Hidden from people; bots that fill every field are ignored. */}
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(ev) => setHoneypot(ev.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary btn-lg btn-block" id="enrollSubmit" disabled={submitting} aria-busy={submitting}>
            {submitting
              ? <><span className="btn-spin" aria-hidden="true" /> Submitting…</>
              : <><svg className="btn-ico"><use href="#i-check" /></svg> Confirm Registration</>}
          </button>
          {submitError ? (
            <div className="submit-error" role="alert">
              <p>{submitError}</p>
              <button type="button" className="link-btn" onClick={sendViaWhatsApp}>Send on WhatsApp instead</button>
            </div>
          ) : null}
          <p className="form-foot">Your details go securely to The Safya Academy. We confirm your seat on WhatsApp after checking the payment.</p>
        </form>

        {/* Result panel */}
        <div className={`form-result${result && !result.url ? " warn" : ""}`} id="formResult" hidden={!result} tabIndex={-1} aria-live="polite" ref={resultRef}>
          <div className="result-ico" aria-hidden="true"><svg><use href="#i-check" /></svg></div>
          {result?.reference ? (
            <>
              <h3 id="resultTitle">Registration received!</h3>
              <p id="resultText">Thank you. We have saved <b>{values.studentName.trim()}</b>’s registration for <b>{course.name}</b>. Our team will check your payment and confirm the seat on your WhatsApp number <b>{values.whatsapp.trim()}</b>.</p>
              <div className="result-ref">
                <small>Your reference</small>
                <b id="resultRef">{result.reference}</b>
              </div>
              <div className="result-actions">
                <button
                  type="button" className="btn btn-primary" id="resultCopyBtn"
                  onClick={() => {
                    copyText(result.reference).then(
                      () => { setCopyLabel("Copied!"); window.setTimeout(() => setCopyLabel("Copy reference"), 2000); },
                      () => setCopyLabel("Select the text to copy"),
                    );
                  }}
                >
                  <svg className="btn-ico"><use href="#i-copy" /></svg> <span>{copyLabel === "Copy details" ? "Copy reference" : copyLabel}</span>
                </button>
                {result.url ? (
                  <a className="btn btn-ghost" id="resultWaBtn" href={result.url} target="_blank" rel="noopener"><svg className="btn-ico"><use href="#i-whatsapp" /></svg> Questions? WhatsApp us</a>
                ) : null}
              </div>
            </>
          ) : (
            <>
              {result?.url ? (
                <>
                  <h3 id="resultTitle">Almost done — send your registration</h3>
                  <p id="resultText">We opened WhatsApp with your registration summary. Press <b>Send</b> in WhatsApp so our team can verify your payment and confirm your seat. If WhatsApp did not open, use the button below.</p>
                </>
              ) : (
                <>
                  <h3 id="resultTitle">Your registration summary is ready</h3>
                  <p id="resultText">WhatsApp is not connected yet, so this registration has NOT been sent. Please copy your summary below and send it to The Safya Academy directly.</p>
                </>
              )}
              <pre className="result-msg" id="resultMsg">{result?.message}</pre>
              <div className="result-actions">
                {result?.url ? (
                  <a className="btn btn-primary" id="resultWaBtn" href={result.url} target="_blank" rel="noopener"><svg className="btn-ico"><use href="#i-whatsapp" /></svg> Open WhatsApp</a>
                ) : null}
                <button
                  type="button" className="btn btn-ghost" id="resultCopyBtn"
                  onClick={() => {
                    copyText(result?.message || "").then(
                      () => { setCopyLabel("Copied!"); window.setTimeout(() => setCopyLabel("Copy details"), 2000); },
                      () => setCopyLabel("Select the text to copy"),
                    );
                  }}
                >
                  <svg className="btn-ico"><use href="#i-copy" /></svg> <span>{copyLabel}</span>
                </button>
              </div>
            </>
          )}
          <button
            type="button" className="link-btn" id="resultEditBtn"
            onClick={() => {
              if (result?.reference) {
                setValues({ ...values, studentName: "", studentAge: "" });
                clearReceipt();
              }
              setResult(null);
              window.setTimeout(() => document.getElementById("studentName")?.focus(), 0);
            }}
          >
            {result?.reference ? "+ Register another student" : "← Edit details"}
          </button>
        </div>
      </div>
    </div>
  );
}
