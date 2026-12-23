# Engineering decisions

These decisions explain the constraints behind [911store's architecture](ARCHITECTURE.md).
Keep the numbered entries stable and record any replacement in a new entry.

## 1. One shop per database

Each installation has a single catalogue, stock record per variant and order
queue. Database policies separate public access from staff and owner operations.

## 2. License

The project retains the [AGPL-3.0-only license](../LICENSE) of OpenStore DZ.

## 3. Server rendering

Shared product links need a title and preview in the initial HTML. TanStack Start
renders pages on the server, which requires a server runtime for deployment.

## 4. A single schema file

One [SQL file](../supabase/schema.sql) sets up tables, functions, grants, policies
and sample data. This simplifies installation. Recovery depends on a tested backup
because the project has no migration rollback scripts.

## 5. Cash on delivery

The courier collects payment. The platform never holds funds. Any future online
payment support must use the shop owner's own provider account.

## 6. Delivery integration

Keep carrier-specific handling separate from checkout. The
[Guepex reference](skills/yalidine-integration/README.md) documents the integration.
The webhook runs in a Supabase Edge Function so verification stays server-side.

## 7. Clothing storefront

A monochrome lookbook puts product photography first. Use Cairo for Arabic,
Cormorant Garamond for display headings and Inter for Latin body text. Keep
the cart reachable on narrow phones. See the [design guide](DESIGN.md).

## 8. npm workflow

Use npm for installation and verification so local development and CI share
the same commands. Run `npm run check` before committing.

## 9. File and function limits

A [local ESLint plugin](../eslint-rules/index.mjs) enforces the project limits
of 250 lines per file and 120 per function. See [exceptions](../AGENTS.md).

## 10. Nitro deployment

The Nitro Vercel preset packages the server build. The original decision accepted
a beta dependency. If the preset becomes unusable, the fallback under consideration
is client rendering with product pages generated at build time.

## 11. Size guide editor

Measurements need units and instructions. Staff edit a grid, include units in
the column labels and explain how to measure. Spreadsheet paste lets a shop
reuse existing charts. [Grid tests](../src/lib/size-guide-grid.test.ts) cover
editing and pasting uneven rows.

## 12. Signed order exports

An optional database trigger queues a request through `pg_net` for each enabled
destination on order creation or status change. Checkout can finish without
waiting for a spreadsheet response.

The receiver verifies an HMAC-SHA256 signature over the raw body. The sender
includes it in a header and a query parameter for the Apps Script receiver.
Export settings are owner-only. A queued log entry records submission, so check
the receiver for delivery. See the [Google Sheets guide](GOOGLE_SHEETS.md).
