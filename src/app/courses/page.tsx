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
  { q: "Are the classes online?", a: <>Yes. Every class is live online with a real teacher. Your child joins from home.</> },
  { q: "Which course should my child start with?", a: <StartHere at={at} /> },
  { q: "My child is 6. Can they join?", a: <>Not yet. Our courses start from age 7.</> },
  { q: "How do I enroll my child?", a: <>Choose a course and class time, fill in your child’s details, then pay with Easypaisa. We confirm the seat on WhatsApp.</> },
  { q: "Do I pay for the whole course at once?", a: <>You can choose. Pay every month, or pay once for the full course. Paying once gives you one month free on Scratch, Python, Young AI Creators and Roblox. The Winter Camp is paid once.</> },
  { q: "What does my child need?", a: <>A computer or laptop and internet. For the Winter Camp, Python and Roblox it must be a Windows or Mac computer with a headset, not a phone or tablet.</> },
  { q: "Do students get a certificate?", a: <>Yes. Every course ends with a final exam. Students who score <b>75% or more</b> get a certificate.</> },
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
