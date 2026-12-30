# Changelog

All notable changes to **Fivera — Admin Dashboard Template** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-12-30

### Added
- **Multi-System Theme Engine** (`src/input.css`, `assets/js/app.js`):
  - Full **shadcn/ui** theme (`shadcn Light` & `shadcn Dark`) using Zinc neutral palette, crisp borders, and high-contrast `--fv-on-primary` tokens.
  - Full **Astryx** theme (`Astryx Light` & `Astryx Dark`) using `@astryxdesign/core` color & data-visualization tokens.
  - 3-way **UI System** switcher (`Native CSS`, `shadcn/ui`, `Astryx`) in Theme Studio and `?preset=` / `?ui=` URL parameters.
- **AI Suite (`apps/ai/`)**:
  - `apps/ai/chat.html` — AI Assistant / Copilot with searchable model selector, session history, and starter prompt chips.
  - `apps/ai/writer.html` — AI Content Writer with format/tone controls and copy output.
  - `apps/ai/image-studio.html` — AI Image Studio prompt builder and render gallery.
  - `apps/ai/prompts.html` — Prompt Library, token usage metrics, and latency table.
- **Searchable Select & Multi-Select Combobox** (`[data-fv-select]` in `src/input.css`, `assets/js/app.js`, `pages/forms.html`).
- **Expanded Authentication & System Pages**:
  - `pages/auth/sign-in-split.html`, `pages/auth/two-factor.html` (2FA/OTP), `pages/auth/lock-screen.html`, plus quick demo role pills on `sign-in.html`.
  - `pages/errors/404.html`, `pages/errors/500.html`, and `pages/maintenance.html`.
- **Expanded Maps (`pages/maps.html`)**:
  - Region focus controls on World Map (`All`, `Americas`, `Europe`, `Asia-Pacific`), Regional Revenue Choropleth, Fulfillment Hubs with shipping corridors, **Leaflet** interactive map (Street / Dark layers), and **Google Maps** store locator embed.

### Fixed
- **Dark/Light Mode Synchronization:** `syncModeColors()` now keeps topbar, sidebar, `--fv-on-primary` contrast, and Theme Studio header synced across Native CSS, shadcn/ui, and Astryx when toggling light/dark/system.
- **Dynamic Active Sidebar (`syncActiveSidebar()`):** Automatically highlights the active route (`is-active`) and expands its parent menu groups (`is-expanded`) based on `window.location.pathname`.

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
