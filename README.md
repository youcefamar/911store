# Boutique 911

[العربية](README.ar.md) · [Français](README.fr.md)

Boutique 911 is a clothing shop for customers in Algeria. Shoppers can browse
the lookbook, compare colours, check measurements and order for home delivery
or pickup. The storefront opens in Arabic and also supports French and English.

## Running the shop

Use the dashboard to manage photos, stock by colour and size, size charts and
delivery rates. Start with the confirmation queue. Review the phone number's
order history and risk indicators, call the buyer and confirm the size, address
and total before dispatch. The courier collects payment on delivery.

## Local setup

1. Install Node.js 20.19 or later and run `npm ci` in this directory.
2. Create a dedicated Supabase project. Apply [the schema](supabase/schema.sql)
   in its SQL editor. Review the sample data section before using a live database.
3. Copy [the environment template](.env.example) to `.env`. Fill in the Supabase
   URL, publishable key and project ID. Keep private credentials on the server.
4. Run `npm run dev` on a trusted network. Open [setup](http://localhost:8080/setup)
   immediately to claim the owner account. Disable public signups in Supabase.
5. Set the store name to **Boutique 911**. Replace sample products and contact
   details, then verify shipping rates, size guides and return terms.

### Local Supabase with Docker Desktop

With Docker Desktop running, use `npx supabase start` from this directory
instead of creating a hosted project. The configuration uses Supabase CLI v3
(`[local_smtp]` for the test inbox). Run `npx supabase status` to find the
local API URL and publishable key. Use `openstore-dz` as the project ID.
On first setup, run [the schema](supabase/schema.sql) in the
[local Studio SQL editor](http://127.0.0.1:54323) before starting the shop.

## Before launch

Run `npm run check` for type checking, lint, tests, dependency checks and the
production build. Use an isolated test database for browser tests that place orders.

[Deployment](docs/DEPLOY.md) · [Shop features](docs/FEATURES.md) ·
[Database](docs/DATABASE.md) · [Security](SECURITY.md) · [License](LICENSE)
