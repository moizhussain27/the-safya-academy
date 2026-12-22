/* THE COURSE GUIDE: which course to suggest, and why. Every recommendation on the site comes from
   this file. Ages, start dates and fees are read from courses.ts, never repeated here.

   How it works: find the first rule that matches the child's age and experience, then walk down its
   list. The first course that takes the child's age and can still be joined is the suggestion; the
   next one is the only alternative offered. When every date has passed, the first course for that
   age is still named, with "ask us for the next start date". */
import { CAMP_ID, isOpenToJoin, getCourse, type CampPartId } from "./courses";

export type Experience = "computer-new" | "coding-new" | "knows-scratch";

export const GUIDE_AGES = [7, 8, 9, 10, 11, 12, 13, 14, 15];

export const EXPERIENCE: { id: Experience; label: string }[] = [
  { id: "computer-new", label: "New to computers" },
  { id: "coding-new", label: "New to coding" },
  { id: "knows-scratch", label: "Knows Scratch" },
];

type Rule = { ages: [number, number]; experience: Experience; courses: string[]; campParts?: CampPartId[] };

/** Best course first. The camp leads until it starts, for the ages and experience it suits. */
export const RULES: Rule[] = [
  { ages: [7, 15], experience: "computer-new", courses: ["computer-basics", "scratch", "young-ai-creators"] },

  { ages: [7, 9], experience: "coding-new", courses: ["scratch", "young-ai-creators", "computer-basics"] },
  { ages: [10, 15], experience: "coding-new", courses: [CAMP_ID, "scratch", "python", "game-creator"], campParts: ["scratch", "python"] },

  { ages: [7, 8], experience: "knows-scratch", courses: ["young-ai-creators"] },
  { ages: [9, 9], experience: "knows-scratch", courses: ["game-creator", "young-ai-creators"] },
  { ages: [10, 15], experience: "knows-scratch", courses: [CAMP_ID, "python", "game-creator"], campParts: ["python", "roblox"] },
];

/** The reason, in one short line. */
const WHY: Record<string, Partial<Record<Experience, string>> & { any: string }> = {
  [CAMP_ID]: { any: "A short, fun start to coding.", "coding-new": "Colourful blocks first, then real code.", "knows-scratch": "Ready for real code and 3D games." },
  scratch: { any: "Build games with colourful blocks." },
  "computer-basics": { any: "Typing, Word, Excel and Canva." },
  "young-ai-creators": { any: "Make stories, pictures and videos with AI." },
  "game-creator": { any: "Build a full 3D game in Roblox." },
  python: { any: "Write real code, from the first line." },
};

export type Suggestion = { courseId: string; why: string; campParts?: CampPartId[]; open: boolean };

const takesAge = (id: string, age: number) => {
  const e = getCourse(id)!.enrollment;
  return age >= e.minAge && age <= e.maxAge;
};

/** The suggestion for one child, and at most one alternative. */
export function suggest(age: number, experience: Experience, now: Date = new Date()): { best: Suggestion; other: Suggestion | null } {
  const rule = RULES.find((r) => r.experience === experience && age >= r.ages[0] && age <= r.ages[1])!;
  const fits = rule.courses.filter((id) => takesAge(id, age));
  const open = fits.filter((id) => isOpenToJoin(id, now));
  const make = (id: string, isOpen: boolean): Suggestion => ({
    courseId: id, why: WHY[id][experience] ?? WHY[id].any, campParts: id === CAMP_ID ? rule.campParts : undefined, open: isOpen,
  });
  if (open.length) return { best: make(open[0], true), other: open[1] ? make(open[1], true) : null };
  return { best: make(fits.find((id) => id !== CAMP_ID)!, false), other: null };
}

/** Where a new child should start, said the same way on every page. */
export function startHere(now: Date = new Date()): { ages: string; courseId: string }[] {
  const young = suggest(9, "coding-new", now).best.courseId;
  const older = suggest(12, "coding-new", now).best.courseId;
  return young === older ? [{ ages: "7 to 15", courseId: young }] : [{ ages: "10 to 15", courseId: older }, { ages: "7 to 9", courseId: young }];
}
