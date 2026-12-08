import type { Metadata } from "next";
import { getProducts } from "@/lib/catalog";
import { AlertList } from "./AlertList";

export const metadata: Metadata = { title: "My alerts", robots: { index: false } };

export default async function Alerts() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>My alerts</h1>
          <p className="lede">Saved on this phone only, until WhatsApp sign-up is built.</p>
        </div>
      </section>
      <section className="sheet">
        <div className="wrap">
          <AlertList products={await getProducts()} />
        </div>
      </section>
    </>
  );
}
