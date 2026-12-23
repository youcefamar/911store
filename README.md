# 911store

[العربية](README.ar.md) · [Français](README.fr.md) · [Architecture](docs/ARCHITECTURE.md) · [Code guide](docs/PROJECT_STRUCTURE.md)

911store is a full-stack clothing store for Algeria. Shoppers can check their
size, choose home delivery or pickup, and pay on delivery. Staff use a
confirmation queue to review each order and call the buyer before shipping.

The storefront opens in Arabic with a right-to-left layout. French and English
are also available.

## How an order works

1. **Choose a fit.** The shopper picks a colour and checks available sizes.
   For compatible size charts, the [size predictor](src/lib/sizing-predictor.ts)
   uses height, weight and fit preference to suggest a size.
2. **Check the total.** The shopper selects a wilaya, commune and delivery
   method. [PostgreSQL](supabase/schema.sql) calculates prices and delivery fees
   and saves the order and its items in one transaction.
3. **Confirm by phone.** Staff see [risk indicators](src/lib/order-risk.ts)
   such as previous refusals or an incomplete address. They confirm the size,
   address and total before dispatch. The buyer can track the order by link.

## Technology

| Layer | Tools |
| --- | --- |
| Storefront and dashboard | React, TypeScript, TanStack Start, Tailwind CSS |
| Data and access control | TanStack Query, Supabase Auth, PostgreSQL with row-level security |
| Delivery updates | Supabase Edge Functions and a Guepex webhook |
| Verification | Vitest, Playwright, ESLint, Knip |

## Run locally

Use Node.js 20.19 or later and a dedicated Supabase project.

1. Run `npm ci`.
2. Apply [schema.sql](supabase/schema.sql) in the project's SQL editor.
   It includes sample products and shop settings.
3. Copy [.env.example](.env.example) to `.env` and fill in the Supabase URL,
   publishable key and project ID.
4. Run `npm run dev` on a trusted network. **Claim the owner account immediately**
   at [localhost:8080/setup](http://localhost:8080/setup). Disable public signups
   after setup.
5. Set the shop name to **911store** and replace the sample contact details,
   products and delivery rates.

For local Supabase, start Docker Desktop and run `npx supabase start` and
`npx supabase status`. Use the local credentials and project ID `openstore-dz`
from [the local configuration](supabase/config.toml). Apply the schema in
[local Studio](http://127.0.0.1:54323) before starting the app.

## Verification and deployment

Run `npm run check` for type checking, linting, unit tests, unused code
detection and a production build. The [browser tests](e2e/README.md) can
create orders. Run them against an isolated test database.

[Features](docs/FEATURES.md) · [Database](docs/DATABASE.md) · [Design decisions](docs/DECISIONS.md) · [Demo setup](docs/DEMO.md) · [Deployment](docs/DEPLOY.md) · [Security](SECURITY.md)

## Credits and license

911store adapts [OpenStore DZ](https://github.com/Meykiio/openstore-dz)
by Sifeddine Mebarki for a clothing shop. See the [change log](docs/CHANGELOG.md)
and [AGPL-3.0-only license](LICENSE).
