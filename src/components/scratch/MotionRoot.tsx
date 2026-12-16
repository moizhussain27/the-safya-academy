"use client";

import { MotionConfig } from "framer-motion";

/** Framer Motion respects the visitor's reduced-motion setting everywhere on the page. */
export default function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
