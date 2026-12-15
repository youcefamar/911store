# Boutique 911

Boutique 911 runs one clothing catalogue, one dashboard and one database.
Arabic is the default language. The shop also supports French and English.

## Customer journey

The lookbook links to product pages. A shopper chooses colour, size and
quantity, checks the size chart or size predictor, then chooses a delivery
method. The database calculates the total from current prices and fees.

## Shop operations

The owner manages inventory and size charts in the dashboard. Staff review
order risk indicators and refusal history before calling buyers. Keep the
confirmation queue, automatic refusal protection and size tools available
when updating the storefront.

## Local verification

Run `npm run check` before committing. Run layout checks against a production
build with an isolated database. The buyer journey writes test orders.
See [browser tests](../e2e/README.md) and [deployment](DEPLOY.md).
No production URL or customer database is bundled with this project.
