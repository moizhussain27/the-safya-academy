/* SERVER ONLY: import this from API routes, never from a component. */
import { PROMO_ENDS_AT, PUBLIC_PROMO, type AppliedPromo } from "./promo";

const CODES: Record<string, { percent: number; endsAt: string }> = {
  [PUBLIC_PROMO.code]: { percent: PUBLIC_PROMO.percent, endsAt: PROMO_ENDS_AT },
  "7KSTRONG": { percent: 70, endsAt: "2026-12-20T23:59:59+05:00" }, // ended: kept so parents see "expired"
};

/* A parent who applied the code in time may still be paying at midnight,
   so a registration is accepted with the code for a little longer. */
export const SUBMIT_GRACE_MS = 60 * 60_000;

export type PromoResult =
  | { ok: true; promo: AppliedPromo }
  | { ok: false; reason: "unknown" | "expired" };

export function checkPromo(raw: string, now: Date = new Date(), graceMs = 0): PromoResult {
  const code = raw.toUpperCase().replace(/\s+/g, "");
  const found = Object.hasOwn(CODES, code) ? CODES[code] : undefined;
  if (!found) return { ok: false, reason: "unknown" };
  if (now.getTime() > Date.parse(found.endsAt) + 999 + graceMs) return { ok: false, reason: "expired" };
  return { ok: true, promo: { code, percent: found.percent } };
}
