/**
 * THE SAFYA ACADEMY — CENTRALIZED COURSE CATALOG & PRICING ENGINE
 * ------------------------------------------------------------------
 * Single source of truth for all courses, schedules, batches, and
 * Early Bird pricing rules (evaluated strictly in Asia/Karachi timezone).
 *
 * Works in both browser (window.SAFYA_COURSES) and Node.js (module.exports)
 * so the exact same pricing logic can be unit-tested and reused in a backend.
 */
(function (root) {
  "use strict";

  var TIMEZONE = "Asia/Karachi";
  var EARLY_BIRD_DEADLINE = "2026-12-18"; // Inclusive: valid through 18 Dec 2026 23:59:59 PKT
  var EARLY_BIRD_LABEL = "18 December 2026";

  var COURSES = {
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
      pagePath: "courses/scratch.html",
      schedule: {
        days: "Saturday & Sunday",
        shortDays: "Sat & Sun",
        activeDayIndices: [5, 6], // Mon=0 ... Sun=6
        batchFieldLabel: "Preferred Time Slot",
        batches: [
          {
            id: "afternoon",
            label: "Afternoon Batch",
            time: "3:00 PM – 4:00 PM",
            days: "Saturday & Sunday",
            shortDays: "Sat & Sun",
            icon: "sun"
          },
          {
            id: "evening",
            label: "Evening Batch",
            time: "8:00 PM – 9:00 PM",
            days: "Saturday & Sunday",
            shortDays: "Sat & Sun",
            icon: "moon"
          }
        ]
      },
      enrollment: {
        minAge: 7,
        maxAge: 15,
        agePlaceholder: "7–15",
        ageError: "Scratch Programming is designed for ages 7–15.",
        parentAlwaysRequired: true,
        parentRequiredUnderAge: 16
      },
      pricing: {
        monthly: {
          id: "monthly",
          name: "Monthly Plan",
          shortName: "Monthly",
          regular: 5000,
          earlyBird: 4200,
          periodLabel: "/ month",
          description: "Pay month by month across the 4-month course"
        },
        onetime: {
          id: "onetime",
          name: "One-Time Payment Plan",
          shortName: "One-Time",
          regular: 17000,
          earlyBird: 15000,
          periodLabel: "/ 4 months",
          description: "Complete 4-month package paid upfront"
        }
      },
      highlights: [
        "Scratch visual block programming",
        "Interactive game development",
        "Animated stories & characters",
        "Logical thinking & problem-solving"
      ]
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
      pagePath: "courses/computer-basics.html",
      schedule: {
        days: "Tuesday & Thursday",
        shortDays: "Tue & Thu",
        activeDayIndices: [1, 3], // Mon=0, Tue=1, Wed=2, Thu=3
        batchFieldLabel: "Select Your Batch (Tue & Thu)",
        batches: [
          {
            id: "batch-1",
            label: "Batch 1",
            time: "3:00 PM – 4:00 PM",
            days: "Tuesday & Thursday",
            shortDays: "Tue & Thu",
            icon: "sun"
          },
          {
            id: "batch-2",
            label: "Batch 2",
            time: "8:00 PM – 9:00 PM",
            days: "Tuesday & Thursday",
            shortDays: "Tue & Thu",
            icon: "moon"
          }
        ]
      },
      enrollment: {
        minAge: 7,
        maxAge: 70,
        agePlaceholder: "e.g. 14",
        ageError: "Please enter a valid student age (7–70).",
        parentAlwaysRequired: false,
        parentRequiredUnderAge: 16
      },
      pricing: {
        monthly: {
          id: "monthly",
          name: "Monthly Plan",
          shortName: "Monthly",
          regular: 3500,
          earlyBird: 3000,
          periodLabel: "/ month",
          description: "Pay month by month across the 2-month course"
        },
        onetime: {
          id: "onetime",
          name: "One-Time Payment Plan",
          shortName: "One-Time",
          regular: 6000,
          earlyBird: 5500,
          periodLabel: "/ 2 months",
          description: "Complete 2-month package paid upfront"
        }
      },
      highlights: [
        "English typing speed & accuracy",
        "Microsoft Word document creation",
        "Microsoft Excel spreadsheets & formulas",
        "Canva graphic design & creative projects"
      ]
    }
  };

  var COURSE_ORDER = ["scratch", "computer-basics"];

  /**
   * Returns YYYY-MM-DD in Asia/Karachi timezone for the given Date (defaults to now).
   */
  function getKarachiDateString(now) {
    var d = now instanceof Date ? now : new Date();
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(d);

    var map = {};
    for (var i = 0; i < parts.length; i++) {
      map[parts[i].type] = parts[i].value;
    }
    return map.year + "-" + map.month + "-" + map.day;
  }

  /**
   * Returns a human-readable timestamp in Asia/Karachi timezone.
   */
  function getKarachiTimestamp(now) {
    var d = now instanceof Date ? now : new Date();
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: TIMEZONE,
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    }).format(d) + " PKT";
  }

  /**
   * True if the current Asia/Karachi date is on or before 2026-12-18.
   */
  function isEarlyBirdActive(now) {
    return getKarachiDateString(now) <= EARLY_BIRD_DEADLINE;
  }

  /**
   * Number of calendar days remaining (inclusive of deadline day) in Asia/Karachi,
   * or 0 if expired.
   */
  function getEarlyBirdDaysRemaining(now) {
    var todayStr = getKarachiDateString(now);
    if (todayStr > EARLY_BIRD_DEADLINE) return 0;
    var t1 = Date.parse(todayStr + "T00:00:00Z");
    var t2 = Date.parse(EARLY_BIRD_DEADLINE + "T00:00:00Z");
    return Math.round((t2 - t1) / 86400000);
  }

  function formatPKR(amount) {
    return "Rs. " + Number(amount).toLocaleString("en-PK");
  }

  function getCourse(courseId) {
    return COURSES[courseId] || null;
  }

  function getAllCourses() {
    return COURSE_ORDER.map(function (id) { return COURSES[id]; });
  }

  function getBatch(courseId, batchId) {
    var course = getCourse(courseId);
    if (!course) return null;
    var batches = course.schedule.batches;
    for (var i = 0; i < batches.length; i++) {
      if (batches[i].id === batchId || batches[i].time === batchId || batches[i].label === batchId) {
        return batches[i];
      }
    }
    return null;
  }

  /**
   * Resolves the authoritative price for a course + plan at a given instant.
   * Never trusts client-supplied amounts.
   */
  function getPlanPricing(courseId, planId, now) {
    var course = getCourse(courseId);
    if (!course) return null;
    var normalizedPlan = String(planId || "").toLowerCase().replace(/[^a-z]/g, "");
    var plan = course.pricing[normalizedPlan];
    if (!plan) return null;

    var earlyBird = isEarlyBirdActive(now);
    var activeAmount = earlyBird ? plan.earlyBird : plan.regular;
    var savingsFromEarlyBird = earlyBird ? (plan.regular - plan.earlyBird) : 0;

    // Also compute total bundle savings vs paying monthly across the full duration
    var monthlyActive = earlyBird ? course.pricing.monthly.earlyBird : course.pricing.monthly.regular;
    var bundleSavings = plan.id === "onetime"
      ? (monthlyActive * course.durationMonths) - activeAmount
      : 0;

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
      activeAmount: activeAmount,
      savingsFromEarlyBird: savingsFromEarlyBird,
      bundleSavings: bundleSavings,
      formattedActive: formatPKR(activeAmount),
      formattedRegular: formatPKR(plan.regular),
      formattedEarlyBird: formatPKR(plan.earlyBird),
      deadlineDate: EARLY_BIRD_DEADLINE,
      deadlineLabel: EARLY_BIRD_LABEL,
      timezone: TIMEZONE
    };
  }

  var api = {
    TIMEZONE: TIMEZONE,
    EARLY_BIRD_DEADLINE: EARLY_BIRD_DEADLINE,
    EARLY_BIRD_LABEL: EARLY_BIRD_LABEL,
    COURSES: COURSES,
    COURSE_ORDER: COURSE_ORDER,
    getKarachiDateString: getKarachiDateString,
    getKarachiTimestamp: getKarachiTimestamp,
    isEarlyBirdActive: isEarlyBirdActive,
    getEarlyBirdDaysRemaining: getEarlyBirdDaysRemaining,
    formatPKR: formatPKR,
    getCourse: getCourse,
    getAllCourses: getAllCourses,
    getBatch: getBatch,
    getPlanPricing: getPlanPricing
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.SAFYA_COURSES = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
