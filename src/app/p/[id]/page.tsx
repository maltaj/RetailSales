export const revalidate = 3600; // refresh "days left" hourly

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertForm } from "@/components/AlertForm";
import { DealBadge } from "@/components/DealBadge";
import { PriceChart } from "@/components/PriceChart";
import { getProduct, getProducts } from "@/lib/catalog";
import { bestDeal, byUnitPrice, packSizeCount, rand, scoreDeal, unitName, unitPrice, validityText } from "@/lib/deals";
import { sampleHistory } from "@/lib/history";

type Params = Promise<{ id: string }>;

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const product = await getProduct((await params).id);
  if (!product) return {};
  const best = byUnitPrice(product)[0];
  return {
    title: `${product.name}: best price in Cape Town`,
    description: `${product.name} from ${rand(best.price)} at ${best.retailer}. Compare ${product.offers.length} Cape Town stores per ${unitName(product.unit)}.`,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const product = await getProduct((await params).id);
  if (!product) notFound();
  const offers = byUnitPrice(product);
  const best = offers[0];
  const deal = bestDeal(product);
  const each = product.unit === "each";
  const per = each ? "item" : unitName(product.unit);
  const sizes = packSizeCount(product);
  const today = new Date();
  const { points, usual } = sampleHistory(product);
  const [whole, cents] = rand(best.price).split(".");

  return (
    <div className="content">
      <Link className="back" href="/">← All deals</Link>
      <div className="phead">
        <div>
          <div className="meta">{product.category}</div>
          <h1>{product.name}</h1>
          <p>
            {product.offers.length} Cape Town stores, {sizes} pack size{sizes > 1 ? "s" : ""}.{" "}
            {each ? "Same model matched across stores." : `Compared per ${per} so a big pack and a small one can be compared fairly.`}
          </p>
          {deal === best ? (
            <DealBadge offer={best} />
          ) : (
            <p className="saving-note">
              Cheapest {each ? "" : `per ${per} `}is {best.retailer}. Biggest drop from its usual price:{" "}
              <b>{deal.retailer}, {Math.round(scoreDeal(deal).saving * 100)}% off</b>.
            </p>
          )}
        </div>
        <div className="shelf" aria-label="Best price">
          <small>Best buy{each ? "" : ` per ${per}`}: {best.retailer}</small>
          <div className="big">{whole}<sup>.{cents}</sup></div>
          <div className="per">{best.size}{each ? "" : ` · ${rand(unitPrice(best))}/${per}`}</div>
          <div className="note">
            {validityText(best, today)} · {best.source}
            {scoreDeal(best).saving >= 0.05 ? ` · ${rand(best.usualPrice - best.price)} below usual` : ""}
          </div>
        </div>
      </div>

      <h2>Every store, cheapest per {per} first</h2>
      <table className="stack">
        <thead>
          <tr><th>Store</th><th>Pack</th><th>Price</th><th>Per {per}</th><th>Deal check</th><th>Valid</th></tr>
        </thead>
        <tbody>
          {offers.map((o, i) => (
            <tr key={o.retailer + o.size} className={i ? "" : "best"}>
              <td data-l="Store"><b>{o.retailer}</b></td>
              <td data-l="Pack">{o.size}</td>
              <td data-l="Price" className="n">{rand(o.price)}{o.wasPrice && <><br /><s className="meta">{rand(o.wasPrice)}</s></>}</td>
              <td data-l={`Per ${per}`} className="n">{rand(unitPrice(o))}</td>
              <td data-l="Deal check"><DealBadge offer={o} /><div className="meta">usual {rand(o.usualPrice)}</div></td>
              <td data-l="Valid"><span className="meta">{validityText(o, today)} · {o.source}</span></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="two">
        <div>
          <h2>Lowest price, last 6 months</h2>
          <p className="sub">Weekly lowest price per {per} across these stores. Sample history.</p>
          <PriceChart points={points} usual={usual} unitLabel={per} />
        </div>
        <div>
          <h2>Tell me when it drops</h2>
          <p className="sub">Sign-up is only needed for alerts.</p>
          <AlertForm productId={product.id} productName={product.name} suggested={Math.floor(best.price * 0.9)} />
        </div>
      </div>
      <p className="why">
        How the deal check works: we compare each price with what that store usually charged over the last 90 days. If the store&rsquo;s
        &ldquo;was&rdquo; price is more than 12% above its usual price, we flag it.
      </p>
    </div>
  );
}
