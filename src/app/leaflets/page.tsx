export const revalidate = 3600; // refresh "days left" hourly

import type { Metadata } from "next";
import { ProductRow } from "@/components/ProductRow";
import { getLeafletsByStore } from "@/lib/catalog";

export const metadata: Metadata = { title: "This week's leaflet specials" };

export default async function Leaflets() {
  const stores = await getLeafletsByStore();
  const today = new Date();
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>This week&rsquo;s leaflets</h1>
          <p className="lede">Printed, online and in-store specials, with the day each one ends.</p>
        </div>
      </section>
      <section className="sheet">
        <div className="wrap">
          {stores.map(([store, items]) => (
            <div key={store}>
              <div className="store-head">
                <h2>{store}</h2>
                <span className="meta">{items.length} special{items.length > 1 ? "s" : ""}</span>
              </div>
              <div className="rows">
                {items.map(({ product, offer }) => <ProductRow key={product.id} product={product} offer={offer} today={today} />)}
              </div>
            </div>
          ))}
          <p className="sample">Sample prices for now. Store names are real.</p>
        </div>
      </section>
    </>
  );
}
