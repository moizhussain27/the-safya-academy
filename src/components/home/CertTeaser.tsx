import Link from "next/link";
import Seal from "./Seal";
import "./ten.css";

/** A short invitation to the 10-month path. The plan and its fee live on their own page. */
export default function CertTeaser() {
  return (
    <section className="tz" id="ten-months" aria-labelledby="tzTitle">
      <div className="container">
        <div>
          <h2 id="tzTitle">Want to become a certified game developer?</h2>
          <p>In 10 months your child goes from a first Scratch game to a finished Roblox game. The TSACGD certificate is earned in two steps:</p>
          <ol>
            <li>Score 75% or above in the Scratch final exam</li>
            <li>Finish a complete Roblox game and present it</li>
          </ol>
          <Link className="btn btn-lg" href="/courses/certified-game-developer">See how it works</Link>
        </div>
        <figure className="tz-cert">
          <div>
            <img src="/assets/logo-mark.webp" width={120} height={120} alt="" loading="lazy" decoding="async" />
            <small>The Safya Academy certifies</small>
            <span>Your child&apos;s name</span>
            <small>as a</small>
            <b>Safya Academy Certified Game Developer</b>
            <i>TSACGD</i>
          </div>
          <Seal id="tz-seal" />
          <figcaption>Sample certificate</figcaption>
        </figure>
      </div>
    </section>
  );
}
