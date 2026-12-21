import { getCourse, getPlanPricing } from "@/lib/courses";

/** The fee of a course with a single plan. SiteEffects refreshes it in the browser, so it stays right
    after the Early Bird deadline without a new build. */
export default function CampPrice({ id, part = "active" }: { id: string; part?: "active" | "regular" | "savings" }) {
  const plan = getCourse(id)!.pricing.monthly ? "monthly" : "onetime";
  const p = getPlanPricing(id, plan)!;
  const text = part === "active" ? p.formattedActive : part === "regular" ? p.formattedRegular : `Rs. ${p.savingsFromEarlyBird.toLocaleString("en-PK")}`;
  return <span data-price-course={id} data-price-plan={plan} data-price-part={part} suppressHydrationWarning>{text}</span>;
}
