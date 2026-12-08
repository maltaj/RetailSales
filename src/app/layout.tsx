import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Link from "next/link";
import { LogoIcon } from "@/components/icons";
import "./globals.css";

const font = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Cape Deals: compare Cape Town specials", template: "%s · Cape Deals" },
  description:
    "Search every Cape Town store's specials in one place, compared per litre or kilo, with a check on whether the special is really cheaper.",
};

export const viewport: Viewport = { themeColor: "#F2F5F7", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={font.className}>
      <body>
        <header className="top">
          <div className="wrap">
            <Link className="logo" href="/">
              <LogoIcon /> Cape Deals
            </Link>
            <nav>
              <Link href="/leaflets">Leaflets</Link>
              <Link href="/alerts">Alerts</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer>
          <div className="wrap">Cape Deals is a working name. Prices are made-up samples for now; store names are real.</div>
        </footer>
      </body>
    </html>
  );
}
