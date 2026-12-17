"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/**
 * Framer Motion for the Scratch page: only the small DOM animation feature set
 * is loaded (components use `m`, not `motion`), and the visitor's
 * reduced-motion setting is respected everywhere.
 */
export default function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
