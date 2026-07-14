# Workforce Admin — Super Admin Dashboard

A production-ready **Next.js 15 (App Router) + TypeScript** frontend for the Super Admin console of a job & workforce management platform. Enterprise SaaS styling, light/dark themes, mock data layer, and a full reusable component library.

> **Status:** The full shell (auth, sidebar, topbar, command palette, theming), the **Dashboard** and the **Businesses / Approvals** modules are fully implemented as reference implementations. Every other route (Employees, Jobs, Applications, Complaints, Reports, Revenue, Notifications, Audit Logs, Settings) is built and navigable on the same patterns. `npm run build` passes with all 18 routes compiling.

## Tech stack

- **Next.js 15** (App Router, RSC) + **TypeScript**
- **Tailwind CSS** with CSS-variable design tokens + **shadcn-style** primitives (hand-written, no CLI needed)
- **TanStack Table** for data grids, **Recharts** for charts
- **React Hook Form** + **Zod** for forms/validation
- **Zustand** for UI state (sidebar, command palette)
- **next-themes** for light/dark, **sonner** for toasts, **lucide-react** icons
- **Axios** instance ready for a real API

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000  → redirects to /dashboard
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`.

Login screen accepts any valid email + 6-char password (a mock token is stored in `localStorage`).

> **Security note:** `package.json` pins `next@15.0.3` for a known-good install. Before deploying, run `npm update next@latest` to pick up the latest security patch.

## Project structure

```
app/
  (auth)/            login, forgot-password  + auth layout
  (dashboard)/       all admin routes + shell layout
    dashboard/       KPIs, charts, recent activity   (reference impl)
    businesses/      list + [id] details             (reference impl)
    business-approvals/  pending queue
    employees/ jobs/ applications/ complaints/
    reports/ revenue/ notifications/ audit-logs/ settings/
  layout.tsx  loading.tsx  error.tsx  not-found.tsx
components/
  ui/        shadcn-style primitives (button, card, table, dialog, sheet, …)
  layout/    sidebar, topbar, breadcrumbs, search-command, dropdowns
  shared/    page-header, data-table, stat-card, status-badge, states
  charts/    Recharts wrappers (area, line, bar, donut)
features/    module-specific composition (businesses, dashboard, employees)
services/    mock-data + typed service functions (swap for real API)
hooks/ lib/ types/ constants/ providers/ store/
```

## Working with data

All data comes from `services/mock-data.ts` through typed service functions (e.g. `businessService.list(...)`) that simulate network latency and pagination. The UI consumes them via a small `useMockQuery` hook that mirrors a TanStack-Query-like `{ data, loading, error, refetch }` shape.

### Swapping in a real API

1. Set `NEXT_PUBLIC_API_URL` in `.env.local`.
2. In each `services/*.service.ts`, replace the mock calls with the shared Axios client in `lib/axios.ts` (auth-token interceptor + error normalizer already wired).
3. Keep the same return shapes (`Paginated<T>`, etc. in `types/index.ts`) and the pages need no changes.

## Extending a scaffold into a full module

The **Businesses** module is the template. To flesh out another module, copy its pattern:

- **List page** → `features/businesses/business-table.tsx` shows the `DataTable` + filters + debounced search + server pagination + row actions wired to a drawer.
- **Detail page** → `app/(dashboard)/businesses/[id]/page.tsx` shows tabbed info, document preview modal, checklist, admin notes, and confirm-dialog actions.
- **Columns** → `features/businesses/columns.tsx` (a `getXColumns(onAction)` factory).

Reuse `PageHeader`, `DataTable`, `StatCard`, `StatusBadge`, `EmptyState`, `ErrorState`, `ConfirmDialog`, and the `charts/` wrappers throughout.

## Design tokens

Colors, radius, sidebar and chart palettes are CSS variables in `app/globals.css` (light + dark). Primary accent is indigo/violet on a slate neutral base. Change the brand by editing `--primary` (and `--chart-1..5`) — everything else follows.
