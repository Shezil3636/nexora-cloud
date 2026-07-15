# Nexora ERP

**One Platform. Every Business.**

A modern, responsive ERP dashboard frontend built for **Nexora Technologies**, inspired by Odoo, Zoho, and ERPNext. This is a frontend-only MVP (internship project) — there is no backend, database, or real authentication. All data is realistic mock data generated in-app.

![Tech](https://img.shields.io/badge/React-18-blue) ![Tech](https://img.shields.io/badge/TypeScript-5-blue) ![Tech](https://img.shields.io/badge/Tailwind-3-38bdf8) ![Tech](https://img.shields.io/badge/Vite-5-purple)

---

## ✨ Features

- **Login** — company-branded login screen (no real auth; any input logs you in)
- **Dashboard** — revenue/orders/customers/products/services/employees stat cards, revenue & sales charts, recent orders, recent activity, top products, service status
- **CRM** — 50 mock customers with search, status filter, and an "Add Customer" modal
- **Products** — 50 mock products with search, category & stock-status filters
- **Services** — 20 mock service engagements as animated cards with progress bars
- **Orders** — 40 mock orders with type/status filters and status badges
- **Employees** — 30 mock employees as profile cards with department filter
- **Reports** — revenue trend, sales mix, order volume, product mix, and customer growth charts (Recharts)
- **Settings** — company profile, user profile, notification preferences, appearance, language & region

Other details:
- Fully responsive (desktop, tablet, mobile) with a collapsible sidebar and mobile drawer nav
- Framer Motion page transitions, card hover effects, modal/dropdown animations
- Skeleton loaders on every data page
- Reusable component library (Button, Card, Badge, Table, Modal, Avatar, Select, SearchBox, Skeleton, Loader)

---

## 🛠 Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| Icons | Lucide React |
| Charts | Recharts |
| Animation | Framer Motion |
| Forms | React Hook Form (available, used via controlled inputs in modals) |

---

## 📁 Folder Structure

```
src/
  components/
    ui/          # Button, Card, Badge, Table, Modal, Avatar, Select, SearchBox, Skeleton, Loader
    layout/       # Sidebar, Navbar, AppLayout
    dashboard/    # StatCard and other dashboard-specific widgets
  pages/          # Login, Dashboard, CRM, Products, Services, Orders, Employees, Reports, Settings
  data/           # Mock data generators (customers, products, services, orders, employees, analytics)
  types/          # Shared TypeScript interfaces
  utils/          # format.ts (currency/date helpers), cn.ts (classnames helper)
  routes/         # Route definitions
  App.tsx
  main.tsx
  index.css
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm installed

### Install & Run

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

`npm run build` type-checks the project and outputs a production bundle to `dist/`. `npm run preview` serves that build locally so you can sanity-check it before deploying.

---

## 🔑 Logging In

There is no real backend, so the login form accepts any email/password. Submitting the form (or just clicking **Sign in**) takes you straight to the Dashboard.

---

## ☁️ Deployment

### Vercel
1. Push this repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. A `vercel.json` is already included with SPA rewrites configured, so client-side routes (e.g. `/dashboard`, `/crm`) work correctly on refresh.

### Netlify
1. Push this repo to GitHub.
2. Import the repo in [Netlify](https://app.netlify.com/start).
3. Build command: `npm run build`. Publish directory: `dist`.
4. A `netlify.toml` is already included with the required SPA redirect rule.

### Environment Variables
None are required to run this MVP. `.env.example` lists placeholder variables (`VITE_API_BASE_URL`, auth keys) for when a real backend is wired up later — copy it to `.env` and fill in values at that point.

---

## 🔌 Connecting a Real Backend Later

The mock data layer lives entirely in `src/data/*.ts`. Each file exports typed arrays (`customers`, `products`, `services`, `orders`, `employees`) matching the interfaces in `src/types/index.ts`. To connect a real API:

1. Replace the static exports in `src/data/*.ts` with fetch calls (or introduce a `src/api/` layer) that return the same shapes.
2. Add loading/error states where pages currently use the artificial `setTimeout` skeleton delay.
3. Wire the Login page's `handleSubmit` to a real auth endpoint and guard routes accordingly.

Because components consume typed data via props/imports rather than being hardcoded, most of the UI will keep working unchanged once real data is supplied in the same shape.

---

## 📄 License

Internal internship project for Nexora Technologies. Not licensed for external distribution.
