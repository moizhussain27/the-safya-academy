/**
 * THE SAFYA ACADEMY — CENTRALIZED COURSE CATALOG & PRICING ENGINE
 * ------------------------------------------------------------------
 * Single source of truth for all courses, schedules, batches, and
 * Early Bird pricing rules (evaluated strictly in Asia/Karachi timezone).
 * Ported 1:1 from the original js/courses.js.
 */

export const TIMEZONE = "Asia/Karachi";
export const EARLY_BIRD_DEADLINE = "2026-12-19"; // Inclusive: valid through 19 Dec 2026 23:59:59 PKT
export const EARLY_BIRD_LABEL = "19 December 2026";
export const SCRATCH_BATCH_START_LABEL = "19 December 2026"; // first class of the new Scratch batch

/** Seats still open in the current intake. Update these as seats fill. */
export const SEATS_LEFT: Record<string, number> = { scratch: 3, "computer-basics": 5 };

export type PlanId = "monthly" | "onetime";

export interface Batch {
  id: string;
  label: string;
  time: string;
  days: string;
  shortDays: string;
  icon: "sun" | "moon";
}

export interface Plan {
  id: PlanId;
  name: string;
  shortName: string;
  regular: number;
  earlyBird: number;
  periodLabel: string;
  description: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  duration: string;
  durationMonths: number;
  format: string;
  classDuration: string;
  classesPerWeek: number;
  ageGroup: string;
  pagePath: string;
  schedule: {
    days: string;
    shortDays: string;
    activeDayIndices: number[];
    batchFieldLabel: string;
    batches: Batch[];
  };
  enrollment: {
    minAge: number;
    maxAge: number;
    agePlaceholder: string;
    ageError: string;
    parentAlwaysRequired: boolean;
    parentRequiredUnderAge: number;
  };
  pricing: Record<PlanId, Plan>;
  highlights: string[];
}

export const COURSES: Record<string, Course> = {
  scratch: {
    id: "scratch",
    code: "COURSE 01",
    name: "Scratch Programming",
    shortName: "Scratch Programming",
    category: "Programming & Logic",
    tagline: "Turn screen time into creative time by building games, animations & interactive projects.",
    duration: "4 Months",
    durationMonths: 4,
    format: "Live Online Classes",
    classDuration: "1 Hour",
    classesPerWeek: 2,
    ageGroup: "7–15 Years",
    pagePath: "/courses/scratch",
    schedule: {
      days: "Saturday & Sunday",
      shortDays: "Sat & Sun",
      activeDayIndices: [5, 6], // Mon=0 ... Sun=6
      batchFieldLabel: "Preferred Time Slot",
      batches: [
        { id: "afternoon", label: "Afternoon Batch", time: "3:00 PM – 4:00 PM", days: "Saturday & Sunday", shortDays: "Sat & Sun", icon: "sun" },
        { id: "evening", label: "Evening Batch", time: "8:00 PM – 9:00 PM", days: "Saturday & Sunday", shortDays: "Sat & Sun", icon: "moon" },
      ],
    },
    enrollment: {
      minAge: 7,
      maxAge: 15,
      agePlaceholder: "Enter student's age",
      ageError: "Scratch Programming is designed for ages 7–15.",
      parentAlwaysRequired: true,
      parentRequiredUnderAge: 16,
    },
    pricing: {
      monthly: { id: "monthly", name: "Monthly Plan", shortName: "Monthly", regular: 5000, earlyBird: 4200, periodLabel: "/ month", description: "Pay month by month across the 4-month course" },
      onetime: { id: "onetime", name: "One-Time Payment Plan", shortName: "One-Time", regular: 15000, earlyBird: 10000, periodLabel: "/ 4 months", description: "Complete 4-month course paid upfront" },
    },
    highlights: [
      "Scratch visual block programming",
      "Interactive game development",
      "Animated stories & characters",
      "Logical thinking & problem-solving",
    ],
  },

  "computer-basics": {
    id: "computer-basics",
    code: "COURSE 02",
    name: "Computer Basics",
    shortName: "Computer Basics",
    category: "Practical Digital Skills",
    tagline: "Master essential everyday computer skills — fast English typing, MS Word, MS Excel & Canva design.",
    duration: "2 Months",
    durationMonths: 2,
    format: "Live Online Classes",
    classDuration: "1 Hour",
    classesPerWeek: 2,
    ageGroup: "Beginners & Students (Ages 7+)",
    pagePath: "/courses/computer-basics",
    schedule: {
      days: "Tuesday & Thursday",
      shortDays: "Tue & Thu",
      activeDayIndices: [1, 3],
      batchFieldLabel: "Preferred Time Slot",
      batches: [
        { id: "batch-1", label: "Afternoon", time: "3:00 PM – 4:00 PM", days: "Tuesday & Thursday", shortDays: "Tue & Thu", icon: "sun" },
        { id: "batch-2", label: "Evening", time: "8:00 PM – 9:00 PM", days: "Tuesday & Thursday", shortDays: "Tue & Thu", icon: "moon" },
      ],
    },
    enrollment: {
      minAge: 7,
      maxAge: 15,
      agePlaceholder: "Enter student's age",
      ageError: "Computer Basics is designed for ages 7–15.",
      parentAlwaysRequired: true,
      parentRequiredUnderAge: 16,
    },
    pricing: {
      monthly: { id: "monthly", name: "Monthly Plan", shortName: "Monthly", regular: 3500, earlyBird: 3000, periodLabel: "/ month", description: "Pay month by month across the 2-month course" },
      onetime: { id: "onetime", name: "One-Time Payment Plan", shortName: "One-Time", regular: 6000, earlyBird: 5500, periodLabel: "/ 2 months", description: "Complete 2-month package paid upfront" },
    },
    highlights: [
      "English typing speed & accuracy",
      "Microsoft Word document creation",
      "Microsoft Excel spreadsheets & formulas",
      "Canva graphic design & creative projects",
    ],
  },
};

export const COURSE_ORDER = ["scratch", "computer-basics"];

/** YYYY-MM-DD in Asia/Karachi for the given Date. */
export function getKarachiDateString(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const map: Record<string, string> = {};
  for (const p of parts) map[p.type] = p.value;
  return `${map.year}-${map.month}-${map.day}`;
}

/** Human-readable timestamp in Asia/Karachi. */
export function getKarachiTimestamp(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIMEZONE, day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: true,
  }).format(now) + " PKT";
}

export function isEarlyBirdActive(now: Date = new Date()): boolean {
  return getKarachiDateString(now) <= EARLY_BIRD_DEADLINE;
}

export function getEarlyBirdDaysRemaining(now: Date = new Date()): number {
  const todayStr = getKarachiDateString(now);
  if (todayStr > EARLY_BIRD_DEADLINE) return 0;
  const t1 = Date.parse(todayStr + "T00:00:00Z");
  const t2 = Date.parse(EARLY_BIRD_DEADLINE + "T00:00:00Z");
  return Math.round((t2 - t1) / 86400000);
}

export function formatPKR(amount: number): string {
  return "Rs. " + Number(amount).toLocaleString("en-PK");
}

export function getCourse(courseId: string): Course | null {
  return COURSES[courseId] || null;
}

export function getAllCourses(): Course[] {
  return COURSE_ORDER.map((id) => COURSES[id]);
}

export function getBatch(courseId: string, batchId: string): Batch | null {
  const course = getCourse(courseId);
  if (!course) return null;
  return course.schedule.batches.find((b) => b.id === batchId || b.time === batchId || b.label === batchId) || null;
}

export interface PlanPricing {
  courseId: string;
  planId: PlanId;
  planName: string;
  shortName: string;
  periodLabel: string;
  description: string;
  isEarlyBird: boolean;
  pricingTier: "Early Bird" | "Regular";
  regularAmount: number;
  earlyBirdAmount: number;
  activeAmount: number;
  savingsFromEarlyBird: number;
  bundleSavings: number;
  /** What the whole course costs on this plan (monthly fee x months, or the one-time fee). */
  courseTotal: number;
  courseMonths: number;
  formattedActive: string;
  formattedRegular: string;
  formattedEarlyBird: string;
  deadlineDate: string;
  deadlineLabel: string;
  timezone: string;
}

/** Resolves the authoritative price for a course + plan at a given instant. */
export function getPlanPricing(courseId: string, planId: string, now: Date = new Date()): PlanPricing | null {
  const course = getCourse(courseId);
  if (!course) return null;
  const normalizedPlan = String(planId || "").toLowerCase().replace(/[^a-z]/g, "") as PlanId;
  const plan = course.pricing[normalizedPlan];
  if (!plan) return null;

  const earlyBird = isEarlyBirdActive(now);
  const activeAmount = earlyBird ? plan.earlyBird : plan.regular;
  const savingsFromEarlyBird = earlyBird ? plan.regular - plan.earlyBird : 0;
  const monthlyActive = earlyBird ? course.pricing.monthly.earlyBird : course.pricing.monthly.regular;
  const bundleSavings = plan.id === "onetime" ? monthlyActive * course.durationMonths - activeAmount : 0;

  return {
    courseId: course.id,
    planId: plan.id,
    planName: plan.name,
    shortName: plan.shortName,
    periodLabel: plan.periodLabel,
    description: plan.description,
    isEarlyBird: earlyBird,
    pricingTier: earlyBird ? "Early Bird" : "Regular",
    regularAmount: plan.regular,
    earlyBirdAmount: plan.earlyBird,
    activeAmount,
    savingsFromEarlyBird,
    bundleSavings,
    courseTotal: plan.id === "monthly" ? activeAmount * course.durationMonths : activeAmount,
    courseMonths: course.durationMonths,
    formattedActive: formatPKR(activeAmount),
    formattedRegular: formatPKR(plan.regular),
    formattedEarlyBird: formatPKR(plan.earlyBird),
    deadlineDate: EARLY_BIRD_DEADLINE,
    deadlineLabel: EARLY_BIRD_LABEL,
    timezone: TIMEZONE,
  };
}
