export const revalidate = 3600; // refresh "days left" hourly

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertForm } from "@/components/AlertForm";
import { BackIcon, CheckIcon, InfoIcon, WarnIcon } from "@/components/icons";
import { PriceChart } from "@/components/PriceChart";
import { getProduct, getProducts } from "@/lib/catalog";
import { byUnitPrice, packSizeCount, rand, scoreDeal, unitName, unitPrice, validityText } from "@/lib/deals";
import { sampleHistory } from "@/lib/history";
import type { Offer } from "@/lib/types";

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

const unitShort: Record<string, string> = { litre: "L", kg: "kg", "100 g": "100 g", nappy: "nappy", tablet: "tablet", battery: "battery" };
const article = (per: string) => (per === "100 g" ? "per 100 g" : `a ${per}`);

/** Plain-words verdict on the cheapest offer. */
function Verdict({ offer }: { offer: Offer }) {
  const s = scoreDeal(offer);
  const pct = Math.round(s.saving * 100);
  if (s.inflatedWas)
    return (
      <div className="note warn"><WarnIcon />
        <div><strong>Not really a special.</strong> The &ldquo;was {rand(offer.wasPrice!)}&rdquo; is inflated: {offer.retailer} usually charges {rand(offer.usualPrice)}.
          {pct > 0 ? ` The real saving is ${pct}%.` : ""}</div>
      </div>
    );
  if (s.saving >= 0.05)
    return (
      <div className="note good"><CheckIcon />
        <div><strong>A real deal.</strong> {pct}% below what {offer.retailer} usually charges ({rand(offer.usualPrice)}).
          {offer.wasPrice ? ` Their "was ${rand(offer.wasPrice)}" is close to honest.` : ""}</div>
      </div>
    );
  return (
    <div className="note plain"><InfoIcon />
      <div><strong>{s.level === "high" ? "Above the usual price." : "The usual price."}</strong> Still the cheapest here, but no special right now.
        Set an alert below to hear when it drops.</div>
    </div>
  );
}

export default async function ProductPage({ params }: { params: Params }) {
  const product = await getProduct((await params).id);
  if (!product) notFound();
  const offers = byUnitPrice(product);
  const best = offers[0];
  const each = product.unit === "each";
  const per = unitName(product.unit);
  const short = unitShort[per] ?? per;
  const sizes = packSizeCount(product);
  const today = new Date();
  const { points, usual } = sampleHistory(product);
  const maxUnit = Math.max(...offers.map(unitPrice));
  const dated = (o: Offer) => (o.validUntil ? "until" + validityText(o, today).replace(/ \(.*\)$/, "").slice(5) : ({ Online: "online price", "Partner feed": "partner price", "In-store": "in store", Leaflet: "leaflet price" } as const)[o.source]);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <Link className="back" href="/"><BackIcon /> All deals</Link>
          <p className="verdict-for">{product.name}{each ? "" : `, ${sizes} pack size${sizes > 1 ? "s" : ""} compared`}</p>
          <h1 className="verdict">{each ? rand(best.price) : `${rand(unitPrice(best))} ${article(per)}`}</h1>
          <p className="where">at {best.retailer}{each ? "" : `, ${rand(best.price)} for ${best.size}`}, {dated(best)}</p>
          <Verdict offer={best} />
        </div>
      </section>

      <section className="sheet">
        <div className="wrap">
          <h2>Every store, {each ? "same model" : `per ${per}`}</h2>
          <p className="sub">Cheapest first. Bars show {each ? "price" : `price per ${per}`}.</p>
          {offers.map((o, i) => {
            const s = scoreDeal(o);
            const diff = unitPrice(o) - unitPrice(best);
            return (
              <div key={o.retailer + o.size} className="ladder">
                <div className="top-line">
                  <div className="store">{o.retailer}</div>
                  <div className="per">{rand(unitPrice(o))}{!each && <small> /{short}</small>}</div>
                </div>
                <div className={`bar${i ? "" : " best"}`} style={{ width: `${Math.max(8, (unitPrice(o) / maxUnit) * 100)}%` }} />
                <div className="bottom-line">
                  <span>{each ? "" : `${o.size} for ${rand(o.price)}, `}{dated(o)}{o.wasPrice ? `, "was" ${rand(o.wasPrice)}` : ""}</span>
                  {i === 0 ? (
                    <span className="tagline">Cheapest</span>
                  ) : s.inflatedWas ? (
                    <span className="tagline warn">&ldquo;Was&rdquo; price inflated</span>
                  ) : (
                    <span>+{rand(diff)}{each ? "" : ` /${short}`}</span>
                  )}
                </div>
              </div>
            );
          })}

          <div className="section">
            <h2>Lowest price, last 6 months</h2>
            <p className="sub">Weekly lowest {each ? "price" : `price per ${per}`} across these stores. Sample history.</p>
            <PriceChart points={points} usual={usual} unitLabel={short} />
          </div>

          <div className="section">
            <h2>Hear when it drops</h2>
            <p className="sub">Sign-up is only needed for alerts.</p>
            <AlertForm productId={product.id} productName={product.name} suggested={Math.floor(best.price * 0.9)} />
          </div>

          <p className="how">
            How the deal check works: we compare each price with what that store usually charged over the last 90 days.
            If a store&rsquo;s &ldquo;was&rdquo; price is more than 12% above its usual price, we flag it.
          </p>
        </div>
      </section>
    </>
  );
}
