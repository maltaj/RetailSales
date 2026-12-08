import type { Offer, Product, Unit } from "./types";

/** A "was" price this far above the usual price is treated as inflated. */
export const INFLATED_WAS_RATIO = 1.12;

export type DealLevel = "great" | "good" | "normal" | "high";

export interface DealScore {
  /** Saving against the usual price: 0.2 means 20% cheaper than usual. */
  saving: number;
  level: DealLevel;
  label: string;
  /** True when the advertised "was" price is higher than the store's usual price. */
  inflatedWas: boolean;
}

export function unitPrice(offer: Offer): number {
  return offer.price / offer.quantity;
}

export function scoreDeal(offer: Offer): DealScore {
  const saving = (offer.usualPrice - offer.price) / offer.usualPrice;
  const inflatedWas =
    offer.wasPrice !== undefined && offer.wasPrice > offer.usualPrice * INFLATED_WAS_RATIO;
  if (saving >= 0.15) return { saving, level: "great", label: "Great deal", inflatedWas };
  if (saving >= 0.05) return { saving, level: "good", label: "Good deal", inflatedWas };
  if (saving > -0.04) return { saving, level: "normal", label: "Normal price", inflatedWas };
  return { saving, level: "high", label: "Above usual", inflatedWas };
}

/** Offers sorted cheapest per unit first. */
export function byUnitPrice(product: Product): Offer[] {
  return [...product.offers].sort((a, b) => unitPrice(a) - unitPrice(b));
}

export function cheapestOffer(product: Product): Offer {
  return byUnitPrice(product)[0];
}

/** The offer with the biggest honest saving. Offers with an inflated "was" price rank last. */
export function bestDeal(product: Product): Offer {
  const rank = (o: Offer) => {
    const s = scoreDeal(o);
    return s.inflatedWas ? -1 : s.saving;
  };
  return [...product.offers].sort((a, b) => rank(b) - rank(a))[0];
}

export function packSizeCount(product: Product): number {
  return new Set(product.offers.map((o) => o.size)).size;
}

const UNIT_NAMES: Record<Unit, string> = {
  L: "litre",
  kg: "kg",
  "100g": "100 g",
  nappy: "nappy",
  tablet: "tablet",
  battery: "battery",
  each: "item",
};

export function unitName(unit: Unit): string {
  return UNIT_NAMES[unit];
}

/** Formats rand the way South African shelves do: R7 999.00 */
export function rand(amount: number): string {
  const [whole, cents] = amount.toFixed(2).split(".");
  return "R" + whole.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + "." + cents;
}

export function parseDate(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function validityText(offer: Offer, today: Date): string {
  if (!offer.validUntil) {
    return offer.source === "Online" ? "Today's online price" : "Current price";
  }
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const end = parseDate(offer.validUntil);
  const days = Math.round((end.getTime() - start.getTime()) / 86_400_000);
  const date = end.toLocaleDateString("en-ZA", { day: "numeric", month: "short" });
  if (days < 0) return "Ended";
  if (days === 0) return "Ends today";
  return `Until ${date} (${days} day${days > 1 ? "s" : ""})`;
}
