"use client";
import { useState } from "react";
import Seal from "./Seal";

/** A sample of the 10-month certificate. The typed name stays in the browser: it is never sent or stored. */
export default function NameOnIt() {
  const [name, setName] = useState("");
  return (
    <div className="nm">
      <label>
        <span>Type your child&apos;s name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={26} placeholder="First name" autoComplete="off" spellCheck={false} />
      </label>
      <figure className="nm-cert" aria-label="Sample certificate">
        <img src="/assets/logo-mark.webp" width={96} height={96} alt="" loading="lazy" decoding="async" />
        <small>The Safya Academy certifies that</small>
        <output className={name.trim().length > 14 ? "is-long" : ""}>{name.trim() || "Your Child"}</output>
        <small>has completed the 10-month roadmap and is now a</small>
        <b>Safya Academy Certified Game Developer</b>
        <i>TSACGD</i>
        <em>Sample</em>
        <Seal id="nm-seal" />
      </figure>
    </div>
  );
}
