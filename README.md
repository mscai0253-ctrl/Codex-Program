# ShopLedger

A local Express application for shop orders, inventory, pricing, tax invoices, and reports.

## Setup

Install dependencies with `npm install`. Copy `data/db.example.json` to `data/db.json` before starting the app. The local database file is ignored by Git and is not included in this repository.

Set `ADMIN_KEY` to a private value before exposing the app, then run `npm start`. Run the characterization and invoice regression tests with `node --test`.
