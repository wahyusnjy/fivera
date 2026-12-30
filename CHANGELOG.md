# Changelog

All notable changes to **Fivera — Admin Dashboard Template** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-30

### Added
- **59 complete HTML pages** sharing a unified responsive shell (collapsible sidebar, topbar with search & dropdowns, footer, and Theme Studio) with relative asset paths.
- **5 Dashboard views**:
  - `index.html` — eCommerce dashboard (root)
  - `dashboards/analytics.html` — Analytics dashboard
  - `dashboards/crm.html` — CRM dashboard
  - `dashboards/finance.html` — Finance dashboard
  - `dashboards/projects.html` — Projects dashboard
- **Workspace & App pages**:
  - eCommerce (`products`, `orders`, `sellers`, `customers`, `inventory`, `reports`)
  - Projects (`grid`, `list`, `kanban`, `activity`)
  - Invoice (`list`, `details`, `create`)
  - CRM (`contacts`, `deals`, `leads`, `pipeline`)
  - Users / Team (`contacts`, `profile`, `roles`)
  - Finance (`expenses`, `income`, `transactions`)
  - HRM / People (`staff`, `departments`, `attendance`, `payroll`)
  - Promotions (`coupons`, `discounts`)
  - Utilities (`chat`, `tasks`, `email`, `support`, `file-manager`, `calendar`, `companies`, `todo`)
- **Custom & UI Showcase pages**:
  - `pricing.html`, `faq.html` (native `<details>` accordion), `timeline.html`, `gallery.html`
  - `layout-options.html`, `base-ui.html`, `widgets.html`, `charts.html`, `forms.html`, `tables.html`, `icons.html` (177 bundled Tabler icons), `maps.html`
  - Authentication (`sign-in.html`, `sign-up.html`, `reset-password.html`)
  - Multi-level menu demos (`second-level.html`, `third-level.html`)
- **Theme Studio & Design System** (`src/input.css`, `assets/js/app.js`):
  - Tailwind CSS v4 `@theme` design tokens and runtime CSS variables.
  - 8 built-in presets (`Classic`, `Mist`, `Aurora`, `Paper`, `Harbor`, `Breeze`, `Midnight`, `Sand`).
  - Light / dark / system color scheme, sidebar & topbar color modes, sidebar size (`Full`, `Compact`, `Drawer`), layout width (`Fluid`, `Boxed`), and sidebar user info toggle with `localStorage` persistence.
  - URL query parameter overrides (`theme`, `sidenav`, `topbar`, `size`, `width`, `sidenav-user`, `customizer`).
- **Interactive components & bundled offline vendor assets**:
  - Client-side table pagination (`data-table`), animated counters (`data-count`), and live clock.
  - Local bundles of ApexCharts, jsVectorMap (with world map), Tabler Icons (`tabler-icons.woff2`), and Nunito font (`nunito.woff2`).
