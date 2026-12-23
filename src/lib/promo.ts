/* Promo code settings that are safe to use in the browser. The codes
   themselves live in promoCodes.ts, which only the server imports. */

import { CAMP_ID, feeParts, formatPKR, getPlanPricing, type CampPartId } from "./courses";

/** Quaid-e-Azam Day offer. The promo box on the enrollment page is hidden after this moment. */
export const PROMO_ENDS_AT = "2026-12-25T23:59:59+05:00";

/** The advertised code, shown on the enrollment page until PROMO_ENDS_AT. */
export const PUBLIC_PROMO = { code: "QUAID25", percent: 25 };

/** "today" or "tomorrow" in Pakistan time: the offer ends at the end of a day. */
export const promoEndDay = (msLeft: number) => (msLeft >= 86_400_000 ? "tomorrow" : "today");

export const isPromoLive = (now = Date.now()) => now <= Date.parse(PROMO_ENDS_AT);

/** Opens the enrollment form with the advertised code already applied. Without a course, the parent picks one there. */
export const promoLink = (courseId?: string) => `/enroll?${courseId ? `course=${courseId}&` : ""}plan=monthly&code=${PUBLIC_PROMO.code}`;

export interface AppliedPromo {
  code: string;
  /** Percent off the first month of a monthly plan, or off the Winter Camp fee. */
  percent: number;
}

/** Rupees off the first payment; 0 when the plan does not qualify (paying a monthly course in one go). */
export function promoDiscount(promo: AppliedPromo, p: { courseId: string; planId: string; activeAmount: number }): number {
  return p.planId === "monthly" || p.courseId === CAMP_ID ? Math.round((p.activeAmount * promo.percent) / 100) : 0;
}

/** feeParts(), with the advertised code taken off while it is live. */
export function offerFeeParts(courseId: string, now: Date, campParts?: CampPartId[]): ReturnType<typeof feeParts> {
  const usual = feeParts(courseId, now, campParts);
  const p = getPlanPricing(courseId, courseId === CAMP_ID ? "onetime" : "monthly", now, campParts);
  const off = p && isPromoLive(now.getTime()) ? promoDiscount(PUBLIC_PROMO, p) : 0;
  if (!p || !off) return usual;
  const monthly = p.planId === "monthly";
  return {
    ...usual,
    fee: formatPKR(p.activeAmount - off),
    per: monthly ? "first month" : usual.per,
    was: p.formattedRegular,
    offer: monthly ? `${PUBLIC_PROMO.percent}% off, then ${p.formattedActive}/month` : `${PUBLIC_PROMO.percent}% off with code ${PUBLIC_PROMO.code}`,
  };
}
