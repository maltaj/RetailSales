"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { loadAlerts, type SavedAlert } from "@/components/alerts";
import { cheapestOffer, rand } from "@/lib/deals";
import type { Product } from "@/lib/types";

export function AlertList({ products }: { products: Product[] }) {
  const [alerts, setAlerts] = useState<SavedAlert[] | null>(null);
  useEffect(() => setAlerts(loadAlerts()), []);
  if (alerts === null) return null;
  if (!alerts.length) return <div className="empty">No alerts yet. Open any product and tap &ldquo;Set WhatsApp alert&rdquo;.</div>;
  return (
    <div className="grid">
      {alerts.map((a) => {
        const p = products.find((x) => x.id === a.id);
        if (!p) return null;
        const best = cheapestOffer(p);
        return (
          <Link key={a.id} className="card" href={`/p/${p.id}`}>
            <div>
              <h3>{p.name}</h3>
              <div className="meta">Alert below {rand(a.target)}</div>
            </div>
            <div>
              <div className="price">{rand(best.price)}</div>
              <div className="unit">{best.retailer}</div>
            </div>
            <div className="wide">
              {best.price <= a.target ? (
                <span className="tag t-great">Price reached, a message would go out</span>
              ) : (
                <span className="tag t-normal">Waiting for a drop</span>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
