/* Promo code settings that are safe to use in the browser. The codes
   themselves live in promoCodes.ts, which only the server imports. */

/** The promo box on the enrollment page is hidden after this moment. */
export const PROMO_ENDS_AT = "2026-12-19T23:59:59+05:00";

export interface AppliedPromo {
  code: string;
  /** Rupees off the first payment only. */
  amount: number;
}
