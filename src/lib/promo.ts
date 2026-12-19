/* Promo code settings that are safe to use in the browser. The codes
   themselves live in promoCodes.ts, which only the server imports. */

/** The promo box on the enrollment page is hidden after this moment. */
export const PROMO_ENDS_AT = "2026-12-19T23:59:59+05:00";

/** The advertised code, shown on the enrollment page until PROMO_ENDS_AT. */
export const PUBLIC_PROMO = { code: "7KSTRONG", percent: 70 };

export const isPromoLive = (now = Date.now()) => now <= Date.parse(PROMO_ENDS_AT);

/** Opens the enrollment form with the advertised code already applied. */
export const promoLink = (courseId: string) => `/enroll?course=${courseId}&plan=monthly&code=${PUBLIC_PROMO.code}`;

export interface AppliedPromo {
  code: string;
  /** Percent off the first month. Monthly plan only. */
  percent: number;
}

/** Rupees off the first payment; 0 when the plan does not qualify. */
export function promoDiscount(promo: AppliedPromo, planId: string, fee: number): number {
  return planId === "monthly" ? Math.round((fee * promo.percent) / 100) : 0;
}
