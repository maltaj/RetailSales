import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Cape Deals: compare Cape Town specials", template: "%s · Cape Deals" },
  description:
    "Search every Cape Town store's specials in one place, compared per litre or kilo, with a check on whether the special is really cheaper.",
};

export const viewport: Viewport = { themeColor: "#0a2f6b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={archivo.className}>
      <body>
        <header className="top">
          <div className="bar">
            <Link className="logo" href="/">
              <i>R</i> Cape Deals
            </Link>
            <nav>
              <Link href="/">Search</Link>
              <Link href="/leaflets">Leaflets</Link>
              <Link href="/alerts">My alerts</Link>
            </nav>
          </div>
        </header>
        <div className="sample">Early version with made-up sample prices. Store names are real, prices and dates are not.</div>
        <main>{children}</main>
        <footer>Cape Deals is a working name.</footer>
      </body>
    </html>
  );
}
