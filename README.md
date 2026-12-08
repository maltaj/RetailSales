# Cape Deals (working name)

A website where Cape Town shoppers search a product and see the best deal across stores,
compared fairly per litre or kilo, with a check on whether a "special" is really cheaper.

**Status:** early version with made-up sample prices. No real retailer data is collected yet.

## What works now

- **Search** across all categories, using the words shoppers use ("pap", "coke", "nappies").
- **Pack-size matching:** each product lists every store and pack size, cheapest per unit first.
- **Deal check:** each price is compared with that store's usual 90-day price. A "was" price more
  than 12% above the usual price is flagged as inflated.
- **Leaflets:** this week's specials for each store, with the dates they run.
- **Alerts:** a WhatsApp alert form (saved on the phone only for now; nothing is sent).
- **Installable:** shoppers can add it to their home screen like an app.

## How it's built

| Part | Choice | Why |
| --- | --- | --- |
| Website | [Next.js](https://nextjs.org) (React, TypeScript) | Fast pages that Google can index; the same code can later sit behind native apps |
| Hosting | Vercel (planned) | Free to start, deploys every change automatically |
| Database | Postgres on Supabase (planned), draft in [`db/schema.sql`](db/schema.sql) | Keeps every price seen, for history and the deal check |
| Alerts | WhatsApp Business API (planned) | Where South African shoppers already are |

Code map:

- `src/lib/deals.ts`: price per unit, deal check, formatting. The heart of the product.
- `src/lib/catalog.ts`: the only place pages get products from. Swap sample data for the database here.
- `src/data/sample-products.ts`: made-up sample prices for 16 products.
- `src/app/`: the pages (search, product, leaflets, alerts).

## Running it on your computer

Needs [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev      # open http://localhost:3000
npm test         # checks the deal maths and search
```

## Data rules

Only collect from retailer sites where robots.txt and terms allow it, at the speed they ask for.
Takealot, Dis-Chem and aggregators come through partnerships, not scraping.
