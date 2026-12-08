export const revalidate = 3600; // refresh "days left" hourly

import type { Metadata } from "next";
import Link from "next/link";
import { DealBadge } from "@/components/DealBadge";
import { getLeafletsByStore } from "@/lib/catalog";
import { rand, validityText } from "@/lib/deals";

export const metadata: Metadata = { title: "This week's leaflet specials" };

export default async function Leaflets() {
  const stores = await getLeafletsByStore();
  const today = new Date();
  return (
    <div className="content">
      <p className="sample">Prices are made up for now. Store names are real.</p>
      <h2>This week&rsquo;s leaflets and in-store specials</h2>
      <p className="sub">Specials from printed and online leaflets, with the dates they run.</p>
      <div className="grid">
        {stores.map(([store, items]) => (
          <section key={store} className="card block">
            <div className="store">
              <h3>{store}</h3>
              <span className="meta">{items.length} special{items.length > 1 ? "s" : ""}</span>
            </div>
            {items.map(({ product, offer }) => (
              <Link key={product.id} className="row" href={`/p/${product.id}`}>
                <span>
                  <b>{product.name}</b>
                  <br />
                  <span className="meta">{offer.size} · {validityText(offer, today)}</span>
                  <br />
                  <DealBadge offer={offer} />
                </span>
                <span className="price small">{rand(offer.price)}</span>
              </Link>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
