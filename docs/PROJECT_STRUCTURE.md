# Code guide

Start with the feature you want to explore.

| Question | Entry point |
| --- | --- |
| How does the catalogue load? | [Homepage](../src/routes/index.tsx) and [storefront components](../src/components/storefront/) |
| How does the shop recommend a size? | [Predictor](../src/lib/sizing-predictor.ts) and [unit tests](../src/lib/sizing-predictor.test.ts) |
| Where does an order go? | [Checkout](../src/routes/checkout.tsx), [schema](../supabase/schema.sql) and [tracking page](../src/routes/order.$token.tsx) |
| How do staff review orders? | [Dashboard](../src/routes/admin.index.tsx), [risk assessment](../src/lib/order-risk.ts) and [tests](../src/lib/order-risk.test.ts) |
| How are delivery events handled? | [Guepex webhook](../supabase/functions/guepex-webhook/index.ts) |
| Where are language and layout defined? | [Language settings](../src/lib/i18n.ts), [app shell](../src/routes/__root.tsx) and [styles](../src/styles.css) |
| How is the buyer journey tested? | [Playwright tests](../e2e/) and [database checks](../supabase/verify.sql) |

Read the [architecture](ARCHITECTURE.md) for the request flow or the
[setup guide](../README.md#run-locally) to run the project.
