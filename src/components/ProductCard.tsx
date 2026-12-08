import Link from "next/link";
import { bestDeal, cheapestOffer, packSizeCount, rand, unitName, unitPrice } from "@/lib/deals";
import type { Product } from "@/lib/types";
import { DealBadge } from "./DealBadge";

export function ProductCard({ product }: { product: Product }) {
  const cheapest = cheapestOffer(product);
  const deal = bestDeal(product);
  const sizes = packSizeCount(product);
  const each = product.unit === "each";
  return (
    <Link className="card" href={`/p/${product.id}`}>
      <div>
        <h3>{product.name}</h3>
        <div className="meta">
          {product.offers.length} stores · {sizes} pack size{sizes > 1 ? "s" : ""} matched
        </div>
      </div>
      <div>
        <div className="price">{rand(cheapest.price)}</div>
        <div className="unit">{each ? "lowest" : `${rand(unitPrice(cheapest))}/${unitName(product.unit)}`}</div>
      </div>
      <div className="meta wide">
        Cheapest{each ? "" : ` per ${unitName(product.unit)}`}: <b>{cheapest.retailer}</b>, {cheapest.size}
      </div>
      <div className="wide">
        <DealBadge offer={deal} />
        {deal !== cheapest && <span className="meta"> at {deal.retailer}</span>}
      </div>
    </Link>
  );
}
