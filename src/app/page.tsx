import Link from "next/link";
import { WarnIcon, SearchIcon } from "@/components/icons";
import { ProductRow } from "@/components/ProductRow";
import { getInflatedSpecials, searchProducts } from "@/lib/catalog";
import { rand } from "@/lib/deals";
import { CATEGORIES, type Category } from "@/lib/types";

type Search = Promise<{ q?: string; cat?: string; all?: string }>;
const TOP = 6;

export default async function Home({ searchParams }: { searchParams: Search }) {
  const { q = "", cat, all } = await searchParams;
  const category = CATEGORIES.includes(cat as Category) ? (cat as Category) : undefined;
  const results = await searchProducts(q, category);
  const browsing = !q && !category;
  const shown = browsing && !all ? results.slice(0, TOP) : results;
  const inflated = browsing ? await getInflatedSpecials() : [];
  const today = new Date();
  const chipHref = (c?: Category) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (c && c !== category) p.set("cat", c);
    const s = p.toString();
    return s ? `/?${s}` : "/";
  };

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>What are you buying this week?</h1>
          <p className="lede">We compare every Cape Town store per litre and per kilo, and tell you if the special is real.</p>
          <form className="search" role="search" action="/">
            <SearchIcon />
            <label htmlFor="q" className="sr">Search products</label>
            <input id="q" name="q" type="search" defaultValue={q} placeholder="Coke, nappies, sugar, TV…" />
            {category && <input type="hidden" name="cat" value={category} />}
            <button className="btn">Search</button>
          </form>
          <div className="chips">
            {CATEGORIES.map((c) => (
              <Link key={c} className={`chip${c === category ? " on" : ""}`} href={chipHref(c)}>{c}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sheet">
        <div className="wrap">
          {browsing ? (
            <>
              <h2>Real savings this week</h2>
              <p className="sub">Measured against each store&rsquo;s usual price over 90 days</p>
            </>
          ) : (
            <>
              <h2>
                {results.length} result{results.length !== 1 ? "s" : ""}
                {q ? ` for “${q}”` : ""}
                {category ? ` in ${category}` : ""}
              </h2>
              <p className="sub">Each shows its best honest deal. Tap one to compare every store.</p>
            </>
          )}
          <div className="rows">
            {results.length ? (
              shown.map((p) => <ProductRow key={p.id} product={p} today={today} />)
            ) : (
              <div className="empty">Nothing matches yet. Try another word, or a different category.</div>
            )}
          </div>
          {shown.length < results.length && (
            <Link className="more" href="/?all=1">See all {results.length} products</Link>
          )}

          {inflated.map(({ product, offer }) => (
            <Link key={product.id + offer.retailer} href={`/p/${product.id}`} className="note warn">
              <WarnIcon />
              <div>
                <strong>Not really a special.</strong> {offer.retailer}&rsquo;s {product.name} says &ldquo;was {rand(offer.wasPrice!)}&rdquo;,
                but it usually sells for {rand(offer.usualPrice)}.
              </div>
            </Link>
          ))}
          <p className="sample">Sample prices for now. Store names are real.</p>
        </div>
      </section>
    </>
  );
}
