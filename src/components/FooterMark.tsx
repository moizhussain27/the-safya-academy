"use client";

import { useEffect, useRef } from "react";

/* Big outlined footer wordmark, drawn as SVG so the outline stays razor sharp
   at any size or screen density. On hover a soft spotlight (a masked circle)
   follows the cursor and fills just the letters around it. */
const TEXT = "THE SAFYA ACADEMY";

export default function FooterMark() {
  const svgRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const spotRef = useRef<SVGCircleElement>(null);

  // Fit the viewBox tightly around the real glyphs once the font is ready.
  useEffect(() => {
    const fit = () => {
      const svg = svgRef.current, t = textRef.current;
      if (!svg || !t) return;
      const b = t.getBBox();
      if (b.width) svg.setAttribute("viewBox", `${b.x - 2} ${b.y - 2} ${b.width + 4} ${b.height + 4}`);
    };
    fit();
    document.fonts?.ready.then(fit);
  }, []);

  const move = (e: React.PointerEvent) => {
    const svg = svgRef.current, spot = spotRef.current;
    if (!svg || !spot || e.pointerType !== "mouse") return;
    const m = svg.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    spot.style.cx = `${p.x}px`;
    spot.style.cy = `${p.y}px`;
  };

  return (
    <div className="f-mark" aria-hidden="true">
      <svg ref={svgRef} viewBox="0 0 1000 140" preserveAspectRatio="xMidYMid meet" onPointerMove={move} onPointerEnter={move}>
        <defs>
          <radialGradient id="fmGlow">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset=".45" stopColor="#fff" stopOpacity=".6" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="fmMask" maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="10000" height="10000">
            <circle ref={spotRef} className="fm-spot" cx="0" cy="0" fill="url(#fmGlow)" />
          </mask>
        </defs>
        <text className="fm-fill" x="0" y="0" mask="url(#fmMask)">{TEXT}</text>
        <text ref={textRef} className="fm-line" x="0" y="0">{TEXT}</text>
      </svg>
    </div>
  );
}
