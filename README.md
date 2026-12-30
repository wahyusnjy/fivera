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
│   ├── pricing.html · faq.html · timeline.html · gallery.html
│   ├── layout-options.html · base-ui.html · widgets.html · charts.html
│   ├── forms.html · tables.html · icons.html · maps.html
│   ├── auth/                       sign-in · sign-up · reset-password
│   └── menu-levels/                second-level · third-level
├── assets/
│   ├── css/                        app.css (compiled Tailwind) + icons.css (Tabler subset)
│   ├── fonts/                      nunito.woff2 + tabler-icons.woff2
│   ├── img/favicon.svg
│   ├── js/app.js                   Theme system, customizer, charts, tables, counters
│   └── vendor/                     apexcharts, jsvectormap (+ css, world map)
├── src/input.css                   Tailwind source: tokens + component styles
└── package.json
```

59 HTML pages in total. Every page shares the same shell (sidebar with active state, topbar dropdowns, footer, Theme Studio) and uses relative asset paths based on folder depth.

## What's included

- **Sidebar** with collapsible groups, active states per page, support card, promo card and optional user info block. Collapses to a 75px icon rail on desktop and becomes an overlay drawer on mobile.
- **Topbar** with quick search, Explore menu, Shortcuts grid, theme toggle, notifications dropdown, and profile menu.
- **Dashboards:** eCommerce (root), Analytics, CRM, Finance, Projects — each with KPI cards, charts and tables.
- **Workspace:** Store (products, orders, inventory, customers, sellers, reports), Chat, Tasks, Projects (grid/list/kanban/activity), Invoice (list/details/create), CRM (contacts/deals/leads/pipeline), Team (contacts/profile/roles), Finance (expenses/income/transactions), People (staff/departments/attendance/payroll), Email, Help Desk, Promotions (coupons/discounts), Utilities (file manager, calendar, companies, todo).
- **Custom pages:** Pricing, FAQ (native `<details>` accordion), Timeline, Gallery, Layout Options, Base UI showcase, Widgets, Charts, Forms, Tables (static / paginated / compact), Icons (all 177 bundled icons), Maps, Authentication pages (sign in / sign up / reset password) and nested menu demos (Level Two / Level Three).
- **Theme Studio** (topbar palette icon): 8 presets (Classic, Mist, Aurora, Paper, Harbor, Breeze, Midnight, Sand), light / dark / system scheme, header & sidebar colors, sidebar size (Full / Compact / Drawer), fluid / boxed width, sidebar user info, reset. Preferences persist across pages via `localStorage`.
- **Interactive bits:** client-side table pagination via `data-table` attributes, animated counters via `data-count`, live clock, ApexCharts (donut, range bar, area/line, column, radar-style extras) and jsVectorMap world maps. Charts and maps re-render automatically when the color scheme changes.
- **URL query parameters for demo links**, e.g. `index.html?theme=dark&customizer=open` or `dashboards/analytics.html?size=compact`.
  Supported keys: `theme`, `sidenav`, `topbar`, `size`, `width`, `sidenav-user`, `customizer`.

## Theming

Design tokens live in `src/input.css`:

- `@theme` — palette (`primary`, `secondary`, `success`, `info`, `warning`, `danger`), font, breakpoints (`xxl = 87.5rem`).
- `:root` / `[data-theme="dark"]` / `[data-sidenav-color]` / `[data-topbar-color]` — runtime surface, sidebar and topbar variables.
- Chart and map colors are read from CSS variables at render time, so they follow the active theme.

All non-page demo links (`href="#"`, e.g. mega menu items and profile menu) are placeholders — wire them to your own routes as needed.

## Bundled open-source assets

- [ApexCharts](https://apexcharts.com/) — MIT
- [jsVectorMap](https://jvm-docs.vercel.app/) — MIT
- [Tabler Icons](https://tabler.io/icons) — MIT
- [Nunito](https://fonts.google.com/specimen/Nunito) — SIL Open Font License

All markup, styling and scripts in this project are original work written for Fivera.
