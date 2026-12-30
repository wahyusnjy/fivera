# Fivera — Admin Dashboard Template

A responsive, multi-page admin dashboard template built with **HTML**, **Tailwind CSS v4** and **vanilla JavaScript**. Every sidebar entry links to its own HTML page, and all vendor assets (charts, maps, icons, fonts) are bundled locally so the template works offline.

![Fivera eCommerce Dashboard Preview](assets/img/dashboard-preview.png)

## Quick start

- **Preview:** open `index.html` directly in your browser.
- **Develop:** `npm install` then `npm run dev` to watch `src/input.css` and rebuild `assets/css/app.css`.
- **Build:** `npm run build` to produce a minified `assets/css/app.css`.

## Project structure

```
├── index.html                      eCommerce dashboard (root)
├── dashboards/
│   ├── analytics.html              Analytics dashboard
│   ├── crm.html                    CRM dashboard
│   ├── finance.html                Finance dashboard
│   └── projects.html               Projects dashboard
├── apps/
│   ├── ai/                         chat · writer · image-studio · prompts
│   ├── chat.html · tasks.html · email.html · support.html
│   ├── file-manager.html · calendar.html · companies.html · todo.html
│   ├── ecommerce/                  products · orders · sellers · customers · inventory · reports
│   ├── projects/                   grid · list · kanban · activity
│   ├── invoice/                    list · details · create
│   ├── crm/                        contacts · deals · leads · pipeline
│   ├── users/                      contacts · profile · roles
│   ├── finance/                    expenses · income · transactions
│   ├── hrm/                        staff · departments · attendance · payroll
│   └── promo/                      coupons · discounts
├── pages/
│   ├── pricing.html · faq.html · timeline.html · gallery.html · maintenance.html
│   ├── layout-options.html · base-ui.html · widgets.html · charts.html
│   ├── forms.html · tables.html · icons.html · maps.html
│   ├── auth/                       sign-in · sign-in-split · sign-up · reset-password · two-factor · lock-screen
│   ├── errors/                     404 · 500
│   └── menu-levels/                second-level · third-level
├── assets/
│   ├── css/                        app.css (compiled Tailwind) + icons.css (Tabler subset)
│   ├── fonts/                      nunito.woff2 + tabler-icons.woff2
│   ├── img/                        favicon.svg · dashboard-preview.png
│   ├── js/app.js                   Theme system, customizer, charts, maps, tables, counters
│   └── vendor/                     apexcharts, jsvectormap (+ css, world map)
├── src/input.css                   Tailwind source: Native, shadcn/ui & Astryx tokens + components
├── CHANGELOG.md
└── package.json
```

69 HTML pages in total. Every page shares the same shell (sidebar with automatic active state, topbar dropdowns, footer, Theme Studio) and uses relative asset paths based on folder depth.

## What's included

- **Sidebar** with collapsible groups, active states per page, support card, promo card and optional user info block. Collapses to a 75px icon rail on desktop and becomes an overlay drawer on mobile.
- **Topbar** with quick search, Explore menu, Shortcuts grid, theme toggle, notifications dropdown, and profile menu.
- **Dashboards:** eCommerce (root), Analytics, CRM, Finance, Projects — each with KPI cards, charts and tables.
- **Workspace:** Store (products, orders, inventory, customers, sellers, reports), AI Suite (AI Assistant, AI Writer, Image Studio, Prompt Library & Usage), Chat, Tasks, Projects (grid/list/kanban/activity), Invoice (list/details/create), CRM (contacts/deals/leads/pipeline), Team (contacts/profile/roles), Finance (expenses/income/transactions), People (staff/departments/attendance/payroll), Email, Help Desk, Promotions (coupons/discounts), Utilities (file manager, calendar, companies, todo).
- **Custom pages:** Pricing, FAQ (native `<details>` accordion), Timeline, Gallery, Maintenance, Error pages (`404`, `500`), Layout Options, Base UI showcase, Widgets, Charts, Forms (including searchable select & multi-select combobox), Tables (static / paginated / compact), Icons (all 177 bundled icons), Maps (Live World Map with region focus, Regional Revenue Choropleth, Fulfillment Hubs with shipping corridors, Leaflet Street/Dark map, Google Maps store locator), Authentication pages (`sign-in` with role quick-fill, `sign-in-split`, `sign-up`, `reset-password`, `two-factor` 2FA/OTP, `lock-screen`) and nested menu demos (Level Two / Level Three).
- **Theme Studio** (topbar palette icon):
  - **3 Full UI Systems:** `Native CSS` (Teal-Emerald + Warm Stone), `shadcn/ui` (Zinc Light & Dark), and `Astryx` (`@astryxdesign/core` Light & Dark tokens).
  - **12 Presets:** Classic, Mist, Aurora, Paper, Harbor, Breeze, Midnight, Sand, shadcn Light, shadcn Dark, Astryx Light, Astryx Dark — plus light / dark / system scheme, header & sidebar colors, sidebar size (Full / Compact / Drawer), fluid / boxed width, sidebar user info, and reset. Preferences persist across pages via `localStorage`.
- **Interactive bits:** client-side table pagination via `data-table` attributes, animated counters via `data-count`, live clock, ApexCharts (donut, range bar, area/line, column, radar-style extras) and jsVectorMap world maps. Charts and maps re-render automatically when the UI system or color scheme changes.
- **URL query parameters for demo links**, e.g. `index.html?preset=shadcn-dark`, `index.html?preset=astryx`, `index.html?theme=dark&customizer=open`, or `dashboards/analytics.html?size=compact`.
  Supported keys: `preset`, `ui`, `theme`, `sidenav`, `topbar`, `size`, `width`, `sidenav-user`, `customizer`.

## Theming

Design tokens live in `src/input.css`:

- `@theme` — palette (`primary`, `secondary`, `success`, `info`, `warning`, `danger`), font, breakpoints (`xxl = 87.5rem`).
- `:root` / `[data-ui-style="shadcn"]` / `[data-ui-style="astryx"]` / `[data-theme="dark"]` / `[data-sidenav-color]` / `[data-topbar-color]` — runtime surface, sidebar, topbar, and chart variables.
- Chart and map colors are read from CSS variables at render time, so they follow the active UI system and theme.

All non-page demo links (`href="#"`, e.g. mega menu items and profile menu) are placeholders — wire them to your own routes as needed.

## Bundled open-source assets

- [ApexCharts](https://apexcharts.com/) — MIT
- [jsVectorMap](https://jvm-docs.vercel.app/) — MIT
- [Tabler Icons](https://tabler.io/icons) — MIT
- [Nunito](https://fonts.google.com/specimen/Nunito) — SIL Open Font License

All markup, styling and scripts in this project are original work written for Fivera.
