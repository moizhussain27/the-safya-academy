"use client";

/* The course guide: two taps, then one course. It opens by itself once, on a first visit to the homepage,
   as a small sheet that does not block the page. After that, anything marked data-guide-open opens it;
   data-guide-open="9" opens it with that age already chosen (GuideStart, under the hero).
   It never shows on the Enroll pages: there the same link goes to the homepage. The rules are in lib/guide.ts. */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { WA_NUMBER, waLink } from "@/lib/config";
import { CAMP_DATES_LABEL, CAMP_ID, CAMP_PARTS, campPartsLabel, classTimes, courseKind, courseTitle, enrollHref, getCourse, startText } from "@/lib/courses";
import { offerFeeParts } from "@/lib/promo";
import { EXPERIENCE, GUIDE_AGES, suggest, type Experience, type Suggestion } from "@/lib/guide";
import "./guide.css";

const SEEN_KEY = "safya-guide-seen";
const DELAY_MS = 2500;
const HASH = "#help-me-choose";

/** The colour and the picture of each course in the answer. */
const LOOK: Record<string, { tone: string; art: string[] }> = {
  [CAMP_ID]: { tone: "camp", art: ["/assets/tools/sm/scratch.webp"] },
  scratch: { tone: "scratch", art: ["/assets/tools/sm/scratch.webp"] },
  "computer-basics": { tone: "cb", art: ["/assets/camp/sheru-stand.webp"] },
  "young-ai-creators": { tone: "ai", art: ["/assets/camp/robot-420.webp"] },
  python: { tone: "python", art: ["/assets/tools/sm/python.webp"] },
  "game-creator": { tone: "roblox", art: ["/assets/tools/sm/roblox.webp"] },
};

function facts(s: Suggestion, now: Date) {
  const parts = s.courseId === CAMP_ID ? s.campParts : undefined;
  return {
    name: courseTitle(s.courseId),
    with: parts ? campPartsLabel(parts) : "",
    kind: courseKind(s.courseId),
    // The camp card gives the first day of the camp, whichever courses are chosen.
    starts: parts ? CAMP_DATES_LABEL.split(" – ")[0] : startText(s.courseId, now),
    times: parts ? classTimes(CAMP_ID).map((t) => ({ days: parts && parts.length < CAMP_PARTS.length ? "Camp week" : "Every day", time: t.time })) : classTimes(s.courseId),
    pay: offerFeeParts(s.courseId, now, parts),
    tone: LOOK[s.courseId].tone,
    art: parts ? parts.map((p) => `/assets/tools/sm/${p}.webp`) : LOOK[s.courseId].art,
    enroll: parts ? `/enroll?course=${CAMP_ID}&parts=${parts.join(",")}` : enrollHref(s.courseId),
    page: getCourse(s.courseId)!.pagePath,
  };
}

export default function Guide() {
  const pathname = usePathname() || "/";
  const ref = useRef<HTMLDialogElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const back = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [age, setAge] = useState<number | null>(null);
  const [exp, setExp] = useState<Experience | null>(null);
  const off = pathname.startsWith("/enroll");

  const show = useCallback((modal: boolean, withAge: number | null = null) => {
    const d = ref.current;
    if (!d || d.open) return;
    try { localStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode */ }
    back.current = document.activeElement as HTMLElement | null;
    setAge(withAge);
    setExp(null);
    setOpen(true);
    if (modal) d.showModal(); else d.show();
    headRef.current?.focus({ preventScroll: true });
  }, []);
  const close = useCallback(() => ref.current?.close(), []);

  /* A new page starts without it (this runs first, so an address with #help-me-choose can open it below). */
  useEffect(() => { ref.current?.close(); }, [pathname]);

  /* Opened by a "Help me choose" button, or by arriving with #help-me-choose in the address. */
  useEffect(() => {
    if (off) return;
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      const btn = (e.target as Element).closest?.<HTMLElement>("[data-guide-open]");
      if (!btn) return;
      e.preventDefault();
      if (ref.current?.open) ref.current.close();
      const n = Number(btn.dataset.guideOpen);
      show(true, GUIDE_AGES.includes(n) ? n : null);
    };
    document.addEventListener("click", onClick);
    if (location.hash === HASH) show(true);
    return () => document.removeEventListener("click", onClick);
  }, [off, pathname, show]);

  /* Once, by itself, on a first visit to the homepage. */
  useEffect(() => {
    if (pathname !== "/" || location.hash) return;
    try { if (localStorage.getItem(SEEN_KEY)) return; } catch { return; }
    const t = window.setTimeout(() => {
      // Not over an open menu, and not while the same question is already on screen.
      const ages = document.querySelector(".gs-ages")?.getBoundingClientRect();
      if (document.querySelector(".main-nav.open") || (ages && ages.top < innerHeight - 40 && ages.bottom > 0)) return;
      show(false);
    }, DELAY_MS);
    return () => window.clearTimeout(t);
  }, [pathname, show]);

  /* The browser closes a modal dialog on Esc; the small sheet needs its own. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  /* A new question or the answer: move there, so a keyboard or screen reader user hears it. */
  const step = age === null ? 1 : exp === null ? 2 : 3;
  useEffect(() => {
    if (!open || step === 1) return;
    ref.current?.scrollTo({ top: 0 });
    headRef.current?.focus({ preventScroll: true });
  }, [step, open]);

  if (off) return null;

  const now = new Date();
  const pick = age !== null && exp !== null ? suggest(age, exp, now) : null;
  const f = pick ? facts(pick.best, now) : null;
  const o = pick?.other ? facts(pick.other, now) : null;

  return (
    <dialog
      className={`gu is-${f ? f.tone : "ask"}`} ref={ref} aria-labelledby="guTitle"
      onClose={() => { setOpen(false); back.current?.focus?.({ preventScroll: true }); }}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      <div className="gu-band">
        <div className="gu-top">
          {step > 1 ? <button type="button" className="gu-round" aria-label="Back" onClick={() => (step === 3 ? setExp(null) : setAge(null))}><span aria-hidden="true">←</span></button> : null}
          <span className="gu-dots" aria-hidden="true">{[1, 2, 3].map((n) => <i key={n} className={n <= step ? "is-on" : undefined} />)}</span>
          <button type="button" className="gu-round is-x" aria-label="Close" onClick={close}><span aria-hidden="true">×</span></button>
        </div>
        <div className="gu-hero" key={step}>
          {f ? (
            <>
              <div>
                <p className="gu-for">Best for age {age}</p>
                <h2 id="guTitle" ref={headRef} tabIndex={-1}>{f.name}</h2>
                <p className="gu-kind">{f.kind}</p>
              </div>
              <span className={`gu-art n${f.art.length}`} aria-hidden="true">{f.art.map((a) => <img key={a} src={a} alt="" />)}</span>
            </>
          ) : <h2 id="guTitle" ref={headRef} tabIndex={-1}>{step === 1 ? "How old is your child?" : "What do they know?"}</h2>}
        </div>
      </div>

      <div className="gu-in">
        {step === 1 ? (
          <div className="gu-ages" role="group" aria-labelledby="guTitle">
            {GUIDE_AGES.map((n) => <button type="button" key={n} onClick={() => setAge(n)} aria-label={`${n} years old`}>{n}</button>)}
          </div>
        ) : null}

        {step === 2 ? (
          <div className="gu-exp" role="group" aria-labelledby="guTitle">
            {EXPERIENCE.map((x) => (
              <button type="button" key={x.id} onClick={() => setExp(x.id)}>
                <span aria-hidden="true">{x.id === "knows-scratch" ? <img src="/assets/tools/sm/scratch.webp" alt="" /> : <svg><use href={x.id === "computer-new" ? "#i-laptop" : "#i-code"} /></svg>}</span>
                <b>{x.label}</b>
              </button>
            ))}
          </div>
        ) : null}

        {pick && f ? (
          <>
            <p className="gu-why">{f.with ? <b>{f.with}. </b> : null}{pick.best.why}</p>
            <dl className="gu-facts">
              <div><dt>Starts</dt><dd>{f.starts}</dd></div>
              <div><dt>Class</dt><dd>{f.times.map((t) => <span key={t.days}>{t.days} <small>{t.time}</small></span>)}</dd></div>
            </dl>
            <p className="gu-fee">
              <b>{f.pay.fee}</b><span>{f.pay.per}</span>{f.pay.was ? <s>{f.pay.was}</s> : null}
              {f.pay.offer ? <em>{f.pay.offer}</em> : null}
            </p>
            {pick.best.open
              ? <Link className="btn btn-lg btn-primary gu-go" href={f.enroll} onClick={close}>Enroll Now</Link>
              : <a className="btn btn-lg btn-primary gu-go" href={waLink(`Hello The Safya Academy! When does the next ${f.name} class start?`)} target="_blank" rel="noopener">Ask for the next date</a>}
            <p className="gu-links">
              <Link href={f.page} onClick={close}>See details</Link>
              {WA_NUMBER ? <a href={waLink(`Hello The Safya Academy! I have a question about ${f.name}.`)} target="_blank" rel="noopener">Ask on WhatsApp</a> : null}
            </p>
            {o ? <Link className="gu-other" href={o.page} onClick={close}><img src={o.art[0]} alt="" /><span>Or try <b>{o.name}</b></span><i aria-hidden="true">→</i></Link> : null}
          </>
        ) : null}
      </div>
    </dialog>
  );
}
