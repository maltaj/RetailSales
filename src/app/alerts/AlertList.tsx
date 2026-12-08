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
  if (!alerts.length) return <div className="empty">No alerts yet. Open any product and tap &ldquo;Tell me on WhatsApp when it drops&rdquo;.</div>;
  return (
    <div className="rows">
      {alerts.map((a) => {
        const p = products.find((x) => x.id === a.id);
        if (!p) return null;
        const best = cheapestOffer(p);
        const hit = best.price <= a.target;
        return (
          <Link key={a.id} className="row" href={`/p/${p.id}`}>
            <div className="main">
              <div className="name">{p.name}</div>
              <div className="meta">Alert below {rand(a.target)}</div>
            </div>
            <div className="right">
              <div className="price">{rand(best.price)}</div>
              {hit ? <span className="save">Price reached</span> : <span className="flat">Waiting for a drop</span>}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
