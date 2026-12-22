"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { courseTitle, getCourse } from "@/lib/courses";
import { startHere } from "@/lib/guide";
import HelpMeChoose from "./HelpMeChoose";

/** "Where should my child start?", answered from the guide's own rules, so no page can say something else.
    `at`: when the server printed the page; the browser starts from the same moment, then moves to today. */
export default function StartHere({ at }: { at: number }) {
  const [rows, setRows] = useState(() => startHere(new Date(at)));
  useEffect(() => setRows(startHere(new Date())), []);
  return (
    <span>
      If your child is new to coding: {rows.map((r, i) => {
        const c = getCourse(r.courseId)!;
        return <span key={r.ages}>{i ? ", and " : ""}<Link href={c.pagePath}><b>{courseTitle(r.courseId)}</b></Link> for ages {r.ages}</span>;
      })}. If your child is still learning to use a computer, start with <Link href="/courses/computer-basics"><b>Computer Basics</b></Link>. <HelpMeChoose>Answer 2 questions</HelpMeChoose> and we will show you one course.
    </span>
  );
}
