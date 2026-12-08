import type { Metadata } from "next";
import { getProducts } from "@/lib/catalog";
import { AlertList } from "./AlertList";

export const metadata: Metadata = { title: "My alerts", robots: { index: false } };

export default async function Alerts() {
  return (
    <div className="content">
      <h2>My alerts</h2>
      <p className="sub">Saved on this phone only, until WhatsApp sign-up is built.</p>
      <AlertList products={await getProducts()} />
    </div>
  );
}
