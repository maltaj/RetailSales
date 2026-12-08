import { scoreDeal } from "@/lib/deals";
import type { Offer } from "@/lib/types";

export function DealBadge({ offer }: { offer: Offer }) {
  const s = scoreDeal(offer);
  if (s.inflatedWas) return <span className="tag t-fake">&ldquo;Was&rdquo; price inflated</span>;
  const pct = Math.round(s.saving * 100);
  return (
    <span className={`tag t-${s.level}`}>
      {s.label}
      {s.saving >= 0.05 ? ` · ${pct}% off usual` : ""}
    </span>
  );
}
