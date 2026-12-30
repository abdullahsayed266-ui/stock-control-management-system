# Stock Control — Phase 1 Deliverables & Documentation

## Overview
Phase 1 establishes the production-ready frontend foundation for **Stock Control – Enterprise Inventory & Stock Count Management System**. It delivers the responsive multi-device layout shell, enterprise Navy & Teal design system (Light default + optional Dark theme), all 15 navigation routes, modular layered directory structure, reusable UI primitives, and an executive dashboard powered by clearly labeled temporary demo data.

## Technology Stack (Installed in Phase 1)
- React 19 + TypeScript 7.1 + Vite 8.4
- Tailwind CSS 3.4 + `tailwindcss-animate` + HSL CSS variable design tokens
- shadcn/ui component architecture (`@radix-ui/react-slot`, `dialog`, `dropdown-menu`, `separator`, `cva`, `clsx`, `tailwind-merge`)
- React Router DOM
- Lucide React Icons
- Recharts

## Project Directory Structure
```text
stock-control/
├── .env.example                 # Frontend-safe Supabase env variable template (Phase 2+)
├── components.json              # shadcn/ui registry configuration
├── index.html                   # Inter Google Font, metadata, theme hydration script
├── postcss.config.js            # Tailwind & Autoprefixer pipeline
├── tailwind.config.js           # Navy/Teal palette & enterprise layout tokens
├── vite.config.ts               # @/* alias & pinned dev server settings
├── public/
│   └── favicon.svg              # Custom navy/teal cube brand icon
├── docs/
│   └── PHASE1_SUMMARY.md        # This Phase 1 summary & file inventory
└── src/
    ├── app/
    │   └── App.tsx              # ThemeProvider, BrowserRouter, AppShell, 15 module routes
    ├── auth/                    # Reserved for Phase 2 Auth context & RBAC guards
    ├── components/
    │   ├── common/              # DemoDataBanner, KpiCard, NavIcon, PageHeader, StatusBadge
    │   ├── dashboard/           # DashboardCharts (Recharts), RecentSessionsTable
    │   ├── layout/              # AppShell, BrandMark, CommandSearchDialog, MobileBottomNav, Sidebar, TopBar
    │   └── ui/                  # badge, button, card, dialog, dropdown-menu, input, progress, separator
    ├── config/
    │   ├── moduleBlueprints.ts  # Phase 2–8 blueprints for the 14 non-dashboard routes
    │   └── navigation.ts        # 15-item grouped enterprise navigation registry
    ├── data/
    │   └── demoDashboard.ts     # TEMPORARY Phase 1 demo data (replaced in Phases 2 & 8)
    ├── hooks/
    │   ├── useOnlineStatus.ts   # Browser online/offline connectivity listener
    │   └── useTheme.tsx         # Light (default) / Dark theme context & localStorage persistence
    ├── lib/
    │   ├── formatters.ts        # Numeric, currency, percent, and signed variance formatters
    │   └── utils.ts             # cn() Tailwind class merging helper
    ├── modules/
    │   ├── audit/               # Reserved for Phase 2+ audit event service
    │   ├── barcode/             # Reserved for Phase 6 ZXing & HID scanner service
    │   ├── excel/               # Reserved for Phase 4 ExcelJS import/export engine
    │   ├── notifications/       # Reserved for Phase 8 notification dispatcher
    │   ├── offline/             # Reserved for Phase 6 IndexedDB & sync queue
    │   └── reports/             # Reserved for Phase 8 XLSX/PDF report generators
    ├── pages/
    │   ├── DashboardPage.tsx    # Executive dashboard (demo data + warehouse filter)
    │   ├── ModuleBlueprintPage.tsx # Honest Phase 2–8 blueprint view (no fake CRUD)
    │   └── NotFoundPage.tsx     # Fallback route
    ├── repositories/            # Reserved for Phase 2+ typed Supabase data access
    ├── services/                # Reserved for Phase 2+ domain business logic
    ├── types/
    │   └── index.ts             # Shared TypeScript domain interfaces
    ├── validation/              # Reserved for Phase 2+ shared Zod schemas
    ├── index.css                # Design tokens, dark theme overrides, utility classes
    └── main.tsx                 # React entry point
```

## Explicit Phase 1 Boundary
- **Implemented:** Project foundation, responsive shell (Desktop Sidebar + Top Bar + Mobile Bottom Nav + Mobile Drawer), Light/Dark theme toggle, Quick Module Search (`Ctrl+K`), Online/Offline browser status badge, all 15 routes, reusable UI primitives, Dashboard with 4 Recharts charts + sessions table + warehouse filter (using clearly labeled temporary demo data).
- **Not Yet Implemented (Phases 2–9):** Supabase connection, PostgreSQL schema/migrations, Authentication, RBAC/RLS policies, Blind Count DB isolation, Master Data CRUD, ExcelJS Import/Export, Stock Count Sessions/Rounds/Assignments/Execution, ZXing Barcode Scanning, IndexedDB Offline Sync, Stock Freeze, Variance/Recount/Approval/Adjustment workflows, Live Notifications, Reports PDF/XLSX export, Settings persistence, Automated QA & Production deployment.
