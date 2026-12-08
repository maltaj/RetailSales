import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import { bestDeal, scoreDeal } from "./deals";
import type { Category, Offer, Product } from "./types";

/**
 * Every page reads products through these functions only.
 * Today they read sample data; later they will query the database,
 * and no page has to change.
 */

const normalise = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export async function getProducts(): Promise<Product[]> {
  return SAMPLE_PRODUCTS;
}

export async function getProduct(id: string): Promise<Product | undefined> {
  return SAMPLE_PRODUCTS.find((p) => p.id === id);
}

/** Every word must appear in the product's name, category, aliases or store names. */
export function matches(product: Product, query: string, category?: Category): boolean {
  if (category && product.category !== category) return false;
  const words = normalise(query).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const haystack = normalise(
    [product.name, product.category, product.aliases, ...product.offers.map((o) => o.retailer)].join(" "),
  );
  return words.every((w) => haystack.includes(w));
}

/** Search results, best honest saving first. */
export async function searchProducts(query: string, category?: Category): Promise<Product[]> {
  const rank = (p: Product) => {
    const s = scoreDeal(bestDeal(p));
    return s.inflatedWas ? -1 : s.saving;
  };
  return (await getProducts()).filter((p) => matches(p, query, category)).sort((a, b) => rank(b) - rank(a));
}

export async function getInflatedSpecials(): Promise<{ product: Product; offer: Offer }[]> {
  return (await getProducts()).flatMap((product) =>
    product.offers.filter((o) => scoreDeal(o).inflatedWas).map((offer) => ({ product, offer })),
  );
}

/** Leaflet and in-store specials grouped by store, the store with most specials first. */
export async function getLeafletsByStore(): Promise<[string, { product: Product; offer: Offer }[]][]> {
  const byStore = new Map<string, { product: Product; offer: Offer }[]>();
  for (const product of await getProducts()) {
    for (const offer of product.offers) {
      if (offer.source !== "Leaflet" && !(offer.validUntil && offer.source !== "Online")) continue;
      byStore.set(offer.retailer, [...(byStore.get(offer.retailer) ?? []), { product, offer }]);
    }
  }
  return [...byStore.entries()].sort((a, b) => b[1].length - a[1].length);
}
