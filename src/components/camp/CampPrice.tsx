import { PromoAmount } from "./PromoFee";
import { CAMP_DATES_LABEL, CAMP_EARLY_BIRD_LABEL, CAMP_ID, campFromPrice, formatPKR, getCourse, getPlanPricing, type PlanId } from "@/lib/courses";

/** The fee of a course: monthly where it has a monthly plan, unless another plan is asked for. SiteEffects refreshes it in the browser, so it stays right
    after the Early Bird deadline without a new build. */
export default function CampPrice({ id, part = "active", plan = getCourse(id)!.pricing.monthly ? "monthly" : "onetime" }: { id: string; plan?: PlanId; part?: "active" | "regular" | "savings" }) {
  const p = getPlanPricing(id, plan)!;
  const text = part === "active" ? p.formattedActive : part === "regular" ? p.formattedRegular : `Rs. ${p.savingsFromEarlyBird.toLocaleString("en-PK")}`;
  return <span data-price-course={id} data-price-plan={plan} data-price-part={part} suppressHydrationWarning>{text}</span>;
}

/** The lowest fee of one Winter Camp course, for "from Rs. ..." lines. Refreshed the same way. */
export function CampFrom() {
  return <PromoAmount usual={campFromPrice()}><span data-camp-from="" suppressHydrationWarning>{formatPKR(campFromPrice())}</span></PromoAmount>;
}

/** The camp in four short facts: who, when, how, and what one course costs. */
export function CampFacts() {
  const c = getCourse(CAMP_ID)!;
  return (
    <ul className="wc-facts">
      <li><b>Ages {c.enrollment.minAge}–{c.enrollment.maxAge}</b><span>No coding experience needed</span></li>
      <li><b>{CAMP_DATES_LABEL}</b><span>Live online, 6 to 8 PM</span></li>
      <li><b>From <CampFrom /></b><span>a course · pick any two or all three</span></li>
      <li className="is-eb" data-early-bird-only="" data-eb-course={CAMP_ID}><b>Early Bird fees</b><span>until {CAMP_EARLY_BIRD_LABEL}</span></li>
    </ul>
  );
}
