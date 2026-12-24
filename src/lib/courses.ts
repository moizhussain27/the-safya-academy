/**
 * THE SAFYA ACADEMY — CENTRALIZED COURSE CATALOG & PRICING ENGINE
 * ------------------------------------------------------------------
 * Single source of truth for all courses, schedules, batches, and
 * Early Bird pricing rules (evaluated strictly in Asia/Karachi timezone).
 * Ported 1:1 from the original js/courses.js.
 */

export const TIMEZONE = "Asia/Karachi";
export const EARLY_BIRD_DEADLINE = "2026-12-20"; // Inclusive: valid through 20 Dec 2026 23:59:59 PKT
export const EARLY_BIRD_LABEL = "20 December 2026";
export const SCRATCH_BATCH_START_LABEL = "26 December 2026"; // first class of the new Scratch batch
/** Where to enroll: the 10-month plan has its own premium page. */
export const enrollHref = (id: string) => (id === "certified-game-developer" ? "/enroll/certified-game-developer" : `/enroll?course=${id}`);
export const TEN_MONTHS_START_LABEL = "9 January 2027"; // first class of the 10-month plan

/** Seats still open in the current intake. Update these as seats fill. */
export const SEATS_LEFT: Record<string, number> = { scratch: 3, "computer-basics": 5 };

/* Winter Camp 2026: seven days in a row, Monday to Sunday, 28 December to 3 January. */
export const CAMP_EARLY_BIRD_DEADLINE = "2026-12-25";
export const CAMP_EARLY_BIRD_LABEL = "25 December 2026";
export const CAMP_DATES_LABEL = "28 December – 3 January";
const CAMP_LAST_CLASS = "2027-01-03";
const CAMP_REGISTRATION_CLOSES = "2026-12-27"; // the day before the first class
export const CAMP_ID = "game-dev-camp";

/* The camp is sold course by course. A parent picks at least two of the three; all three is the full camp,
   and only the full camp ends with the Game Expo, an award and a certificate. Fees follow the days:
   2 + 2 + 3 days. Together they come to the full-camp fee, so there is one set of numbers only. */
export type CampPartId = "scratch" | "python" | "roblox";
export interface CampPart {
  id: CampPartId;
  name: string;
  days: string;
  dates: string;
  shortDates: string;
  dayCount: number;
  hours: number;
  regular: number;
  earlyBird: number;
}
export const CAMP_PARTS: CampPart[] = [
  { id: "scratch", name: "Scratch", days: "Days 1 and 2", dates: "28–29 December", shortDates: "28–29 Dec", dayCount: 2, hours: 4, regular: 3500, earlyBird: 2500 },
  { id: "python", name: "Python", days: "Days 3 and 4", dates: "30–31 December", shortDates: "30–31 Dec", dayCount: 2, hours: 4, regular: 3500, earlyBird: 2500 },
  { id: "roblox", name: "Roblox", days: "Days 5 to 7", dates: "1–3 January", shortDates: "1–3 Jan", dayCount: 3, hours: 6, regular: 5000, earlyBird: 3500 },
];
export const CAMP_MIN_PARTS = 2;
const campSum = (k: "regular" | "earlyBird", ids?: CampPartId[]) => CAMP_PARTS.filter((p) => !ids || ids.includes(p.id)).reduce((n, p) => n + p[k], 0);

/** The chosen camp courses, in camp order, from a "scratch,python" string or a list. Unknown names are dropped. */
export function parseCampParts(v: unknown): CampPartId[] {
  const list = Array.isArray(v) ? v : typeof v === "string" ? v.split(",") : [];
  const asked = new Set(list.map((x) => String(x).trim().toLowerCase()));
  return CAMP_PARTS.filter((p) => asked.has(p.id)).map((p) => p.id);
}

/** "Scratch + Python", or "Full camp: Scratch + Python + Roblox". */
export function campPartsLabel(ids: CampPartId[]): string {
  const names = CAMP_PARTS.filter((p) => ids.includes(p.id)).map((p) => p.name).join(" + ");
  return ids.length === CAMP_PARTS.length ? `Full camp: ${names}` : names;
}

/** The chosen camp days in words: "28 December to 31 December", or "28–29 December and 1–3 January" with a gap. */
export function campSpan(ids: CampPartId[]): string {
  const p = CAMP_PARTS.filter((x) => ids.includes(x.id));
  if (!p.length) return CAMP_DATES_LABEL;
  const gap = p.length === 2 && !ids.includes("python");
  return gap ? p.map((x) => x.dates).join(" and ") : `${p[0].dates.replace(/–\d+/, "")} to ${p[p.length - 1].dates.replace(/\d+–/, "")}`;
}

/** Class dates of the chosen camp courses: "28–29 Dec, 1–3 Jan". */
export function campPartsDates(ids: CampPartId[]): string {
  return ids.length === CAMP_PARTS.length ? CAMP_DATES_LABEL : CAMP_PARTS.filter((p) => ids.includes(p.id)).map((p) => p.shortDates).join(", ");
}

/* Roblox Game Development and Young AI Creators: first classes after the camp. */
export const NEW_COURSES_START_LABEL = "11 January 2027";
const NEW_COURSES_EARLY_BIRD_DEADLINE = "2027-01-08";
export const NEW_COURSES_EARLY_BIRD_LABEL = "8 January 2027";
/** Python Programming: Tuesday and Thursday, so its first class is the day after the others. */
export const PYTHON_START_LABEL = "12 January 2027";

/** Both courses of the 10-month roadmap, taken together: Scratch, then Roblox Game Development. */
export const TEN_MONTHS_FEE = 55000;
export const TEN_MONTHS_ID = "certified-game-developer";

export type PlanId = "monthly" | "onetime";

export interface Batch {
  id: string;
  label: string;
  time: string;
  days: string;
  shortDays: string;
  icon: "sun" | "moon";
  /** First class of this batch, when a course has batches on different days. */
  startsOn?: string;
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
  /** How to say "the whole thing" when it is not counted in months. Camps only. */
  wholeLabel?: string;
  /** Own Early Bird deadline (YYYY-MM-DD, inclusive). Falls back to EARLY_BIRD_DEADLINE. */
  earlyBirdDeadline?: string;
  earlyBirdLabel?: string;
  /** First class, or the camp dates, for the enrollment form. */
  startsOn?: string;
  /** Last day a new student can still start with the class (YYYY-MM-DD): the first class of the last batch.
      The site stops suggesting the course after it. Without one, the course has no fixed start date. */
  joinBy?: string;
  /** Last class of a camp (YYYY-MM-DD). */
  lastClass?: string;
  /** Last day to register (YYYY-MM-DD). */
  registrationCloses?: string;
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
    /** One extra line under the class times on the enrollment form. */
    note?: string;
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
  /** A course may offer one plan only: the camp and the 10-month plan are paid once. */
  pricing: { monthly?: Plan; onetime?: Plan };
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
    startsOn: SCRATCH_BATCH_START_LABEL,
    joinBy: "2026-12-26",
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
      // The Early Bird offer (Rs. 4,200 a month / Rs. 10,000 once) ended on 20 December 2026.
      // Setting it equal to the regular fee means no page can show it, even before the date check runs.
      monthly: { id: "monthly", name: "Monthly Plan", shortName: "Monthly", regular: 5000, earlyBird: 5000, periodLabel: "/ month", description: "Pay month by month across the 4-month course" },
      onetime: { id: "onetime", name: "One-Time Payment Plan", shortName: "One-Time", regular: 15000, earlyBird: 15000, periodLabel: "/ 4 months", description: "Complete 4-month course paid upfront" },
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
    startsOn: SCRATCH_BATCH_START_LABEL,
    joinBy: "2026-12-26",
    format: "Live Online Classes",
    classDuration: "1.5 Hours",
    classesPerWeek: 2,
    ageGroup: "Beginners & Students (Ages 7+)",
    pagePath: "/courses/computer-basics",
    schedule: {
      days: "Saturday & Sunday",
      shortDays: "Sat & Sun",
      activeDayIndices: [5, 6],
      batchFieldLabel: "Preferred Time Slot",
      batches: [
        { id: "morning", label: "Morning", time: "11:30 AM – 1:00 PM", days: "Saturday & Sunday", shortDays: "Sat & Sun", icon: "sun" },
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
      monthly: { id: "monthly", name: "Monthly Plan", shortName: "Monthly", regular: 3000, earlyBird: 3000, periodLabel: "/ month", description: "Pay month by month across the 2-month course" },
      onetime: { id: "onetime", name: "One-Time Payment Plan", shortName: "One-Time", regular: 6000, earlyBird: 6000, periodLabel: "/ 2 months", description: "Complete 2-month package paid upfront" },
    },
    highlights: [
      "English typing speed & accuracy",
      "Microsoft Word document creation",
      "Microsoft Excel spreadsheets & formulas",
      "Canva graphic design & creative projects",
    ],
  },

  "game-dev-camp": {
    id: "game-dev-camp",
    code: "WINTER CAMP",
    name: "Game Dev Camp",
    shortName: "Game Dev Camp",
    category: "Winter Camp",
    tagline: "Start in Scratch, code in Python, finish with a Roblox game, with characters they design using AI.",
    duration: "7 Days",
    durationMonths: 1,
    startsOn: CAMP_DATES_LABEL,
    joinBy: CAMP_REGISTRATION_CLOSES,
    wholeLabel: "full 7-day camp",
    earlyBirdDeadline: CAMP_EARLY_BIRD_DEADLINE,
    earlyBirdLabel: CAMP_EARLY_BIRD_LABEL,
    lastClass: CAMP_LAST_CLASS,
    registrationCloses: CAMP_REGISTRATION_CLOSES,
    format: "Live Online Classes",
    classDuration: "2 Hours",
    classesPerWeek: 7,
    ageGroup: "10–15 Years",
    pagePath: "/courses/game-dev-camp",
    schedule: {
      days: "Every day, Monday to Sunday",
      shortDays: "Mon–Sun",
      activeDayIndices: [0, 1, 2, 3, 4, 5, 6],
      batchFieldLabel: "Class Time",
      batches: [{ id: "camp-5pm", label: "Evening", time: "6:00 PM – 8:00 PM", days: "Every day, Monday to Sunday", shortDays: "Mon–Sun", icon: "moon" }],
    },
    enrollment: {
      minAge: 10,
      maxAge: 15,
      agePlaceholder: "Enter student's age",
      ageError: "Game Dev Camp is designed for ages 10–15.",
      parentAlwaysRequired: true,
      parentRequiredUnderAge: 16,
    },
    pricing: {
      onetime: { id: "onetime", name: "One-Time Payment", shortName: "One-Time", regular: campSum("regular"), earlyBird: campSum("earlyBird"), periodLabel: "/ full camp", description: "All 7 days, 14 hours of live classes" },
    },
    highlights: ["Scratch", "Python", "Roblox Studio", "AI", "Game Expo"],
  },

  "game-creator": {
    id: "game-creator",
    code: "COURSE 03",
    name: "Roblox Game Development",
    shortName: "Roblox Game Development",
    category: "Game Development",
    tagline: "Build, code and finish a complete Roblox game.",
    duration: "6 Months",
    durationMonths: 6,
    startsOn: NEW_COURSES_START_LABEL,
    joinBy: "2027-01-16",
    earlyBirdDeadline: NEW_COURSES_EARLY_BIRD_DEADLINE,
    earlyBirdLabel: NEW_COURSES_EARLY_BIRD_LABEL,
    format: "Live Online Classes",
    classDuration: "1 Hour",
    classesPerWeek: 2,
    ageGroup: "9–15 Years",
    pagePath: "/courses/game-creator",
    schedule: {
      days: "Monday & Wednesday, or Saturday & Sunday",
      shortDays: "Mon & Wed or Sat & Sun",
      activeDayIndices: [0, 2, 5, 6],
      batchFieldLabel: "Class Time",
      batches: [
        { id: "mon-wed-night", label: "Night", time: "8:00 PM – 9:00 PM", days: "Monday & Wednesday", shortDays: "Mon & Wed", icon: "moon", startsOn: "11 January 2027" },
        { id: "sat-sun-evening", label: "Weekend", time: "5:00 PM – 6:00 PM", days: "Saturday & Sunday", shortDays: "Sat & Sun", icon: "sun", startsOn: "16 January 2027" },
      ],
    },
    enrollment: {
      minAge: 9,
      maxAge: 15,
      agePlaceholder: "Enter student's age",
      ageError: "Roblox Game Development is designed for ages 9–15.",
      parentAlwaysRequired: true,
      parentRequiredUnderAge: 16,
    },
    pricing: {
      monthly: { id: "monthly", name: "Monthly Plan", shortName: "Monthly", regular: 10000, earlyBird: 7500, periodLabel: "/ month", description: "Pay month by month across the 6-month course" },
      // Paying once gives one month free.
      onetime: { id: "onetime", name: "One-Time Payment Plan", shortName: "One-Time", regular: 50000, earlyBird: 37500, periodLabel: "/ 6 months", description: "Complete 6-month course paid upfront" },
    },
    highlights: ["Roblox Studio", "Lua coding", "Level design", "A complete game"],
  },

  "young-ai-creators": {
    id: "young-ai-creators",
    code: "COURSE 04",
    name: "Young AI Creators",
    shortName: "Young AI Creators",
    category: "Artificial Intelligence",
    tagline: "Storytelling, image generation and video generation with AI.",
    duration: "4 Months",
    durationMonths: 4,
    startsOn: NEW_COURSES_START_LABEL,
    joinBy: "2027-01-11",
    earlyBirdDeadline: NEW_COURSES_EARLY_BIRD_DEADLINE,
    earlyBirdLabel: NEW_COURSES_EARLY_BIRD_LABEL,
    format: "Live Online Classes",
    classDuration: "1 Hour",
    classesPerWeek: 2,
    ageGroup: "7–15 Years",
    pagePath: "/courses/young-ai-creators",
    schedule: {
      days: "Monday & Wednesday",
      shortDays: "Mon & Wed",
      activeDayIndices: [0, 2],
      batchFieldLabel: "Class Time",
      batches: [{ id: "evening-630pm", label: "Evening", time: "6:30 PM – 7:30 PM", days: "Monday & Wednesday", shortDays: "Mon & Wed", icon: "moon" }],
    },
    enrollment: {
      minAge: 7,
      maxAge: 15,
      agePlaceholder: "Enter student's age",
      ageError: "Young AI Creators is designed for ages 7–15.",
      parentAlwaysRequired: true,
      parentRequiredUnderAge: 16,
    },
    pricing: {
      monthly: { id: "monthly", name: "Monthly Plan", shortName: "Monthly", regular: 5000, earlyBird: 4000, periodLabel: "/ month", description: "Pay month by month across the 4-month course" },
      // Paying once gives one month free.
      onetime: { id: "onetime", name: "One-Time Payment Plan", shortName: "One-Time", regular: 15000, earlyBird: 12000, periodLabel: "/ 4 months", description: "Complete 4-month course paid upfront" },
    },
    highlights: ["Storytelling with AI", "Image generation", "Video generation", "Build an app with Antigravity"],
  },

  python: {
    id: "python",
    code: "COURSE 05",
    name: "Python Programming",
    shortName: "Python Programming",
    category: "Programming",
    tagline: "Learn Python, a real programming language, from the first line of code to their own programs and game.",
    duration: "4 Months",
    durationMonths: 4,
    startsOn: PYTHON_START_LABEL,
    joinBy: "2027-01-12",
    earlyBirdDeadline: NEW_COURSES_EARLY_BIRD_DEADLINE,
    earlyBirdLabel: NEW_COURSES_EARLY_BIRD_LABEL,
    format: "Live Online Classes",
    classDuration: "1 Hour",
    classesPerWeek: 2,
    ageGroup: "10–15 Years",
    pagePath: "/courses/python",
    schedule: {
      days: "Tuesday & Thursday",
      shortDays: "Tue & Thu",
      activeDayIndices: [1, 3],
      batchFieldLabel: "Class Time",
      batches: [{ id: "tue-thu-630pm", label: "Evening", time: "6:30 PM – 7:30 PM", days: "Tuesday & Thursday", shortDays: "Tue & Thu", icon: "moon", startsOn: PYTHON_START_LABEL }],
    },
    enrollment: {
      minAge: 10,
      maxAge: 15,
      agePlaceholder: "Enter student's age",
      ageError: "Python Programming is designed for ages 10–15.",
      parentAlwaysRequired: true,
      parentRequiredUnderAge: 16,
    },
    pricing: {
      monthly: { id: "monthly", name: "Monthly Plan", shortName: "Monthly", regular: 5000, earlyBird: 4000, periodLabel: "/ month", description: "Pay month by month across the 4-month course" },
      // Paying once gives one month free.
      onetime: { id: "onetime", name: "One-Time Payment Plan", shortName: "One-Time", regular: 15000, earlyBird: 12000, periodLabel: "/ 4 months", description: "Complete 4-month course paid upfront" },
    },
    highlights: ["Python", "Loops and lists", "Turtle graphics", "Their own 2D game"],
  },

  "certified-game-developer": {
    id: "certified-game-developer",
    code: "10-MONTH PLAN",
    name: "Scratch + Roblox Together",
    shortName: "10-Month Plan",
    category: "Game Development",
    tagline: "One game, built twice: first in 2D, then in 3D.",
    duration: "10 Months",
    durationMonths: 10,
    startsOn: TEN_MONTHS_START_LABEL,
    joinBy: "2027-01-09",
    wholeLabel: "full 10-month plan",
    format: "Live Online Classes",
    classDuration: "1 Hour",
    classesPerWeek: 2,
    ageGroup: "9–15 Years",
    pagePath: "/courses/certified-game-developer",
    schedule: {
      days: "Saturday & Sunday",
      shortDays: "Sat & Sun",
      activeDayIndices: [5, 6],
      batchFieldLabel: "Class Time",
      note: "This is the Scratch class, months 1 to 4. The Roblox class time is set before month 5.",
      batches: [ // the two Scratch batches
        { id: "afternoon", label: "Afternoon Batch", time: "3:00 PM – 4:00 PM", days: "Saturday & Sunday", shortDays: "Sat & Sun", icon: "sun" },
        { id: "evening", label: "Evening Batch", time: "8:00 PM – 9:00 PM", days: "Saturday & Sunday", shortDays: "Sat & Sun", icon: "moon" },
      ],
    },
    enrollment: {
      minAge: 9,
      maxAge: 15,
      agePlaceholder: "Enter student's age",
      ageError: "The 10-month plan is designed for ages 9–15.",
      parentAlwaysRequired: true,
      parentRequiredUnderAge: 16,
    },
    pricing: {
      // One fixed fee with no Early Bird.
      onetime: { id: "onetime", name: "One-Time Payment", shortName: "One-Time", regular: TEN_MONTHS_FEE, earlyBird: TEN_MONTHS_FEE, periodLabel: "/ 10 months", description: "All 10 months, Scratch and Roblox" },
    },
    highlights: ["Scratch", "Roblox Studio", "Lua coding", "TSACGD certificate"],
  },
};

export const COURSE_ORDER = [CAMP_ID, "game-creator", "python", "young-ai-creators", TEN_MONTHS_ID, "scratch", "computer-basics"];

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

export function isEarlyBirdActive(now: Date = new Date(), courseId = ""): boolean {
  return getKarachiDateString(now) <= (COURSES[courseId]?.earlyBirdDeadline ?? EARLY_BIRD_DEADLINE);
}

export function getEarlyBirdDaysRemaining(now: Date = new Date(), courseId = ""): number {
  const todayStr = getKarachiDateString(now);
  const deadline = COURSES[courseId]?.earlyBirdDeadline ?? EARLY_BIRD_DEADLINE;
  if (todayStr > deadline) return 0;
  const t1 = Date.parse(todayStr + "T00:00:00Z");
  const t2 = Date.parse(deadline + "T00:00:00Z");
  return Math.round((t2 - t1) / 86400000);
}

/** The camp stops taking registrations after CAMP_REGISTRATION_CLOSES. */
export function isRegistrationClosed(courseId: string, now: Date = new Date()): boolean {
  const last = COURSES[courseId]?.registrationCloses;
  return !!last && getKarachiDateString(now) > last;
}

/** The lowest fee of one camp course right now: what "from Rs. ..." shows. */
export function campFromPrice(now: Date = new Date()): number {
  const k = isEarlyBirdActive(now, CAMP_ID) ? "earlyBird" : "regular";
  return Math.min(...CAMP_PARTS.map((p) => p[k]));
}

/** Fee of one camp course right now. */
export function campPartPrice(id: CampPartId, now: Date = new Date()): number {
  const p = CAMP_PARTS.find((x) => x.id === id)!;
  return isEarlyBirdActive(now, CAMP_ID) ? p.earlyBird : p.regular;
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
  /** "full 4-month course" or "full 7-day camp". */
  wholeLabel: string;
  formattedActive: string;
  formattedRegular: string;
  formattedEarlyBird: string;
  deadlineDate: string;
  deadlineLabel: string;
  timezone: string;
}

/** Resolves the authoritative price for a course + plan at a given instant.
    `campParts`: the camp courses a parent chose; the camp fee is then the sum of those courses only. */
export function getPlanPricing(courseId: string, planId: string, now: Date = new Date(), campParts?: CampPartId[]): PlanPricing | null {
  const course = getCourse(courseId);
  if (!course) return null;
  const normalizedPlan = String(planId || "").toLowerCase().replace(/[^a-z]/g, "") as PlanId;
  let plan = course.pricing[normalizedPlan];
  if (!plan) return null;
  const some = courseId === CAMP_ID && campParts && campParts.length > 0 && campParts.length < CAMP_PARTS.length ? campParts : null;
  if (some) {
    const picked = CAMP_PARTS.filter((p) => some.includes(p.id));
    const days = picked.reduce((n, p) => n + p.dayCount, 0);
    plan = { ...plan, regular: campSum("regular", some), earlyBird: campSum("earlyBird", some), periodLabel: `/ ${some.length} course${some.length === 1 ? "" : "s"}`, description: `${days} days, ${picked.reduce((n, p) => n + p.hours, 0)} hours of live classes` };
  }

  const earlyBird = plan.earlyBird < plan.regular && isEarlyBirdActive(now, course.id);
  const activeAmount = earlyBird ? plan.earlyBird : plan.regular;
  const savingsFromEarlyBird = earlyBird ? plan.regular - plan.earlyBird : 0;
  const monthly = course.pricing.monthly;
  const monthlyActive = monthly ? (earlyBird ? monthly.earlyBird : monthly.regular) : 0;
  const bundleSavings = plan.id === "onetime" && monthly ? monthlyActive * course.durationMonths - activeAmount : 0;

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
    wholeLabel: some ? `${some.length} camp course${some.length === 1 ? "" : "s"}: ${campPartsLabel(some)}` : course.wholeLabel ?? `full ${course.durationMonths}-month course`,
    formattedActive: formatPKR(activeAmount),
    formattedRegular: formatPKR(plan.regular),
    formattedEarlyBird: formatPKR(plan.earlyBird),
    deadlineDate: course.earlyBirdDeadline ?? EARLY_BIRD_DEADLINE,
    deadlineLabel: course.earlyBirdLabel ?? EARLY_BIRD_LABEL,
    timezone: TIMEZONE,
  };
}

/* ---------- Short facts for the course cards and the course guide ----------
   Pages print them on the server; SiteEffects prints them again in the browser (data-live="..."),
   so a page that was built before a deadline is still right after it. */

/** The name parents see on the course cards and in the guide. */
export const courseTitle = (courseId: string): string =>
  courseId === CAMP_ID ? "Winter Camp" : courseId === TEN_MONTHS_ID ? "Certified Game Developer" : COURSES[courseId].name;

/** Can a new student still start this course with the class? */
export function isOpenToJoin(courseId: string, now: Date = new Date()): boolean {
  const by = COURSES[courseId]?.joinBy;
  return !by || getKarachiDateString(now) <= by;
}

/** "Monthly course · 4 months", "10-month plan", or for the camp its number of days.
    Two camp courses are 4 or 5 days; only all three are 7. */
export function courseKind(courseId: string, campParts?: CampPartId[]): string {
  const c = COURSES[courseId];
  if (courseId === CAMP_ID) {
    const sum = (n: number[]) => n.reduce((a, b) => a + b, 0);
    if (campParts?.length) return `Holiday camp · ${sum(CAMP_PARTS.filter((p) => campParts.includes(p.id)).map((p) => p.dayCount))} days`;
    const days = CAMP_PARTS.map((p) => p.dayCount).sort((a, b) => a - b);
    return `Holiday camp · ${sum(days.slice(0, CAMP_MIN_PARTS))} to ${sum(days)} days`;
  }
  return c.pricing.monthly ? `Monthly course · ${c.durationMonths} months` : `${c.durationMonths}-month plan`;
}

const noYear = (label: string) => label.replace(/ \d{4}$/, "");

/** "26 December", or "11 or 16 January" when two groups start on different days. */
export function startText(courseId: string, now: Date = new Date()): string {
  const c = COURSES[courseId];
  if (!isOpenToJoin(courseId, now)) return "Ask us";
  const dates = c.schedule.batches.flatMap((b) => (b.startsOn ? [noYear(b.startsOn)] : []));
  if (dates.length < 2) return noYear(c.startsOn ?? "Open now");
  const month = dates[0].split(" ")[1];
  return dates.every((d) => d.endsWith(month)) ? `${dates.map((d) => d.split(" ")[0]).join(" or ")} ${month}` : dates.join(" or ");
}

/** "3:00 PM – 4:00 PM" -> "3–4 PM", with spaces that never break across lines. */
const shortTime = (t: string) => t.replace(/:00/g, "").replace(/^(\S+) (AM|PM) – (\S+) \2$/, "$1–$3 $2").replace(/ /g, "\u00a0");

/** Class days with their times: [{ days: "Sat & Sun", time: "3–4 PM or 8–9 PM" }]. */
export function classTimes(courseId: string): { days: string; time: string }[] {
  const byDays = new Map<string, string[]>();
  for (const b of COURSES[courseId].schedule.batches) byDays.set(b.shortDays, [...(byDays.get(b.shortDays) ?? []), shortTime(b.time)]);
  return [...byDays].map(([days, times]) => ({ days, time: times.join(" or\u00a0") }));
}

/** The least a parent can really pay for the camp: its cheapest two courses. */
export function campMinTotal(now: Date = new Date()): number {
  return CAMP_PARTS.map((p) => campPartPrice(p.id, now)).sort((a, b) => a - b).slice(0, CAMP_MIN_PARTS).reduce((n, x) => n + x, 0);
}

/** A fee in parts: the price, its unit, the old price, and at most one short line about an offer. */
export function feeParts(courseId: string, now: Date = new Date(), campParts?: CampPartId[]): { fee: string; per: string; was: string; offer: string; total: string } {
  const c = COURSES[courseId];
  const mo = courseId === CAMP_ID ? null : getPlanPricing(courseId, "monthly", now);
  const one = getPlanPricing(courseId, "onetime", now, campParts);
  const p = mo ?? one!;
  const till = p.isEarlyBird && p.activeAmount < p.regularAmount ? `Offer till ${noYear(p.deadlineLabel)}` : "";
  const saves = mo && one ? mo.courseTotal - one.activeAmount : 0;
  return {
    fee: p.formattedActive,
    per: mo ? "/month" : "paid once",
    was: till ? p.formattedRegular : "",
    offer: till || (saves > 0 ? `Pay once: ${one!.formattedActive}. Save ${formatPKR(saves)}` : ""),
    total: mo ? `${formatPKR(mo.courseTotal)} for ${c.durationMonths} months` : "",
  };
}

/** The two courses of the 10-month plan, each paid monthly at today's fee: one of them, both together, or what the plan saves. */
function planVsMonthly(what: string, now: Date): number {
  const total = (id: string) => getPlanPricing(id, "monthly", now)!.courseTotal;
  if (what === "scratch" || what === "game-creator") return total(what);
  const both = total("scratch") + total("game-creator");
  return what === "saves" ? both - TEN_MONTHS_FEE : both;
}

/** Text for one data-live="kind:course" slot. "monthly:" slots may end with a percent to take off. */
export function liveText(key: string, now: Date = new Date()): string {
  const [kind, id, percentOff] = key.split(":");
  switch (kind) {
    case "start": return startText(id, now);
    case "fee": case "was": case "offer": return feeParts(id, now)[kind];
    case "seats": return SEATS_LEFT[id] && isOpenToJoin(id, now) ? `${SEATS_LEFT[id]} seats left` : "";
    case "monthly": return formatPKR(Math.round(planVsMonthly(id, now) * (1 - Number(percentOff ?? 0) / 100)));
    case "camp-min": return formatPKR(campMinTotal(now));
    default: return "";
  }
}
