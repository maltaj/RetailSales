import { describe, expect, it } from "vitest";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import { matches } from "./catalog";
import { bestDeal, cheapestOffer, rand, scoreDeal, unitPrice, validityText } from "./deals";
import type { Offer } from "./types";

const offer = (o: Partial<Offer>): Offer => ({
  retailer: "Test",
  size: "1 L",
  quantity: 1,
  price: 10,
  usualPrice: 10,
  source: "Online",
  ...o,
});
const product = (id: string) => SAMPLE_PRODUCTS.find((p) => p.id === id)!;

describe("deal check", () => {
  it("compares price per unit across pack sizes", () => {
    expect(unitPrice(offer({ price: 149, quantity: 5 }))).toBeCloseTo(29.8);
    expect(cheapestOffer(product("oil")).retailer).toBe("Makro");
  });

  it("grades savings against the store's usual price", () => {
    expect(scoreDeal(offer({ price: 8 })).level).toBe("great");
    expect(scoreDeal(offer({ price: 9.4 })).level).toBe("good");
    expect(scoreDeal(offer({ price: 10 })).level).toBe("normal");
    expect(scoreDeal(offer({ price: 11 })).level).toBe("high");
  });

  it("flags a 'was' price far above the usual price", () => {
    expect(scoreDeal(offer({ price: 8, wasPrice: 15 })).inflatedWas).toBe(true);
    expect(scoreDeal(offer({ price: 8, wasPrice: 11 })).inflatedWas).toBe(false);
  });

  it("never picks an inflated special as the best deal", () => {
    expect(bestDeal(product("oil")).retailer).not.toBe("Shoprite");
  });
});

describe("search", () => {
  it("finds products by the words shoppers use", () => {
    expect(matches(product("maize"), "pap")).toBe(true);
    expect(matches(product("coffee"), "nescafe")).toBe(true);
    expect(matches(product("coffee"), "nappies")).toBe(false);
    expect(matches(product("coke"), "", "Baby")).toBe(false);
  });
});

describe("formatting", () => {
  it("formats rand", () => expect(rand(7999)).toBe("R7 999.00"));
  it("describes how long a special runs", () => {
    const today = new Date(2026, 11, 8);
    expect(validityText(offer({ validUntil: "2026-12-14", source: "Leaflet" }), today)).toMatch(/6 days/);
    expect(validityText(offer({ validUntil: "2026-12-08", source: "Leaflet" }), today)).toBe("Ends today");
    expect(validityText(offer({}), today)).toBe("Today's online price");
  });
});
