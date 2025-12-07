# Basket ERP (Next.js)

A modern ERP UI prototype built with Next.js, Tailwind CSS v4, and Radix UI primitives. The current focus is the Sales → Invoices workflow with a custom sidebar, header, and rich table interactions.

## Tech Stack

- Next.js `16`
- React `19`
- Tailwind CSS `4` (`@tailwindcss/postcss` plugin)
- Radix UI (`@radix-ui/react-*`)
- Icons: `lucide-react`, `react-icons`
- Utilities: `class-variance-authority`, `tailwind-merge`

## Prerequisites

- Node.js `>=18`
- npm (or yarn/pnpm/bun)

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Key Routes

- Sales Invoices table: `http://localhost:3000/sales/invoices`
- New Invoice form: `http://localhost:3000/sales/invoices/new-invoice`

## Scripts

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — run the built app
- `npm run lint` — run ESLint

## Project Structure

```
src/
  app/
    sales/
      invoices/
        new-invoice/
          page.jsx
        page.jsx
    layout.jsx
    page.jsx
  components/
    layout/
      header.jsx
      sidebar.jsx
    scenes/
      sales/
        invoices/
          add-filter-modal.jsx
          advanced-filter-sheet.jsx
          custom-view-sheet.jsx
          invoices-table.jsx
          invoices-top-stats.jsx
          new-invoice/
            new-invoice-form.jsx
    shared/
      svg.jsx
    ui/  (Radix-based, Tailwind styled)
      avatar.jsx, button.jsx, dialog.jsx, input.jsx, select.jsx, sheet.jsx, ...
  data/
    invoices-data.js
    add-filter-data.js
    custom-view-sheet-data.js
    nav-item-data.js
  hooks/
    use-test.js
  lib/
    utils.js
  styles/
    globals.css
public/
  fonts/Archivo/*.ttf
  invoices/*
  logo.svg
```

## Styling

- Tailwind v4 with `@tailwindcss/postcss` (`postcss.config.mjs`)
- Global styles and theme tokens in `src/styles/globals.css` (`@theme inline`)
- Utility `cn` helper combines `clsx` and `tailwind-merge`

## Fonts

- Google Geist via `next/font`
- Local `Archivo` family loaded via `next/font/local` from `public/fonts/Archivo`

## Navigation

- Sidebar modules: Home, Inventory, Sales, Purchase, Finance, User Management, CRM, Reports
- Many routes are UI stubs; some Finance submenus are intentionally locked

## Data Model (Prototype)

- UI is backed by local demo data under `src/data/*` (no backend or persistence)
- Example: `invoices-data.js` for table rows and statuses

## Linting

- ESLint config: `eslint.config.mjs` (Next.js core web vitals)
- Run: `npm run lint`

## Deployment

```bash
npm run build
npm run start
```

Deploy to any Node-compatible environment (e.g., Vercel). No special `next.config.mjs` options are required at this time.

## Path Aliases

- `@/*` → `./src/*` (see `jsconfig.json`)

## Notes

- This is a UI-first prototype; many screens are placeholders
- No server-side data fetching or database integration yet
