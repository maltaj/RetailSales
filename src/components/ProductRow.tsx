import Link from "next/link";
import { bestDeal, rand, scoreDeal, validityText } from "@/lib/deals";
import type { Offer, Product } from "@/lib/types";

/** The saving line under a price: teal only for real savings. */
export function SavingText({ offer }: { offer: Offer }) {
  const s = scoreDeal(offer);
  if (s.inflatedWas) return <span className="over">&ldquo;Was&rdquo; price inflated</span>;
  if (s.saving >= 0.05) return <span className="save">{Math.round(s.saving * 100)}% under usual</span>;
  if (s.level === "high") return <span className="over">Above usual</span>;
  return <span className="flat">Usual price</span>;
}

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const sourceText = (o: Offer, today: Date) =>
  o.validUntil
    ? `${o.source.toLowerCase()} ${lowerFirst(validityText(o, today).replace(/ \(.*\)$/, ""))}`
    : lowerFirst(validityText(o, today));
/** Pack size worth showing after the name: not "Same model", not a bare count. */
const packLabel = (size: string) => (size === "Same model" || /^\d+$/.test(size) ? "" : size);

/** One product in a list, showing its best honest deal. */
export function ProductRow({ product, offer, today }: { product: Product; offer?: Offer; today: Date }) {
  const o = offer ?? bestDeal(product);
  return (
    <Link className="row" href={`/p/${product.id}`}>
      <div className="main">
        <div className="name">{product.name} {packLabel(o.size)}</div>
        <div className="meta">{o.retailer}, {sourceText(o, today)}</div>
      </div>
      <div className="right">
        <div className="price">{rand(o.price)}</div>
        <SavingText offer={o} />
      </div>
    </Link>
  );
}
