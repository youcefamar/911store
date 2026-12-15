# Boutique 911 roadmap

Prioritize accurate delivery choices, size selection and order confirmation. Verify the full shopping journey before launch.

## Phase B — Algeria-specific

### B1. Stopdesk (pickup point) — highest remaining item ✔ DONE (2026-10-22)

Guepex charges less for delivery to a stopdesk than to a home, and in Algeria
many buyers prefer it: no waiting at home, no missed courier, lower fee. Not
offering it means either overcharging buyers or absorbing the difference.

- Add `delivery_method` to orders (`home` | `stopdesk`).
- Sync Guepex centres per wilaya into a `pickup_points` table (server function,
  cached), so the buyer picks a real one by name.
- Two fees per zone: home and stopdesk.
- Pass `is_stopdesk: true` and the centre id when creating the parcel.

### B2. Commune picker instead of free text ✔ DONE (2026-10-22)

`orders.commune` is free text today, and `to_commune_name` goes straight to the
carrier, which matches on an exact string. A typo is a rejected parcel. Guepex
exposes `/communes` per wilaya; fetch and cache, and let the buyer pick.

### B3. WhatsApp order ✔ DONE

WhatsApp is how a large share of Algerian commerce actually happens. A buyer who
is unsure will not fill a form; they will send a message. A prefilled
`wa.me` link carrying the product and the cart turns that hesitation into an
order, and costs nothing to maintain.

Shipped on the product page, carrying the product, variant, quantity and page URL.
Fixing it surfaced a real bug: the stored number was being passed to `wa.me`
unmodified, so an owner typing the local form `0555123456` produced a link that
resolved to nobody. Numbers are now normalised, with unit tests for the four forms
an owner or a seed actually produces.

### B4. Sale prices ✔ DONE (2026-10-22)

`product_variants.compare_at_price` exists and the design system already has
`.pc-price-old` and `.pc-flag.sale` styling. Missing: an admin input, and the
storefront rendering the strike-through and the saving.

### B5. Fee preview on the product page

A buyer choosing between two products wants to know the delivered cost before
committing. Showing `price + delivery to your wilaya` once a wilaya is known
removes the main reason a COD cart is abandoned at the last step.

---

## Phase C — Buyer experience

### C1. Search ✔ DONE (Sprint B1)

With more than a page of products, browsing stops working. Name, category and
SKU, Arabic and French, tolerant of the spelling variation Arabic names have.

Shipped as `/search?q=` with the query in the URL, plus Arabic normalisation
(alef, yeh, teh-marbuta, diacritics) so a query typed without hamza still
matches.

### C2. Category pages ✔ DONE (Sprint B1)

The home category strip used to link to `#catalogue`, which scrolls rather than
filters. A shop with 40 products needs real `/category/$slug` pages, and they
are free SEO surface.

Shipped as a server-rendered route that 404s on an unknown slug. Categories
became entities (`categories` table, `products.category_id`) rather than a text
column, which the filter toolbar needed.

### C3. Cart page

The cart is a drawer only. On desktop a shareable `/cart` URL is expected, and
the drawer is a dead end if a buyer opens an item in a new tab.

### C4. Related products ✔ DONE (2026-10-22)

Small, and it lifts average order value on exactly the traffic a COD shop gets.

### C5. Buyer order history

A buyer's only handle on an order is the token link. Storing recent tokens in
`localStorage` gives them a "my orders" list without requiring an account —
which matters, because requiring registration would cost more orders than it
gains.

### C6. Back-in-stock notification

Out-of-stock pages currently just say so. Collecting a phone number for a
one-time WhatsApp or SMS when it returns turns dead traffic into orders.

---

## Phase D — Owner experience

### D1. Analytics ✔ DONE (Phase D0)

The dashboard shows today's counts. An owner needs revenue over time, best
sellers, and above all the **refusal rate by wilaya** — that number tells them
which wilayas to stop serving, and nothing else in the app surfaces it.

### D2. Printable packing slip ✔ DONE (2026-10-22)

An owner handing parcels to a courier needs a slip per order. Currently they
would copy details by hand. This is the difference between using the app and
using a notebook.

### D3. CSV export ✔ DONE (2026-10-22)

Owners reconcile in Excel. Without an export they retype orders, and an app that
creates retyping loses.

### D4. Low-stock view ✔ DONE (Phase D0)

Stock is enforced now, but nothing warns before a variant runs out. A list
sorted by remaining stock, and a badge on the dashboard.

### D5. Order status timeline

`confirmed_at`, `refused_at`, `shipped_at` and `delivered_at` exist but are only
shown as a current status. A timeline answers "when did this go wrong".

### D6. Bulk actions

Confirming or shipping twenty orders one at a time is the main daily cost for a
busy shop.

---

## Phase E — Launch

- **E1.** `sitemap.xml`, `robots.txt` per store, and `Product`/`Offer` JSON-LD so
  products can appear in search results with a price.
- **E2.** Performance pass against the **built** output. No number from `vite
dev` means anything. Budgets: 1.5 MB initial payload, LCP under 2.5s on a
  throttled profile (700 kbps, 300 ms RTT, 4x CPU), which is the realistic
  profile for the target market rather than a fibre connection.

  Test the lookbook, product gallery and Arabic fonts with the shop’s own catalogue.

- Verify server-side filters, search and pagination across the full catalogue.
- Test checkout, confirmation calls and delivery tracking before launch.

## Phase D0 - Dashboard overhaul ✔ DONE

The dashboard is three numbers, four filter tabs and a list. It works and it is
not good, and it is the screen the owner looks at every day, so it matters more
than any storefront page.

In the order an owner actually uses it:

1. **Revenue over time.** Orders and confirmed value per day and week, so this
   week can be compared to last. A number with no trend is not information.
2. **Refusal rate by wilaya.** The most valuable number in Algerian COD
   commerce. A wilaya at 40% refusal loses money on every parcel, and nothing in
   the app surfaces it today. It tells the owner which wilayas to drop or to
   require a deposit for.
3. **Top products.** What sells, and what sits.
4. **The call queue as the primary object, not a tab.** Confirming orders is the
   daily job. It should be the first thing on the screen, with a count, and
   workable without opening anything.
5. **Low stock alerts.** Stock is enforced now, but nothing warns before a
   variant runs out.
6. **Bulk actions.** Confirm or ship many at once. Twenty at a time is the real
   daily cost of a busy shop.

Design note: this is a working tool, not a marketing page. Dense, fast, keyboard
friendly, readable at a glance. The storefront's airy spacing is wrong here.
