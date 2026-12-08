import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>Page not found</h1>
        <p className="lede"><Link href="/">Back to search</Link></p>
      </div>
    </section>
  );
}
