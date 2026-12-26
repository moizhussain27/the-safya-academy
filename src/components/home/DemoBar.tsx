import { DEMO_LINK } from "@/lib/config";
import "./demobar.css";

/** Free Scratch demo class: one row under the home hero. Booking happens on WhatsApp, nothing is stored here. */
export default function DemoBar() {
  return (
    <section className="dm" id="free-demo" aria-labelledby="dmTitle">
      <div className="container dm-in">
        <img src="/assets/tools/sm/scratch.webp" width={586} height={638} alt="" loading="lazy" decoding="async" />
        <div>
          <h2 id="dmTitle">Book a free demo class</h2>
          <p>Scratch, live online, <span>8:00 to 9:00 PM</span></p>
        </div>
        <a className="btn btn-lg dm-btn" href={DEMO_LINK} target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-whatsapp" /></svg>Book on WhatsApp</a>
      </div>
    </section>
  );
}
