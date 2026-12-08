import { cheapestOffer, unitPrice } from "./deals";
import type { Product } from "./types";

/**
 * Sample 26-week price history (lowest price per unit each week).
 * Made up but repeatable, so the chart looks the same on every visit.
 * Replaced by real price observations from the database later.
 */
export function sampleHistory(product: Product): { points: number[]; usual: number } {
  const best = cheapestOffer(product);
  let seed = [...product.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
  const random = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296;
  const usual = unitPrice(best) * (best.usualPrice / best.price);
  const points: number[] = [];
  for (let i = 0; i < 25; i++) {
    let v = usual * (1 + (random() - 0.5) * 0.06);
    if (random() < 0.15) v *= 0.9;
    points.push(v);
  }
  points.push(unitPrice(best));
  return { points, usual };
}
