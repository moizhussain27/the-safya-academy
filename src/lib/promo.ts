/* Promo code settings that are safe to use in the browser. The codes
   themselves live in promoCodes.ts, which only the server imports. */

import { CAMP_ID, enrollHref, feeParts, formatPKR, getPlanPricing, TEN_MONTHS_ID, type CampPartId } from "./courses";

/** Quaid-e-Azam Day offer. The promo box on the enrollment page is hidden after this moment. */
export const PROMO_ENDS_AT = "2026-12-25T23:59:59+05:00";

/** The advertised code, shown on the enrollment page until PROMO_ENDS_AT. */
export const PUBLIC_PROMO = { code: "QUAID25", percent: 25 };

/** "today" or "tomorrow" in Pakistan time: the offer ends at the end of a day. */
export const promoEndDay = (msLeft: number) => (msLeft >= 86_400_000 ? "tomorrow" : "today");

export const isPromoLive = (now = Date.now()) => now <= Date.parse(PROMO_ENDS_AT);

/** Opens the enrollment form with the advertised code already applied. Without a course, the parent picks one there. */
export const promoLink = (courseId?: string) => courseId === TEN_MONTHS_ID ? enrollHref(courseId) : `/enroll?${courseId ? `course=${courseId}&` : ""}plan=monthly&code=${PUBLIC_PROMO.code}`;

export interface AppliedPromo {
  code: string;
  /** Percent off every payment of the course: each month of a monthly plan, or the whole one-time fee. */
  percent: number;
}

/** Rupees off one payment. On a monthly plan the same amount comes off every month. */
export const promoDiscount = (promo: AppliedPromo, p: { activeAmount: number }) => Math.round((p.activeAmount * promo.percent) / 100);

/** A fee with the advertised code taken off. */
export const promoFee = (rupees: number) => rupees - promoDiscount(PUBLIC_PROMO, { activeAmount: rupees });

/** feeParts(), with the advertised code taken off while it is live. */
export function offerFeeParts(courseId: string, now: Date, campParts?: CampPartId[]): ReturnType<typeof feeParts> {
  const usual = feeParts(courseId, now, campParts);
  const p = getPlanPricing(courseId, courseId === CAMP_ID ? "onetime" : "monthly", now, campParts);
  if (!p || !isPromoLive(now.getTime())) return usual;
  const monthly = p.planId === "monthly";
  return {
    ...usual,
    fee: formatPKR(promoFee(p.activeAmount)),
    was: p.formattedRegular,
    offer: monthly ? `${PUBLIC_PROMO.percent}% off every month` : `${PUBLIC_PROMO.percent}% off with code ${PUBLIC_PROMO.code}`,
  };
}
