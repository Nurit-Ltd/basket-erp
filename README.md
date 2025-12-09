# Basket ERP

Modern ERP UI built with Next.js App Router, Tailwind CSS, and Radix UI primitives. It provides a modular sidebar-driven navigation for Sales, Finance, Inventory, and more, with sample screens and UI components.

## Quick Start

- Prerequisites: Node.js (LTS recommended)
- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- App URL: `http://localhost:3000`

## Scripts

- `npm run dev` — start development server
- `npm run build` — build production bundle
- `npm run start` — run production server
- `npm run lint` — run ESLint with Next core web vitals config

## Tech Stack

- Framework: `next@16`, `react@19`, `react-dom@19`
- Styling: `tailwindcss@4`, `@tailwindcss/postcss`, `tw-animate-css`
- UI primitives: Radix UI (`@radix-ui/react-*`), `lucide-react`
- Utilities: `clsx`, `tailwind-merge`
- Dates: `date-fns`, `react-day-picker`

## Project Structure

```text
src/
  app/
    layout.jsx            # Root layout with fonts, header, sidebar
    page.jsx              # Home page
    sales/
      customers/page.jsx  # Customers screen
      invoices/
        page.jsx          # Invoices list
        new-invoice/page.jsx
  components/
    layout/header.jsx     # Top app header
    layout/sidebar.jsx    # Left navigation sidebar
    scenes/sales/...      # Feature-level scene components
    ui/...                # Reusable UI components (button, table, etc.)
    shared/svg.jsx        # SVG icons used across the app
  data/
    nav-item-data.js      # Module menus and getMenuHref() mapping
    *.data.js             # Mock data for scenes
  styles/globals.css      # Tailwind v4 styles and theme tokens
public/
  fonts/Archivo/*.ttf     # Local Archivo font
  user/user.svg, logo.svg # Assets
```

## Routing & Navigation

- App Router pages live under `src/app/*` and follow folder-based routing.
- Sidebar modules and menu links are defined in `src/data/nav-item-data.js` and resolved via `getMenuHref(module, id)`.
- Implemented routes include:
  - `/` — Home
  - `/sales/customers` — Customers page
  - `/sales/invoices` — Invoices list
  - `/sales/invoices/new-invoice` — New invoice form

## Styling & Fonts

- Tailwind CSS v4 is imported in `src/styles/globals.css`.
- Custom theme tokens and variants (including `dark`) are declared in `globals.css`.
- Fonts are loaded via `next/font`:
  - Local `Archivo` family (Regular, Medium, SemiBold, Bold)
  - Google `Geist` and `Geist_Mono`

## Path Aliases

- `jsconfig.json` defines `@/*` pointing to `./src/*` for clean imports, e.g. `import Button from '@/components/ui/button'`.

## Development Notes

- UI components in `src/components/ui` wrap Radix primitives and Tailwind classes for consistent styling.
- The sidebar determines the active module from `usePathname()` and uses `moduleMenus` to render nested menus with locks and dividers.
- Mock data under `src/data/*.js` powers tables, sheets, and demo interactions.

## Build & Deploy

- Build: `npm run build`
- Production: `npm run start`
- Next.js configuration lives in `next.config.mjs` (currently minimal).

## License

- No license specified in this repository.
