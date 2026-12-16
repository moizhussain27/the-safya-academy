"use client";

import { useEffect, useState } from "react";
import { getEarlyBirdDaysRemaining, getPlanPricing, isEarlyBirdActive, type PlanPricing } from "./courses";

/**
 * Early Bird state for React components. The first render uses a stable
 * default (so server and client HTML match); the real Asia/Karachi
 * evaluation happens right after mount.
 */
export function useEarlyBird() {
  const [state, setState] = useState<{ active: boolean; daysLeft: number; now: Date | null }>({
    active: true,
    daysLeft: 2,
    now: null,
  });
  useEffect(() => {
    const now = new Date();
    setState({ active: isEarlyBirdActive(now), daysLeft: getEarlyBirdDaysRemaining(now), now });
  }, []);
  return state;
}

export function usePlanPricing(courseId: string, planId: string): PlanPricing | null {
  const { now } = useEarlyBird();
  // Before mount, evaluate as if Early Bird is active (matches the server render).
  return getPlanPricing(courseId, planId, now ?? new Date("2026-12-01T12:00:00+05:00"));
}
