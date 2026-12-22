import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import CampOrCourse from "@/components/CampOrCourse";
import CourseList from "@/components/CourseList";
import HelpMeChoose from "@/components/guide/HelpMeChoose";
import StartHere from "@/components/guide/StartHere";
import PageShell from "@/components/PageShell";
import "./courses.css";

/* Rebuilt at most once an hour, so the dates and fees follow the calendar. */
export const revalidate = 3600;

export const metadata: Metadata = pageMeta(
  "/courses",
  "All Courses | The Safya Academy",
  "Every course at The Safya Academy on one page: age, fee, start date and class time. Live online classes for ages 7–15.",
);

const faqs = (at: number): { q: string; a: React.ReactNode }[] => [
  { q: "Which course should my child start with?", a: <StartHere at={at} /> },
  { q: "Do I pay for the whole course at once?", a: <>No. Monthly courses are paid every month. For Scratch and Computer Basics you can also pay once for the full course, and it costs less. The Winter Camp is paid once.</> },
  { q: "Can my child join a class that has already started?", a: <>No. New students join a new class from its first day.</> },
  { q: "What does my child need?", a: <>A computer or laptop and internet. For the Winter Camp, Python and Roblox it must be a Windows or Mac computer with a headset, not a phone or tablet.</> },
  { q: "Do students get a certificate?", a: <>Scratch Programming and Computer Basics end with an exam. Students who score <b>75% or more</b> get a certificate. They can try again two times.</> },
];

export default function CoursesPage() {
  return (
    <PageShell active="courses" certBand={false}>
      <section className="ac-top" aria-labelledby="acTitle">
        <div className="container">
          <h1 id="acTitle">All courses</h1>
          <p>Every class is live and online, with a real teacher.</p>
          <HelpMeChoose className="btn btn-lg">Help me choose a course</HelpMeChoose>
        </div>
      </section>

      <CampOrCourse />

      <section className="ac-list" id="monthly" aria-labelledby="acListTitle">
        <div className="container">
          <h2 id="acListTitle">Monthly courses</h2>
          <p>2 live classes a week.</p>
          <CourseList />
        </div>
      </section>

      <section className="oc-section oc-faq" id="faqs" aria-labelledby="ocFaqTitle">
        <div className="container">
          <div className="oc-head"><h2 id="ocFaqTitle">Questions parents ask</h2></div>
          <div className="oc-faq-list">
            {faqs(Date.now()).map((f) => (
              <details key={f.q} className="faq">
                <summary>{f.q}<span className="faq-ico" aria-hidden="true"></span></summary>
                <div className="faq-body"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
