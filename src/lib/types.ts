/** The unit we compare prices in, so different pack sizes can be compared fairly. */
export type Unit = "L" | "kg" | "100g" | "nappy" | "tablet" | "battery" | "each";

export type Category =
  | "Groceries"
  | "Household"
  | "Baby"
  | "Health & beauty"
  | "Electronics"
  | "Appliances";

/** Where an offer came from. Only sources a retailer allows are used. */
export type Source = "Leaflet" | "Online" | "In-store" | "Partner feed";

export interface Offer {
  retailer: string;
  /** Pack size as printed, e.g. "6 × 1 L". */
  size: string;
  /** Pack size in the product's comparison unit, e.g. 6 for "6 × 1 L". */
  quantity: number;
  price: number;
  /** The store's typical price for this pack over the last 90 days. */
  usualPrice: number;
  /** The "was" price the store advertises, if any. */
  wasPrice?: number;
  source: Source;
  /** Last day of a special, as YYYY-MM-DD. Empty for everyday prices. */
  validUntil?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  unit: Unit;
  /** Other words shoppers use, e.g. "pap" for maize meal. */
  aliases: string;
  offers: Offer[];
}

export const CATEGORIES: Category[] = [
  "Groceries",
  "Household",
  "Baby",
  "Health & beauty",
  "Electronics",
  "Appliances",
];
