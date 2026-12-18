"use client";

import { useEffect } from "react";

/* Measures the blue Scratch section and the Our Courses heading so CSS can pin
   them (sticky) at the moment the first course card reaches the bottom of the
   screen. From there, scrolling slides the course cards up over them. */
export default function CoursesPin() {
  useEffect(() => {
    const stack = document.querySelector<HTMLElement>(".hf-stack");
    const flag = stack?.querySelector<HTMLElement>(".home-flagship");
    const head = stack?.querySelector<HTMLElement>(".home-courses .section-head");
    if (!stack || !flag || !head) return;
    const measure = () => {
      stack.style.setProperty("--pin-flag", `${flag.offsetHeight}px`);
      stack.style.setProperty("--pin-head", `${head.offsetHeight}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(flag);
    ro.observe(head);
    return () => ro.disconnect();
  }, []);
  return null;
}
