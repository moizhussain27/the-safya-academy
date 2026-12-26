import Live from "@/components/Live";
import { isPromoLive, PUBLIC_PROMO } from "@/lib/promo";

/** What Scratch (4 months) and Roblox (6 months) cost when both are paid monthly at today's fees, or what the
    10-month plan saves against that. With the promo code first, then the usual amount (see PromoFee.tsx). */
export default function TenSaves({ of = "saves" }: { of?: "saves" | "both" | "scratch" | "game-creator" }) {
  return <>{isPromoLive() ? <span data-promo-only=""><Live of={`monthly:${of}:${PUBLIC_PROMO.percent}`} /></span> : null}<Live of={`monthly:${of}`} /></>;
}
