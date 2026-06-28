# Wyze Security Bundle Builder

A multi-step bundle builder React prototype with a live review panel. Users configure a security camera system by selecting cameras, plans, sensors, and accessories, with totals and selected products reflected in real time.

Built as a front-end take-home assignment using **React + Vite + Tailwind CSS v4**.

## Tech Stack

| Tool | Version | Purpose |
| --- | --- | --- |
| React | 19 | UI framework |
| Vite | 8 | Dev server and build tool |
| Tailwind CSS | v4 | Utility-first styling |
| Iconify React | - | On-demand icon loading |

## Getting Started

```bash
git clone <repo-url>
cd  Wyze-Security
npm install
npm run dev
```

The dev server starts at `http://localhost:5173` by default.

## Features

- **4-step accordion wizard** - cameras, plan, sensors, and extra protection.
- **Per-variant quantity tracking** - each color variant is tracked separately.
- **Live review panel** - subtotal, discounts, and savings update as selections change.
- **Responsive design** - desktop multi-column grid, tablet two-column, mobile single-column.
- **localStorage persistence** - "Save my system for later" stores the current bundle.
- **Service-driven architecture** - business logic is separated from React rendering.

## Architecture

The app is still a front-end prototype, but it now depends on clear service boundaries that can be swapped for real API-backed microservices later:

| Service | File | Responsibility |
| --- | --- | --- |
| Catalog service | `src/services/catalogService.js` | Owns product section metadata and catalog grouping. |
| Cart service | `src/services/cartService.js` | Owns cart state shape, quantity changes, variants, selected counts, and persistence helpers. |
| Pricing service | `src/services/pricingService.js` | Builds cart lines and calculates subtotal, original total, and savings. |
| Checkout service | `src/services/checkoutService.js` | Owns save/checkout workflow entry points. |

`App.jsx` now orchestrates the services and passes service output into presentational components. `CartSidebar.jsx` renders a prepared cart summary instead of calculating totals itself.

This keeps the UI clean and reusable while making future migration straightforward:

- Replace `catalogService` with a product catalog API client.
- Replace `cartService` persistence with a cart API or account session store.
- Replace `pricingService` with a pricing/discount API response.
- Replace `checkoutService` with a real checkout session endpoint.

## Commands

```bash
npm run dev
npm run build
npm run lint
```

## Known Tradeoffs

- **No unit tests yet** - the service layer is now easier to test with Vitest.
- **Checkout button is still a placeholder** - it returns a local confirmation message.
- **Services are in-process modules** - they model microservice boundaries without requiring network infrastructure for this prototype.
