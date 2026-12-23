# Contributing to 911store

Follow the [setup guide](README.md#run-locally) with a dedicated test database.
Read the [project instructions](AGENTS.md) and [design decisions](docs/DECISIONS.md)
before making changes.

## Before opening a pull request

- Keep each change focused. Use a conventional commit such as
  `fix(checkout): keep delivery fee visible`.
- Run `npm run check` before every commit. It covers types, lint, unit tests,
  unused code and the production build.
- For storefront changes, check mobile layouts in Arabic, French and English
  in both themes. Run [browser tests](e2e/README.md) against the built app.
- For catalogue changes, check size charts, recommendations, colours and stock.
  For orders, verify the confirmation queue, risk indicators and refusal protection.
- Make database changes in [schema.sql](supabase/schema.sql). Follow the
  [database checks](docs/DATABASE.md#verify-a-schema-change) and run
  `npx supabase db advisors`.

Keep credentials and customer records out of commits and screenshots.
Report vulnerabilities [privately](SECURITY.md).

## License

Contributions use [AGPL-3.0-only](LICENSE).

© 2026 Sifeddine Mebarki.
