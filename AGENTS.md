# Repository Guidelines

## Project Structure & Module Organization

`server.js` creates the Express app and mounts API routes from `routes/`. Business logic is grouped in `lib/` (orders, inventory, pricing, tax, ledger, invoices, and reports). The browser interface lives in `public/` (`index.html`, `js/app.js`, and `css/style.css`). `config.js` contains server and shop settings; `data/db.json` is the local JSON database; `docs/architecture.svg` documents the architecture. Keep route handlers thin and put reusable domain logic in `lib/`.

## Build, Test, and Development Commands

- `npm install` installs the dependencies declared in `package-lock.json`.
- `npm start` launches the server at `http://localhost:3000` (or the port set by `PORT`).
- `npm test` currently exits with “no test specified”; no build or test framework is configured.

For local development, start the server and exercise the relevant API or browser flow. Avoid committing incidental edits to `data/db.json`.

## Coding Style & Naming Conventions

Use the existing CommonJS style (`require`/`module.exports`), two-space indentation, semicolons, and single-quoted strings. Name files and functions descriptively in `camelCase`; route modules use plural resource names such as `orders.js` and `customers.js`. Keep calculations and domain rules in focused `lib/` modules rather than duplicating them in routes or browser code. No formatter or linter is configured, so match nearby code.

## Testing Guidelines

There are no automated tests or coverage requirements in the current package configuration. When changing behavior, manually verify the affected API and UI flows, including relevant edge cases such as missing records or invalid input. If adding tests, document the chosen runner and command in `package.json` and use a consistent `*.test.js` naming pattern.

## Commit & Pull Request Guidelines

The available checkout does not expose readable Git history, so no repository-specific commit convention could be confirmed. Use concise imperative commit subjects (for example, `Handle missing customer in ledger`). Pull requests should explain the user-visible change, summarize implementation choices, list verification performed, and include screenshots for UI changes. Link related issues when available.

## Security & Configuration Tips

Use `PORT` for local port configuration. Review `config.js` before deployments: it contains administrative and shop-specific settings. Do not add real credentials or customer data to source control, and preserve the expected structure of `data/db.json` when editing persistence behavior.


