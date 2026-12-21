"use client";
import { useState } from "react";
import { waLink } from "@/lib/config";

const ABOUT = ["Winter Camp", "Roblox Game Development", "Young AI Creators", "Scratch Programming", "Computer Basics", "10-month roadmap"];
const ASK = [
  { id: "time", label: "Class times", text: (c: string) => `When are the classes for ${c}, and when does the next batch start?` },
  { id: "fees", label: "Fees and payment", text: (c: string) => `What are the fees for ${c}, and how do I pay?` },
  { id: "fit", label: "Is it right for my child?", text: (c: string) => `Is ${c} right for my child? My child's age is: ` },
  { id: "need", label: "What we need at home", text: (c: string) => `What does my child need at home to join ${c}?` },
];

/** Two taps write the WhatsApp message. Nothing is sent until the parent sends it in WhatsApp. */
export default function AskComposer() {
  const [about, setAbout] = useState(ABOUT[0]);
  const [ask, setAsk] = useState(ASK[0].id);
  const name = about === "Winter Camp" || about === "10-month roadmap" ? `the ${about}` : about;
  const msg = `Hello The Safya Academy! ${ASK.find((a) => a.id === ask)!.text(name)}`;
  return (
    <div className="ak">
      <div className="ak-pick">
        <fieldset>
          <legend>I am asking about</legend>
          {ABOUT.map((a) => <label key={a}><input type="radio" name="about" value={a} checked={about === a} onChange={() => setAbout(a)} /><span>{a}</span></label>)}
        </fieldset>
        <fieldset>
          <legend>I want to know</legend>
          {ASK.map((a) => <label key={a.id}><input type="radio" name="ask" value={a.id} checked={ask === a.id} onChange={() => setAsk(a.id)} /><span>{a.label}</span></label>)}
        </fieldset>
      </div>
      <div className="ak-chat">
        <img src="/assets/camp/sheru-stand.webp" width={287} height={575} alt="" loading="lazy" decoding="async" />
        <div>
          <p className="ak-msg" aria-live="polite">{msg}</p>
          <a className="btn btn-lg" href={waLink(msg)} target="_blank" rel="noopener">Open in WhatsApp</a>
          <small>You can change the message before you send it.</small>
        </div>
      </div>
    </div>
  );
}
