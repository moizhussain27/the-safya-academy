/* Registration rules shared by the enroll form (browser) and the
   /api/register endpoint (server), so both check exactly the same things. */
import { SAFYA_CONFIG } from "./config";
import { CAMP_ID, CAMP_MIN_PARTS, getBatch, getCourse, getPlanPricing, isRegistrationClosed, parseCampParts } from "./courses";

export const NAME_RE = /^[\p{L}][\p{L}\s.'-]{1,59}$/u;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type TextField = "studentName" | "studentAge" | "parentName" | "whatsapp" | "email";
export type ChoiceField = "courseId" | "batchId" | "paymentPlan";
export type FieldName = TextField | ChoiceField;
export const FIELD_ORDER: FieldName[] = ["courseId", "batchId", "paymentPlan", "studentName", "studentAge", "parentName", "whatsapp", "email"];

export type RegistrationInput = {
  courseId: string;
  batchId: string;
  planId: string;
  studentName: string;
  studentAge: string;
  parentName: string;
  whatsapp: string;
  email: string;
  /** Winter Camp only: the chosen camp courses, as "scratch,python". */
  campParts?: string;
};

/** Error message for one field, or "" when it is valid. */
export function fieldError(name: FieldName, v: RegistrationInput): string {
  const c = getCourse(v.courseId);
  switch (name) {
    case "courseId":
      if (!c) return "Please select a course.";
      if (isRegistrationClosed(v.courseId)) return "Registration for this camp has closed. Please choose another course.";
      if (v.courseId === CAMP_ID && parseCampParts(v.campParts).length < CAMP_MIN_PARTS) return "Please choose at least two camp courses.";
      return "";
    case "batchId": return getBatch(v.courseId, v.batchId) ? "" : "Please select your preferred class time.";
    case "paymentPlan": return getPlanPricing(v.courseId, v.planId) ? "" : "Please choose a payment plan.";
    case "studentName": {
      const s = v.studentName.trim();
      if (!s) return "Please enter the student’s name.";
      if (!NAME_RE.test(s)) return "Please enter a valid name (letters only).";
      return "";
    }
    case "studentAge": {
      const s = v.studentAge.trim();
      if (!s) return "Please enter the student’s age.";
      if (!/^\d{1,2}$/.test(s)) return "Please enter the age as a number.";
      const n = parseInt(s, 10);
      if (c && (n < c.enrollment.minAge || n > c.enrollment.maxAge)) return c.enrollment.ageError;
      return "";
    }
    case "parentName": {
      const s = v.parentName.trim();
      if (!s) {
        if (!c) return "Please enter the father’s name.";
        const n = parseInt(v.studentAge.trim(), 10);
        const req = c.enrollment.parentAlwaysRequired || (!isNaN(n) && n < c.enrollment.parentRequiredUnderAge);
        return req ? "Please enter the father’s name." : "";
      }
      if (!NAME_RE.test(s)) return "Please enter a valid name (letters only).";
      return "";
    }
    case "whatsapp": {
      const clean = v.whatsapp.replace(/[\s\-().]/g, "");
      if (!clean) return "Please enter a WhatsApp number.";
      if (!/^\+?\d{10,15}$/.test(clean)) return "Please enter a valid WhatsApp number (e.g. 0300 1234567).";
      return "";
    }
    case "email": {
      const s = v.email.trim();
      if (!s) return "Please enter an email address.";
      if (s.length > 254 || !EMAIL_RE.test(s)) return "Please enter a valid email address.";
      return "";
    }
  }
}

/** Only receipts uploaded to this academy's own Cloudinary account are accepted. */
export function isValidReceiptUrl(url: string): boolean {
  try {
    const u = new URL(url);
    const cloud = SAFYA_CONFIG.cloudinary.cloudName;
    return u.protocol === "https:" && u.hostname === "res.cloudinary.com" && u.pathname.startsWith(`/${cloud}/image/upload/`);
  } catch {
    return false;
  }
}
