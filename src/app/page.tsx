import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { getInflatedSpecials, searchProducts } from "@/lib/catalog";
import { rand, scoreDeal } from "@/lib/deals";
import { CATEGORIES, type Category } from "@/lib/types";

type Search = Promise<{ q?: string; cat?: string }>;

export default async function Home({ searchParams }: { searchParams: Search }) {
  const { q = "", cat } = await searchParams;
  const category = CATEGORIES.includes(cat as Category) ? (cat as Category) : undefined;
  const results = await searchProducts(q, category);
  const browsing = !q && !category;
  const inflated = browsing ? await getInflatedSpecials() : [];
  const chipHref = (c?: Category) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (c) p.set("cat", c);
    const s = p.toString();
    return s ? `/?${s}` : "/";
  };

  return (
    <>
      <section className="hero">
        <h1>Find the best deal in Cape Town before you drive there</h1>
        <p>Every store&rsquo;s specials in one search, compared per litre or kilo, with a check on whether the &ldquo;special&rdquo; is really cheaper.</p>
        <form className="sbox" role="search" action="/">
          <input name="q" type="search" defaultValue={q} placeholder="Try coke, nappies, sugar, TV…" aria-label="Search products" />
          {category && <input type="hidden" name="cat" value={category} />}
          <button>Search</button>
        </form>
        <div className="chips">
          <Link className={`chip${category ? "" : " on"}`} href={chipHref()}>All</Link>
          {CATEGORIES.map((c) => (
            <Link key={c} className={`chip${c === category ? " on" : ""}`} href={chipHref(c)}>{c}</Link>
          ))}
        </div>
      </section>

      <div className="content">
        <p className="sample">Prices are made up for now. Store names are real.</p>
        {browsing ? (
          <>
            <h2>Best real deals this week</h2>
            <p className="sub">Ranked by how far below each product&rsquo;s usual 90-day price it is, not by the store&rsquo;s own &ldquo;save&rdquo; sticker.</p>
          </>
        ) : (
          <h2>
            {results.length} result{results.length !== 1 ? "s" : ""}
            {q ? ` for “${q}”` : ""}
            {category ? ` in ${category}` : ""}
          </h2>
        )}
        {results.length ? (
          <div className="grid">{results.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        ) : (
          <div className="empty">Nothing matches yet. Try another word, or a different category.</div>
        )}

        {inflated.length > 0 && (
          <>
            <h2>Specials that aren&rsquo;t what they seem</h2>
            <p className="sub">The &ldquo;was&rdquo; price is higher than anything this store charged in the last 90 days.</p>
            <div className="grid">
              {inflated.map(({ product, offer }) => (
                <Link key={product.id + offer.retailer} className="card" href={`/p/${product.id}`}>
                  <div>
                    <h3>{product.name}</h3>
                    <div className="meta">{offer.retailer} · {offer.size}</div>
                  </div>
                  <div>
                    <div className="price">{rand(offer.price)}</div>
                    <div className="unit">&ldquo;was&rdquo; {rand(offer.wasPrice!)}</div>
                  </div>
                  <div className="meta wide">
                    Usual price {rand(offer.usualPrice)}: real saving {Math.max(0, Math.round(scoreDeal(offer).saving * 100))}%, not{" "}
                    {Math.round(((offer.wasPrice! - offer.price) / offer.wasPrice!) * 100)}%
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
