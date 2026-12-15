# Contributing to Boutique 911

Start with [local setup](README.md). Use a dedicated test database.
For storefront changes, check Arabic, French and English on mobile.
For catalogue changes, check size guides, colour selection and stock.

## Before you open a pull request

```bash
npm run check
```

This runs typecheck, lint, unit tests, a dead-code scan and a production build. All must
pass. If you touch the database, also run:

```bash
npx supabase db advisors
```

## Rules that are not negotiable

- Max 250 lines per file, 120 per function. ESLint enforces it.
- Never commit `.env` files, API tokens, or database credentials.
- Database changes go in `supabase/schema.sql`, never through the Supabase console.
- If you touch layout, check Arabic RTL and both themes.
- Prices are computed on the server. Never trust a price from the browser.
- The platform never holds a shop owner's money. Do not propose a feature that makes it.

## Commit messages

```
feat(orders): add refusal reason field
fix(checkout): keep delivery fee visible after submit
docs(setup): clarify the Docker path in the README prompt
refactor: split OrderRow out of OrderList
test: cover the delivery fee calculator
```

## Database changes

`supabase/schema.sql` is the single source of truth. There are no migration files by
design, so that a shop owner can install with one paste.

- Read the existing schema before changing it.
- Every new table needs Row Level Security **and** a base `GRANT`. PostgREST checks
  grants before policies; without the grant you get a 401 that looks like a policy bug.
- Every policy needs a `WITH CHECK` clause, or a row can be updated into someone else's
  ownership.
- Wrap policy function calls in `(select fn())` so they evaluate once per statement
  instead of once per row.

## Reporting security issues

Do not open a public issue. See `SECURITY.md`.

## Licence

Contributions are accepted under AGPL-3.0-only, the same licence as the project.

## Copyright notice

© 2026 Sifeddine Mebarki. See [LICENSE](LICENSE).
