-- Draft database design (Postgres, e.g. Supabase). Not live yet.
-- Products are matched across stores; every price we see is kept, so we can
-- show price history and spot inflated "was" prices.

create table retailers (
  id            text primary key,          -- 'checkers', 'pick-n-pay'
  name          text not null,
  data_source   text not null,             -- 'public-site' | 'partner-feed' | 'leaflet'
  crawl_rules   text                       -- e.g. 'robots: 1 page/10s, 04:00-08:45 UTC'
);

create table products (
  id            text primary key,          -- 'iwisa-super-maize-meal'
  name          text not null,
  brand         text,
  category      text not null,
  compare_unit  text not null,             -- 'L' | 'kg' | '100g' | 'each' ...
  aliases       text not null default ''   -- 'pap mealie meal'
);

-- One row per product, store and pack size (a "listing").
create table listings (
  id            bigint generated always as identity primary key,
  product_id    text not null references products(id),
  retailer_id   text not null references retailers(id),
  size_label    text not null,             -- '6 × 1 L'
  quantity      numeric not null,          -- 6, in the product's compare_unit
  retailer_sku  text,                      -- the store's own product code
  url           text,
  unique (retailer_id, retailer_sku)
);

-- Every price we observe, kept forever. "Usual price" = median of the last 90 days.
create table price_observations (
  id            bigint generated always as identity primary key,
  listing_id    bigint not null references listings(id),
  seen_at       timestamptz not null default now(),
  price         numeric not null,
  was_price     numeric,
  source        text not null,             -- 'Leaflet' | 'Online' | 'In-store' | 'Partner feed'
  valid_from    date,
  valid_until   date
);
create index on price_observations (listing_id, seen_at desc);

-- Price-drop alerts. Phone numbers are personal data: keep them only with consent (POPIA).
create table alerts (
  id            bigint generated always as identity primary key,
  product_id    text not null references products(id),
  whatsapp      text not null,
  target_price  numeric not null,
  consent_at    timestamptz not null,
  created_at    timestamptz not null default now(),
  last_sent_at  timestamptz
);
