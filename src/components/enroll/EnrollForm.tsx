"use client";

/* =========================================================
   THE SAFYA ACADEMY — Unified Multi-Course Enrollment
   React port of the original js/enrollment.js. Same fields, same
   validation rules, same Cloudinary receipt upload and the same
   WhatsApp registration message.
   ========================================================= */
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SAFYA_CONFIG } from "@/lib/config";
import { DONE_KEY } from "./RegistrationDone";
import EbTicket from "./EbTicket";
import "@/components/camp/firstmonth.css";
import PromoTicket from "@/components/PromoTicket";
import SeatsSticker from "@/components/SeatsSticker";
import {
  CAMP_ID, CAMP_MIN_PARTS, CAMP_PARTS, COURSE_ORDER, TEN_MONTHS_ID, campFromPrice, courseKind, firstMonthOff, campPartPrice, CAMP_DATES_LABEL, campPartsLabel, formatPKR, getAllCourses, getBatch, getCourse, getPlanPricing, isRegistrationClosed, parseCampParts, SEATS_LEFT, type CampPartId, type PlanId,
} from "@/lib/courses";
import { isPromoLive, promoDiscount, PUBLIC_PROMO, type AppliedPromo } from "@/lib/promo";
import { useEarlyBird } from "@/lib/useEarlyBird";
import { FIELD_ORDER as ORDER, fieldError, type FieldName, type TextField } from "@/lib/registration";

const COURSE_THUMBS: Record<string, string> = {
  scratch: "/assets/home/course-scratch-2k-700.webp",
  "computer-basics": "/assets/home/course-computer-basics-2k-700.webp",
  "game-dev-camp": "/assets/camp/game-dev-camp-700.webp",
  "game-creator": "/assets/camp/roblox-crew-700.webp",
  python: "/assets/camp/python-700.webp",
  "young-ai-creators": "/assets/camp/young-ai-creators-700.webp",
  "certified-game-developer": "/assets/camp/ten-months-700.webp",
};

/** The course that is already chosen when a parent opens the form with no course in the link. */
const DEFAULT_COURSE = CAMP_ID;

/** The student details as the button names them while one is missing. */
const FIELD_NAMES: Record<TextField, string> = {
  studentName: "student name", studentAge: "age", parentName: "father’s name", whatsapp: "WhatsApp number", email: "email address",
};

/** The first class time is already picked; parents change it only if it does not suit them. */
const firstBatch = (courseId: string) => getCourse(courseId)?.schedule.batches[0]?.id ?? "";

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

/** The 10-month plan has its own premium enrollment page. */
export const TEN_MONTHS_ENROLL = "/enroll/certified-game-developer";

/** `lock`: one course only, with no course choice and no page hero (the premium page brings its own). */
export default function EnrollForm({ lock }: { lock?: string } = {}) {
  const { now } = useEarlyBird();
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();
  const receiptInputRef = useRef<HTMLInputElement>(null);
  const uploadIdRef = useRef(0);

  const [courseId, setCourseId] = useState(lock ?? DEFAULT_COURSE);
  /* A parent who came from a course page sees only that course, with a way to change it. */
  const [onlyPicked, setOnlyPicked] = useState(false);
  /* Winter Camp: the camp courses the parent chose (at least two). */
  const [campParts, setCampParts] = useState<CampPartId[]>([]);
  const [batchId, setBatchId] = useState("");
  const [chosenPlan, setPlanId] = useState<PlanId>("monthly");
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
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  // 3-step form: 1 course & time, 2 student details, 3 payment.
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const stepTopRef = useRef<HTMLDivElement>(null);
  const [barOn, setBarOn] = useState(false);

  /* Phone bar: only while the form fills the bottom of the screen and its own
     Next button is still further down. Never over the hero or the footer. */
  useEffect(() => {
    const card = stepTopRef.current;
    const nav = card?.querySelector(".er-nav");
    if (!card || !nav) return;
    let inForm = false, navSeen = false;
    const sync = () => setBarOn(inForm && !navSeen);
    const a = new IntersectionObserver(([e]) => { inForm = e.isIntersecting; sync(); }, { rootMargin: "-85% 0px 0px 0px" });
    const b = new IntersectionObserver(([e]) => { navSeen = e.isIntersecting || e.boundingClientRect.top < 0; sync(); });
    a.observe(card);
    b.observe(nav);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  const [promoInput, setPromoInput] = useState("");
  const [applied, setPromo] = useState<AppliedPromo | null>(null);
  const [promoError, setPromoError] = useState("");
  const [promoBusy, setPromoBusy] = useState(false);
  const [promoEnded, setPromoEnded] = useState(false);
  const [firstEnded, setFirstEnded] = useState(false);
  const [epCopyLabel, setEpCopyLabel] = useState("Copy number");

  /* ---------- Initialize from URL query (?course=&batch=&plan=) ---------- */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qCourse = params.get("course");
    const qBatch = params.get("batch") || params.get("slot");
    const qPlan = params.get("plan");
    if (!lock && qCourse === TEN_MONTHS_ID) { window.location.replace(TEN_MONTHS_ENROLL); return; }
    const c = lock ?? (qCourse && getCourse(qCourse) ? qCourse : !isRegistrationClosed(DEFAULT_COURSE) ? DEFAULT_COURSE : COURSE_ORDER.find((id) => !isRegistrationClosed(id))!);
    setCourseId(c);
    setBatchId(firstBatch(c));
    if (!lock && qCourse === c) setOnlyPicked(true);
    // Chosen on the camp page: carried in the link, or remembered from this visit.
    let parts = parseCampParts(params.get("parts") ?? "");
    if (!parts.length) { try { parts = parseCampParts(sessionStorage.getItem("safya-camp-parts") ?? ""); } catch { /* private mode */ } }
    // Nothing chosen yet: Scratch and Python are picked, so the fee shows and the parent can go on.
    setCampParts(parts.length ? parts : ["scratch", "python"]);
    if (qBatch) {
      const b = getBatch(c, qBatch);
      if (b) setBatchId(b.id);
    }
    if (qPlan) {
      const p = qPlan.toLowerCase().replace(/[^a-z]/g, "");
      if (p === "monthly" || p === "onetime") setPlanId(p);
    }
    // Every fee on the site is shown with the offer, so the form always opens with the code applied while it is live.
    const qCode = params.get("code") || (isPromoLive() ? PUBLIC_PROMO.code : "");
    if (qCode) { setPromoInput(qCode.slice(0, 30)); void applyPromo(qCode.slice(0, 30)); }
  }, []);

  /* The options move from one card to another, so the page would jump. Keep the clicked card where it was,
     then bring the options into view if they start below the screen. */
  const optionsRef = useRef<HTMLDivElement>(null);
  const pickedAt = useRef<{ card: Element; top: number } | null>(null);
  useLayoutEffect(() => {
    const at = pickedAt.current;
    pickedAt.current = null;
    if (!at) return;
    window.scrollBy({ top: at.card.getBoundingClientRect().top - at.top, behavior: "instant" });
    const card = at.card.getBoundingClientRect();
    const start = optionsRef.current?.getBoundingClientRect().top ?? 0;
    if (start > window.innerHeight * 0.6) {
      // As far as needed to see the options, but never past the top of the chosen card.
      const by = Math.min(card.top - 96, start - window.innerHeight * 0.45);
      if (by > 0) window.scrollBy({ top: by, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }, [courseId]);

  const course = getCourse(courseId)!;
  // Some courses have one plan only; the parent's choice comes back on the others.
  const planId: PlanId = course.pricing[chosenPlan] ? chosenPlan : course.pricing.monthly ? "monthly" : "onetime";
  const batch = getBatch(courseId, batchId);
  const pricingNow = now ?? new Date("2026-12-01T12:00:00+05:00");
  const isCamp = courseId === CAMP_ID;
  // The camp has no fee until a course is chosen; then it is the sum of the chosen courses.
  const pricing = isCamp && !campParts.length ? null : getPlanPricing(courseId, planId, pricingNow, isCamp ? campParts : undefined);
  // The promo code lowers every payment: each month of a monthly plan, or the whole one-time fee.
  const promo = applied && pricing ? { ...applied, amount: promoDiscount(applied, pricing) } : null;
  // New Year offer: only the first month costs less, and never together with a code.
  const firstOffOf = (cId: string) => (now && !firstEnded && !applied ? firstMonthOff(cId, "monthly", now) : 0);
  const firstOff = planId === "monthly" ? firstOffOf(courseId) : 0;
  const dueNow = pricing ? formatPKR(pricing.activeAmount - (promo?.amount ?? 0) - firstOff) : "—";
  // The same code on the course cards, so a card and the summary show one fee.
  const less = (rupees: number) => rupees - (applied ? promoDiscount(applied, { activeAmount: rupees }) : 0);
  const promoLive = now !== null && !promoEnded && isPromoLive(now.getTime());
  // The fee the offer card shows: the chosen plan, or the chosen camp courses (all three until some are chosen).
  const offerPrice = isCamp ? getPlanPricing(CAMP_ID, "onetime", pricingNow, campParts) : pricing;
  const promoOpen = !!offerPrice && (!!applied || !!promoError || (now !== null && isPromoLive(now.getTime())));

  /* ---------- Validation (shared with the /api/register endpoint) ---------- */
  const validate = useCallback(
    (name: FieldName, vals = values, cId = courseId, bId = batchId, pId: string = planId): string =>
      fieldError(name, { ...vals, courseId: cId, batchId: bId, planId: pId, campParts: campParts.join(",") }),
    [values, courseId, batchId, planId, campParts],
  );

  const setFieldError = (name: FieldName, msg: string) => setErrors((e) => ({ ...e, [name]: msg }));

  /* ---------- Choice handlers ---------- */
  function toggleCampPart(id: CampPartId) {
    const next = parseCampParts(campParts.includes(id) ? campParts.filter((x) => x !== id) : [...campParts, id]);
    setCampParts(next);
    try { sessionStorage.setItem("safya-camp-parts", next.join(",")); } catch { /* private mode */ }
    if (errors.courseId) setErrors((e) => ({ ...e, courseId: next.length >= CAMP_MIN_PARTS ? "" : e.courseId }));
  }

  function onCourseChange(id: string) {
    const card = formRef.current?.querySelector(`input[name="courseId"][value="${id}"]`)?.closest(".er-course");
    if (card) pickedAt.current = { card, top: card.getBoundingClientRect().top };
    setCourseId(id);
    setBatchId(firstBatch(id)); // Never carry over another course's batch
    setErrors((e) => {
      // The camp's own courses are chosen next: no error before the parent has had the chance.
      const next = { ...e, courseId: id === CAMP_ID ? "" : validate("courseId", values, id), batchId: "" };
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

  /* ---------- Promo code (checked on the server) ---------- */
  async function applyPromo(code = promoInput) {
    if (promoBusy) return;
    if (!code.trim()) { setPromoError("Enter your promo code first."); return; }
    // The advertised code needs no wait for the server: /api/register checks every code again before saving.
    if (code.trim().toUpperCase() === PUBLIC_PROMO.code && isPromoLive()) { setPromoError(""); setPromo({ ...PUBLIC_PROMO }); return true; }
    setPromoBusy(true);
    setPromoError("");
    try {
      const res = await fetch("/api/promo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
        signal: AbortSignal.timeout(10000),
      });
      const data = await res.json();
      if (data.ok) { setPromo(data.promo); return true; }
      setPromoError(data.reason === "expired" ? "This promo code has expired." : "This promo code is not valid. Check the spelling.");
    } catch {
      setPromoError("Couldn’t check the code. Please try again.");
    } finally {
      setPromoBusy(false);
    }
  }

  /** The offer card's button: applies the code and goes to the form. */
  async function claimPromo() {
    if (!(await applyPromo(PUBLIC_PROMO.code))) return;
    showStep(step);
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

  const STEP_FIELDS: Record<1 | 2, FieldName[]> = {
    1: ["courseId", "batchId", "paymentPlan"],
    2: ["studentName", "studentAge", "parentName", "whatsapp", "email"],
  };
  const stepOf = (name: FieldName): 1 | 2 => (STEP_FIELDS[1].includes(name) ? 1 : 2);

  /** Checks one step; marks its errors and returns the first bad field. */
  function checkStep(n: 1 | 2): FieldName | null {
    const next: Partial<Record<FieldName, string>> = {};
    let first: FieldName | null = null;
    for (const name of STEP_FIELDS[n]) {
      const msg = validate(name);
      next[name] = msg;
      if (msg && !first) first = name;
    }
    setErrors((e) => ({ ...e, ...next }));
    return first;
  }

  function focusField(name: FieldName) {
    const target = name === "courseId" && courseId === CAMP_ID ? "campPart" : name; // the camp's own choice sits below the course list
    window.setTimeout(() => formRef.current?.querySelector<HTMLInputElement>(`[name="${target}"]`)?.focus(), 60);
  }

  function showStep(n: 1 | 2 | 3) {
    setStep(n);
    window.setTimeout(() => {
      const top = stepTopRef.current;
      if (!top) return;
      const y = top.getBoundingClientRect().top + window.scrollY - 96;
      if (Math.abs(window.scrollY - y) > 40) window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, 30);
  }

  function goNext() {
    if (step === 3) { formRef.current?.requestSubmit(); return; }
    const bad = checkStep(step);
    if (bad) { focusField(bad); return; }
    showStep((step + 1) as 2 | 3);
  }

  function goTo(n: 1 | 2 | 3) {
    if (n <= step) { showStep(n); return; }
    for (const k of [1, 2] as const) {
      if (k >= n) break;
      const bad = checkStep(k);
      if (bad) { showStep(k); focusField(bad); return; }
    }
    showStep(n);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 3) { goNext(); return; }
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

    if (firstInvalid) {
      showStep(stepOf(firstInvalid));
      focusField(firstInvalid);
      return;
    }
    if (receiptMissing || receiptNotReady) {
      receiptInputRef.current?.focus();
      return;
    }

    void save();
  }

  async function save() {
    let leaving = false;
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId, batchId, planId, ...values, receiptUrl: receipt.url, website: honeypot,
          campParts: isCamp ? campParts.join(",") : "",
          promoCode: promo?.code ?? "",
          firstMonth: firstOff > 0,
        }),
        signal: AbortSignal.timeout(20000),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && data.reference) {
        const c = getCourse(courseId);
        try {
          sessionStorage.setItem(DONE_KEY, JSON.stringify({
            reference: String(data.reference),
            studentName: values.studentName.trim().replace(/\s+/g, " "),
            courseName: c ? (isCamp ? `${c.name} (${campPartsLabel(campParts)})` : c.name) : "",
            whatsapp: values.whatsapp.trim(),
          }));
        } catch { /* storage blocked: the page shows a general message */ }
        leaving = true; // keep the button busy until the new page shows
        router.push("/enroll/success");
        return;
      }
      if (res.status === 422 && String(data.error).startsWith("promo_")) {
        setPromo(null);
        setPromoError("This promo code has expired, so the fee has changed.");
        setSubmitError("Your promo code has expired and was removed. If you have already paid the discounted fee, please message us on WhatsApp before submitting.");
        return;
      }
      if (res.status === 422 && data.error === "first_month_ended") {
        setFirstEnded(true);
        setSubmitError("The New Year offer has ended, so the first month is now the usual fee. If you have already paid the offer fee, please message us on WhatsApp before submitting.");
        return;
      }
      if (res.status === 422 && data.fields) {
        const f = data.fields as Record<string, string>;
        setErrors((e) => ({ ...e, ...f }));
        if (f.receipt) setReceipt((r) => ({ ...r, status: "error", message: f.receipt }));
        const first = ORDER.find((n) => f[n]);
        if (first) { showStep(stepOf(first)); focusField(first); }
        else receiptInputRef.current?.focus();
        return;
      }
      setSubmitError(res.status === 429
        ? "Too many attempts. Please wait a few minutes and try again."
        : "We couldn’t submit your registration right now. Please try again in a moment.");
    } catch {
      setSubmitError("Connection problem. Check your internet and try again.");
    } finally {
      if (!leaving) setSubmitting(false);
    }
  }

  /* ---------- Derived summary ---------- */
  const ebActive = !!pricing && pricing.isEarlyBird && pricing.savingsFromEarlyBird > 0;
  // Early Bird saving over the whole course (per month x months, or the one-time difference).
  const ebTotal = ebActive ? pricing!.savingsFromEarlyBird * (pricing!.planId === "monthly" ? pricing!.courseMonths : 1) : 0;
  const payLine = pricing
    ? firstOff
      ? `Then ${pricing.formattedActive} a month · ${formatPKR(pricing.courseTotal - firstOff)} in total`
      : pricing.planId === "monthly"
      ? `${pricing.courseMonths} monthly payments · ${formatPKR(pricing.courseTotal - (promo?.amount ?? 0) * pricing.courseMonths)} in total`
      : `One payment for the ${pricing.wholeLabel}`
    : "";

  const courses = useMemo(() => getAllCourses().filter((c) => c.id !== TEN_MONTHS_ID), []);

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

  const STEPS = [
    { n: 1 as const, label: "Course & time" },
    { n: 2 as const, label: "Student details" },
    { n: 3 as const, label: "Payment" },
  ];
  const nextLabel = step === 1 ? "Continue to student details" : step === 2 ? "Continue to payment" : "Confirm Registration";
  const check = <span className="er-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></svg></span>;

  /* What a step still needs, as the words on its button. "" = the step is complete and the button works. */
  const missing = (n: 1 | 2 | 3): string => {
    if (n === 3) return receipt.status === "done" ? "" : receipt.status === "uploading" ? "Uploading screenshot…" : receipt.hasFile ? "Upload it again" : "Upload the screenshot";
    const name = STEP_FIELDS[n].find((f) => validate(f));
    if (!name) return "";
    if (name === "courseId") return !isCamp ? "Choose a course" : campParts.length ? "Add one more course" : "Choose your courses";
    if (name === "batchId") return "Pick a class time";
    if (name === "paymentPlan") return "Choose a plan";
    return `${values[name].trim() ? "Check" : "Enter"} ${FIELD_NAMES[name]}`;
  };
  const waitLabel = missing(step);
  const waiting = !submitting && waitLabel !== "";
  /** A step opens from the numbers on top only when every step before it is complete. */
  const canOpen = (n: 1 | 2 | 3) => n <= step || ([1, 2] as const).every((k) => k >= n || !missing(k));

  /* The step's one button. On wide screens it is in the summary, always in view; on phones at the end of the form. */
  const nextButton = (id?: string) => (
    <button
      type="submit" form="enrollForm" className={`btn btn-lg ${step === 3 ? "btn-accent" : "btn-primary"} er-next${waiting ? " is-waiting" : ""}`} id={id}
      disabled={submitting || waiting} aria-busy={submitting}
    >
      {submitting
        ? <><span className="btn-spin" aria-hidden="true" /> Submitting…</>
        : waiting ? waitLabel : step === 3 ? <><svg className="btn-ico"><use href="#i-check" /></svg> Confirm Registration</> : <>{nextLabel} →</>}
    </button>
  );

  /* What still has to be chosen for the picked course. It opens right under that course's card. */
  const options = (
    <>
      {/* Winter Camp: which of its three courses. */}
      {isCamp ? <fieldset className={`er-group${errors.courseId ? " invalid" : ""}`} aria-describedby="courseId-err">
        <legend>Choose your camp courses</legend>
        <p className="er-hint">Pick <b>at least two</b>. All three is the full camp and the <b>best value</b>, with the Game Expo, an award and a printed certificate.</p>
        <div className="er-slots er-parts" id="campPartChoices">
          {CAMP_PARTS.map((p) => {
            const on = campParts.includes(p.id);
            return (
              <label className="er-slot" key={p.id}>
                <input type="checkbox" name="campPart" value={p.id} checked={on} onChange={() => toggleCampPart(p.id)} />
                <span className="er-slot-card">
                  <img className="er-part-logo" src={`/assets/tools/sm/${p.id}.webp`} width={96} height={96} alt="" decoding="async" />
                  <span className="er-slot-copy"><b>{p.name}</b></span>
                  <span className="er-part-fee"><strong>{formatPKR(less(campPartPrice(p.id, pricingNow)))}</strong>{applied || pricing?.isEarlyBird || (!pricing && campPartPrice(p.id, pricingNow) < p.regular) ? <s>{formatPKR(p.regular)}</s> : null}</span>
                  {check}
                </span>
              </label>
            );
          })}
          {/* AI is part of every camp course, so it is shown as included, not as a choice. */}
          <div className="er-slot-card er-part-ai">
            <img className="er-part-logo" src="/assets/tools/sm/ai.webp" width={200} height={200} alt="" decoding="async" />
            <span className="er-slot-copy"><b>Artificial Intelligence</b></span>
            <span className="er-part-fee"><strong>FREE</strong></span>
          </div>
        </div>
        <p className="er-parts-sum" aria-live="polite">
          {campParts.length === 0 ? "No course chosen yet." : campParts.length < CAMP_MIN_PARTS ? "1 chosen. Add one more course." : <><b>{campPartsLabel(campParts)}</b> · {promo ? <><s>{pricing?.formattedActive}</s> <b>{dueNow}</b> with {promo.code}</> : <b>{pricing?.formattedActive}</b>}</>}
        </p>
        {err("courseId")}
      </fieldset> : null}

      <fieldset className={`er-group${errors.batchId ? " invalid" : ""}`} aria-describedby="batchId-err">
        <legend id="batchLegend">{course.schedule.batches.length > 1 ? "Pick a class time" : "Class time"}</legend>
        <p className="er-hint">{isCamp && campParts.length && campParts.length < CAMP_PARTS.length ? <>Camp: <b>{CAMP_DATES_LABEL}</b></> : <>Classes on <b>{course.schedule.days}</b>{course.startsOn && !course.schedule.batches[0].startsOn ? <>, {course.lastClass ? "" : "from "}{course.startsOn}</> : null}</>} · Pakistan time</p>
        <div className="er-slots" id="batchChoices">
          {course.schedule.batches.map((b) => (
            <label className="er-slot" key={b.id}>
              <input
                type="radio" name="batchId" value={b.id} checked={batchId === b.id} required
                onChange={() => { setBatchId(b.id); setFieldError("batchId", ""); }}
              />
              <span className="er-slot-card">
                <span className={`slot-ico ${b.icon}`} aria-hidden="true" />
                <span className="er-slot-copy"><b>{shortTime(b.time)}</b><small>{b.startsOn ? `${b.days}, from ${b.startsOn}` : b.icon === "moon" ? "Evening class" : "Afternoon class"}</small></span>
                {check}
              </span>
            </label>
          ))}
        </div>
        {course.schedule.note ? <p className="er-hint er-note">{course.schedule.note}</p> : null}
        {err("batchId")}
      </fieldset>

      {/* Asked only when there really are two ways to pay. */}
      {course.pricing.monthly && course.pricing.onetime ? <fieldset className={`er-group${errors.paymentPlan ? " invalid" : ""}`} aria-describedby="paymentPlan-err">
        <legend>How would you like to pay?</legend>
        <div className="er-plans" id="planChoices">
          {(["monthly", "onetime"] as PlanId[]).map((pid) => {
            const p = getPlanPricing(courseId, pid, pricingNow);
            if (!p) return null;
            return (
              <label className="er-plan" key={pid}>
                <input
                  type="radio" name="paymentPlan" value={pid} checked={planId === pid} required
                  onChange={() => { setPlanId(pid); setFieldError("paymentPlan", ""); }}
                />
                <span className="er-plan-card">
                  {p.bundleSavings > 0 ? <span className="er-plan-best">Best value · save {formatPKR(less(p.bundleSavings) - firstOffOf(courseId))}</span> : null}
                  <b>{pid === "monthly" ? "Pay monthly" : "Pay once"}</b>
                  <span className="er-plan-price">
                    <strong>{formatPKR(less(p.activeAmount))}</strong><em>{p.periodLabel}</em>
                  </span>
                  {applied || (p.isEarlyBird && p.regularAmount > p.activeAmount) ? <s>{p.formattedRegular}</s> : null}
                  {pid === "monthly" && firstOffOf(courseId) ? <span className="fm-note">First month <b>{formatPKR(p.activeAmount - firstOffOf(courseId))}</b></span> : null}
                  <small>{pid === "monthly" ? `${p.courseMonths} payments · ${formatPKR(less(p.courseTotal) - firstOffOf(courseId))} total` : `Covers the ${p.wholeLabel}`}</small>
                  {check}
                </span>
              </label>
            );
          })}
        </div>
        {err("paymentPlan")}
      </fieldset> : null}
    </>
  );

  return (
    <>
      {/* ---------- Hero with the 3D Early Bird ticket ---------- */}
      {lock ? null : <section className="er-hero" aria-labelledby="enrollTitle">
        <div className="container er-hero-grid">
          <div className="er-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Enroll</span>
            </nav>
            <p className="er-kicker">Live online classes · Limited seats</p>
            <h1 id="enrollTitle">Reserve your child&apos;s <span>seat</span></h1>
            <p className="er-lead">Three quick steps: pick a course and class time, add the student&apos;s details, then pay with Easypaisa. We confirm the seat on WhatsApp.</p>
          </div>
          {now === null ? <div className="pk-wait" aria-hidden="true" /> : promoLive && offerPrice ? (
            <PromoTicket
              what={isCamp ? (campParts.length ? `Winter Camp: ${campPartsLabel(campParts)}` : "the full Winter Camp") : course.shortName}
              note={isCamp ? "Off the whole camp fee." : "Off the full course."} was={offerPrice.formattedActive}
              now={formatPKR(offerPrice.activeAmount - promoDiscount(PUBLIC_PROMO, offerPrice))}
              applied={!!applied} busy={promoBusy} error={step < 3 ? promoError : ""}
              onApply={() => void claimPromo()} onEnd={() => setPromoEnded(true)}
            />
          ) : ebActive ? (
            <EbTicket saving={pricing!.savingsFromEarlyBird} perMonth={pricing!.planId === "monthly"} total={ebTotal} whole={isCamp && campParts.length < CAMP_PARTS.length ? `${campParts.length} camp course${campParts.length === 1 ? "" : "s"}` : course.wholeLabel ?? `full ${course.shortName} course`} deadlineDate={pricing!.deadlineDate} deadlineLabel={pricing!.deadlineLabel} />
          ) : null}
        </div>
      </section>}

      <section className="er-main" id="enroll" aria-label="Registration form">
        <div className="container er-grid">
          {/* ---------- Form card ---------- */}
          <div className="er-card" ref={stepTopRef}>
            <ol className="er-progress" aria-label="Registration steps">
              {STEPS.map((s) => (
                <li key={s.n} className={step === s.n ? "is-current" : step > s.n ? "is-done" : ""}>
                  <button type="button" onClick={() => goTo(s.n)} disabled={!canOpen(s.n)} aria-current={step === s.n ? "step" : undefined}>
                    <span className="er-num">{step > s.n ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" /></svg> : s.n}</span>
                    <span className="er-step-label"><small>Step {s.n}</small>{s.label}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="er-bar" aria-hidden="true"><i style={{ width: `${((step - 1) / 2) * 100}%` }} /></div>

            <form id="enrollForm" ref={formRef} noValidate onSubmit={onSubmit}>
              {/* ===== Step 1: course, time, plan ===== */}
              <div className="er-step" hidden={step !== 1}>
                {lock ? (
                  <div className="er-locked">
                    <p className="er-locked-tag">Premium · 10-month program</p>
                    <b>Certified Game Developer: Scratch + Roblox</b>
                    <small>{course.ageGroup} · {course.duration} · starts {course.startsOn}</small>
                  </div>
                ) : <fieldset className={`er-group${errors.courseId && !isCamp ? " invalid" : ""}`} aria-describedby="courseId-err">
                  <legend>{onlyPicked ? "Your course" : "Choose a course"}</legend>
                  <div className="er-courses" id="courseChoices">
                    {courses.filter((c) => !onlyPicked || c.id === courseId).map((c, i) => {
                      const from = getPlanPricing(c.id, c.pricing.monthly ? "monthly" : "onetime", pricingNow);
                      return (
                        <Fragment key={c.id}>
                        <label className={`er-course${c.id === CAMP_ID ? " is-wide" : ""}`}>
                          <input type="radio" name="courseId" value={c.id} checked={courseId === c.id} onChange={() => onCourseChange(c.id)} required />
                          <span className="er-course-card">
                            <span className="er-course-img">
                              <img src={COURSE_THUMBS[c.id]} alt="" width={700} height={438} loading={i ? "lazy" : "eager"} decoding="async" />
                              {SEATS_LEFT[c.id] ? <SeatsSticker course={c.id} className="er-seats" /> : null}
                            </span>
                            <span className="er-course-body">
                              <i className="er-kind">{courseKind(c.id)}</i>
                              <b>{c.name}</b>
                              <small>{c.id === CAMP_ID ? `${c.ageGroup} · ${c.startsOn} · any 2 or all 3 courses` : `${c.ageGroup} · ${c.duration} · ${c.schedule.shortDays}`}</small>
                              {c.id === CAMP_ID ? (
                                <span className="er-course-price"><strong>From {formatPKR(less(campFromPrice(pricingNow)))}</strong><em>/ course</em></span>
                              ) : from && applied ? (
                                <span className="er-course-price"><strong>{formatPKR(less(from.activeAmount))}</strong><s>{from.formattedRegular}</s><em>{from.periodLabel}</em></span>
                              ) : from ? (
                                <span className="er-course-price">
                                  <strong>{from.formattedActive}</strong><em>{from.periodLabel}</em>
                                  {from.isEarlyBird ? <s>{from.formattedRegular}</s> : null}
                                </span>
                              ) : null}
                              {from && firstOffOf(c.id) ? <span className="fm-note">First month <b>{formatPKR(from.activeAmount - firstOffOf(c.id))}</b></span> : null}
                              {applied ? <span className="er-course-off">{applied.percent}% off with promo code {applied.code}</span> : null}
                            </span>
                            {check}
                          </span>
                        </label>
                        {courseId === c.id ? <div className={`er-options${c.id === CAMP_ID ? " is-mid" : !onlyPicked && i % 2 === 0 ? " is-right" : ""}`} ref={optionsRef}>{options}</div> : null}
                        </Fragment>
                      );
                    })}
                  </div>
                  {onlyPicked ? <button type="button" className="er-change" onClick={() => setOnlyPicked(false)}>Change course</button> : null}
                  {isCamp ? null : err("courseId")}
                </fieldset>}

                {lock ? options : null}
              </div>

              {/* ===== Step 2: student & parent ===== */}
              <div className="er-step" hidden={step !== 2}>
                <h2 className="er-step-title">Who is joining?</h2>
                <p className="er-hint">We use these details for the class group and your seat confirmation.</p>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="studentName">Student name</label>
                    <input {...textProps("studentName")} type="text" autoComplete="off" placeholder="Enter student&apos;s name" required minLength={2} maxLength={60} />
                    <small className="er-field-hint">This name will appear on the course certificate.</small>
                    {err("studentName")}
                  </div>
                  <div className="field field-age">
                    <label htmlFor="studentAge">Age</label>
                    <input
                      {...textProps("studentAge")} type="number" inputMode="numeric" required
                      min={course.enrollment.minAge} max={course.enrollment.maxAge} placeholder={course.enrollment.agePlaceholder}
                    />
                    {err("studentAge")}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="parentName">Father&apos;s name</label>
                  <input {...textProps("parentName")} type="text" autoComplete="name" placeholder="Enter father&apos;s name" required maxLength={60} />
                  {err("parentName")}
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="whatsapp">WhatsApp number</label>
                    <input {...textProps("whatsapp")} type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 0300 1234567" required maxLength={20} />
                    {err("whatsapp")}
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email address</label>
                    <input {...textProps("email")} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
                    {err("email")}
                  </div>
                </div>
              </div>

              {/* ===== Step 3: Easypaisa + screenshot ===== */}
              <div className="er-step" hidden={step !== 3}>
                {promoOpen ? (
                  <div className={`er-promo${promo ? " is-on" : ""}`}>
                    {promo ? (
                      <>
                        <p role="status"><b>{promo.code}</b> applied: {promo.percent}% off {isCamp ? "your camp fee" : "the full course"}</p>
                        <button type="button" className="er-promo-x" onClick={() => { setPromo(null); setPromoInput(""); }}>Remove</button>
                      </>
                    ) : (
                      <>
                        <label htmlFor="promoCode">Have a promo code?</label>
                        <div className="er-promo-row">
                          <input
                            id="promoCode" type="text" value={promoInput} maxLength={30} placeholder="Enter code"
                            autoComplete="off" autoCapitalize="characters" spellCheck={false}
                            aria-invalid={promoError ? true : undefined} aria-describedby="promoCode-err"
                            onChange={(ev) => { setPromoInput(ev.target.value); setPromoError(""); }}
                            onKeyDown={(ev) => { if (ev.key === "Enter") { ev.preventDefault(); void applyPromo(); } }}
                          />
                          <button type="button" className="btn btn-primary" onClick={() => void applyPromo()} disabled={promoBusy}>{promoBusy ? "Checking…" : "Apply"}</button>
                        </div>
                        <p className="err" id="promoCode-err" aria-live="polite">{promoError}</p>
                      </>
                    )}
                  </div>
                ) : null}

                <section className="er-pay" aria-labelledby="easypaisaHeading">
                  <div className="er-pay-brand">
                    <img src="/images/brand/easypaisa.svg" alt="easypaisa" width="124" height="29" loading="lazy" />
                    <span>Pay by mobile wallet</span>
                  </div>
                  <div className="er-pay-due">
                    <div>
                      <h2 id="easypaisaHeading">Amount due now</h2>
                      <p className="er-pay-amount">{dueNow}{(promo || firstOff) && pricing ? <s>{pricing.formattedActive}</s> : null}</p>
                      <p className="er-pay-for">
                        {pricing?.planId === "monthly"
                          ? `Month 1 of ${pricing.courseMonths} · Monthly plan`
                          : pricing ? `${pricing.wholeLabel[0].toUpperCase()}${pricing.wholeLabel.slice(1)} · One-time payment` : ""}
                      </p>
                    </div>
                    {pricing?.isEarlyBird && <span className="er-pay-eb">Early Bird price applied</span>}
                    {firstOff ? <span className="er-pay-eb">New Year offer applied</span> : null}
                  </div>
                  <div className="er-pay-acc">
                    <div><span>Account title</span><b id="easypaisaTitle">{EASYPAISA.title}</b></div>
                    <div className="er-pay-num">
                      <span>Account number</span>
                      <b id="easypaisaNumber">{EASYPAISA.accountNumber}</b>
                      <button
                        type="button" className="er-copy" id="copyEasypaisaNumber"
                        onClick={() => {
                          copyText(EASYPAISA.accountNumber || "").then(() => setEpCopyLabel("Copied!"), () => setEpCopyLabel("Copy failed"));
                          window.setTimeout(() => setEpCopyLabel("Copy number"), 2000);
                        }}
                      >
                        <svg className="btn-ico"><use href="#i-copy" /></svg> {epCopyLabel}
                      </button>
                    </div>
                  </div>
                  <ol className="er-pay-steps">
                    <li>Open the Easypaisa app.</li>
                    <li>Transfer <b>{pricing ? dueNow : "the fee"}</b> to the payment number provided above.</li>
                    <li>Take a screenshot of your successful transaction.</li>
                    <li>Upload the payment receipt below to confirm your enrollment.</li>
                  </ol>
                </section>

                <div className="field receipt-field">
                  <label htmlFor="paymentReceipt">Payment screenshot <span>(required)</span></label>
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
              </div>

              {submitError ? (
                <div className="submit-error" role="alert"><p>{submitError}</p></div>
              ) : null}

              <div className="er-nav">
                {step > 1 ? (
                  <button type="button" className="er-back" onClick={() => showStep((step - 1) as 1 | 2)}>← Back</button>
                ) : <span />}
                {nextButton("enrollSubmit")}
              </div>
              {step === 3 ? <p className="form-foot">Your details go securely to The Safya Academy. After checking the payment, we send your seat confirmation on WhatsApp.</p> : null}
            </form>
          </div>

          {/* ---------- Receipt-style summary (sticky on desktop) ---------- */}
          <aside className="er-receipt" id="summaryCard" aria-live="polite" aria-label="Your registration summary">
            <div className="er-receipt-head">
              <img src={COURSE_THUMBS[course.id]} alt="" width={700} height={438} />
              <div>
                <small>Your registration</small>
                <b id="sumCourse">{course.name}</b>
                <span>{isCamp && campParts.length ? `${campPartsLabel(campParts)} · Live online` : `${course.duration} · Live online`}</span>
              </div>
            </div>
            <dl className="er-receipt-rows">
              <div><dt>Class time</dt><dd id="sumBatch">{batch ? `${isCamp && campParts.length ? CAMP_DATES_LABEL : batch.shortDays} · ${shortTime(batch.time)}` : <em>Not chosen yet</em>}</dd></div>
              <div><dt>Plan</dt><dd id="sumPlan">{pricing?.planName ?? "One-Time Payment"}</dd></div>
              {values.studentName.trim() ? <div><dt>Student</dt><dd>{values.studentName.trim()}</dd></div> : null}
            </dl>
            <div className="er-receipt-math">
              {ebActive ? (
                <>
                  <div><span>Regular fee</span><s>{pricing!.formattedRegular}</s></div>
                  <div className="er-receipt-eb"><span>Early Bird discount</span><b>− {formatPKR(pricing!.savingsFromEarlyBird)}</b></div>
                </>
              ) : null}
              {promo && pricing ? (
                <>
                  {!ebActive ? <div><span>Fee</span><span>{pricing.formattedActive}</span></div> : null}
                  <div className="er-receipt-eb"><span>{promo.code} · {promo.percent}% off</span><b>− {formatPKR(promo.amount)}</b></div>
                </>
              ) : null}
              {firstOff && pricing ? (
                <>
                  <div><span>Monthly fee</span><span>{pricing.formattedActive}</span></div>
                  <div className="er-receipt-eb"><span>New Year offer, first month</span><b>− {formatPKR(firstOff)}</b></div>
                </>
              ) : null}
              {isCamp && pricing ? <div className="er-receipt-eb"><span>Artificial Intelligence</span><b>FREE</b></div> : null}
              <div className="er-receipt-total">
                <span>You pay</span>
                <strong id="sumFee">{dueNow}</strong>
              </div>
              {pricing ? <small className="er-receipt-per">{pricing.planId === "monthly" && !firstOff ? `${pricing.periodLabel} · ` : ""}{payLine}</small> : null}
            </div>
            {nextButton()}
          </aside>
        </div>
      </section>

      {/* ---------- Phone: price + next step always in reach ---------- */}
      <div className={`er-mbar${barOn ? " is-on" : ""}`} role="region" aria-label="Fee and next step">
        <div className="er-mbar-price">
          <small>{ebActive ? <s>{pricing!.formattedRegular}</s> : "You pay"}</small>
          <b>{dueNow}<em>{firstOff ? " 1st month" : pricing?.planId === "monthly" ? " /mo" : ""}</em></b>
        </div>
        <button type="button" className={`btn ${step === 3 ? "btn-accent" : "btn-primary"}${waiting ? " is-waiting" : ""}`} onClick={goNext} disabled={submitting || waiting}>
          {submitting ? "Submitting…" : waiting ? waitLabel : step === 3 ? "Confirm" : "Continue →"}
        </button>
      </div>
    </>
  );
}
