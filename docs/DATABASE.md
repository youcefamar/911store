# Database design

[Supabase schema](../supabase/schema.sql) · [Verification script](../supabase/verify.sql) · [Architecture](ARCHITECTURE.md)

The schema defines the PostgreSQL tables, grants, row-level security policies,
functions, triggers and sample shop in one file. Review the seed section before
applying it to an existing database. Take a backup first.

## Checkout and tracking

1. Checkout calls `place_order` with customer details, variant IDs and quantities.
   The database validates the order and writes all lines in one transaction.
2. `validate_order_item` reads the product name, variant label and price from
   the catalogue. The order keeps these snapshots when the catalogue changes.
3. `recalculate_for_order` sums the lines and applies the delivery fee.
   Amounts are integers in Algerian dinars.
4. `track_order` returns the order and its lines for a valid tracking token.
   Treat the tracking link as private.

## Data by responsibility

| Area | Tables |
| --- | --- |
| Shop and access | `store_settings`, `admin_users` |
| Catalogue | `categories`, `products`, `product_variants`, `variant_images`, `pack_items`, `size_guides`, `reviews` |
| Orders | `orders`, `order_items`, `blocked_phones` |
| Delivery | `delivery_zones`, `guepex_webhook_events` |
| Optional exports | `order_export_targets`, `order_export_log` |

Shop settings include contact and registration details, sales terms, delivery
information and return policies. Replace the sample values before launch.

## Refusal protection

When an order enters the refused or returned state, the database counts those
orders for the normalised phone number. Two or more trigger a block on further
checkout attempts. Staff can remove a block after reviewing the case.

Separately, the [risk assessment](../src/lib/order-risk.ts) flags issues such
as vague addresses, unusually large orders and previous refusals for the
confirmation call. The dashboard can also display a stored risk score when
available. See the [training script](../scripts/train.py) for the optional model.

## Access rules for maintainers

- Pair table grants with row-level security policies. Check privileges first
  when a request fails. Use `USING` for existing rows and `WITH CHECK` for
  the resulting rows of writes. Wrap request-scoped identity checks in
  `(select auth.uid())` where appropriate.
- Keep anonymous access to orders behind the checkout and tracking functions.
  Review permissions and the search path on each privileged function.
- Grant updates only on editable order columns. A table-wide update grant
  would also cover calculated totals.
- Product media is publicly readable. Restrict writes to administrators.
- Keep export destinations and signing secrets private. See
  [signed exports](GOOGLE_SHEETS.md).

## Verify a schema change

Use a disposable local Supabase database. Set `SUPABASE_DB_CONTAINER` to its
PostgreSQL container name. From the repository root in Bash, run

```bash
docker exec -i "$SUPABASE_DB_CONTAINER" psql -U postgres -v ON_ERROR_STOP=1 < supabase/schema.sql
docker exec -i "$SUPABASE_DB_CONTAINER" psql -U postgres -d postgres -f - < supabase/verify.sql
npx supabase db advisors
```

Review the expected permission failures in the verification script. Check that
checkout rejects unavailable variants, ignores submitted prices and computes
shipping correctly. Test invalid tracking tokens and repeated refusals with
sample orders. Review advisor findings before deployment.
