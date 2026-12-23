import { COURSES, formatPKR, TEN_MONTHS_FEE } from "@/lib/courses";
import { promoFee } from "@/lib/promo";

/** Regular fees of Scratch (paid once) and Roblox (every month), bought separately. */
const SEPARATE = COURSES.scratch.pricing.onetime!.regular + COURSES["game-creator"].pricing.monthly!.regular * COURSES["game-creator"].durationMonths;

/** What the 10-month plan saves against those fees: with the promo code, then the usual saving (see PromoFee.tsx). */
export default function TenSaves({ perMonth }: { perMonth?: boolean }) {
  const saves = (fee: number) => formatPKR(Math.round((SEPARATE - fee) / (perMonth ? 10 : 1)));
  return <><span data-promo-only="">{saves(promoFee(TEN_MONTHS_FEE))}</span><span>{saves(TEN_MONTHS_FEE)}</span></>;
}
