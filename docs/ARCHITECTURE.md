# How 911store works

One installation serves one shop. The storefront and staff dashboard share
a React application and a Supabase database.

## From a product link to checkout

1. TanStack Start matches a file in [routes](../src/routes/). The
   [homepage loader](../src/routes/index.tsx) prefetches settings, reviews
   and the first catalogue page for server rendering. The
   [product route](../src/routes/product.$slug.tsx) builds page metadata for shared links.
2. TanStack Query manages cached data in the browser. The shopper can change
   variants, consult the size guide and add items to a local cart.
3. [Checkout](../src/routes/checkout.tsx) submits customer details, variant IDs
   and quantities. PostgreSQL validates the order and calculates the total.
4. The shopper receives a tracking link. The [dashboard](../src/routes/admin.index.tsx)
   puts pending orders in a queue for phone confirmation.

## Access and integrations

- The browser connects to Supabase with a publishable key. Database grants,
  row-level security and narrowly scoped functions control data access.
- Staff sign in through Supabase Auth. Membership in `admin_users` determines
  access to shop operations. Owner-only settings include export destinations.
- The [Guepex webhook](../supabase/functions/guepex-webhook/index.ts) runs
  separately as an Edge Function. It handles the subscription challenge and
  verifies signed delivery events. Keep privileged credentials on the server.
- Optional [spreadsheet exports](GOOGLE_SHEETS.md) queue signed requests
  after order creation and status changes. The courier collects payment.

## Running the app

[Vite configuration](../vite.config.ts) selects Nitro's Vercel preset.
[Deployment](DEPLOY.md) covers the build and service configuration.
See [database design](DATABASE.md) for order integrity and [decisions](DECISIONS.md)
for the trade-offs behind the architecture.
