# Stock Control — Architecture & Database Blueprint

> [!IMPORTANT]
> This blueprint covers the pre-implementation analysis required before Phase 1 coding. **Phase 1 only** implements the project foundation, design system, responsive shell, navigation across all 15 modules, reusable UI components, and a clearly labeled temporary demo dashboard. Database persistence, authentication, Excel processing, barcode scanning, offline sync, and workflows begin in Phases 2–9 pending approval.

---

## 1. Requirements Analysis

**Product:** Centralized, multi-warehouse, enterprise-grade Stock Count Management System for daily operations across warehouse employees, supervisors, inventory managers, auditors, and executives.

### Core Functional Domains
| Domain | Key Capabilities |
| :--- | :--- |
| **Security & RBAC** | 7 roles (`super_admin`, `inventory_manager`, `warehouse_manager`, `supervisor`, `stock_counter`, `auditor`, `viewer`), warehouse-scoped access, backend RLS enforcement, Blind Count data isolation |
| **Master Data** | Multi-warehouse hierarchy (`Warehouse → Zone → Rack → Shelf → Bin`), products, SKU variants, multiple barcodes per SKU (EAN-13, UPC-A, Code 128), serial/batch tracking |
| **Excel Engine** | 11-step import wizard (upload, type, sheet/header parse, column mapping, preview, validation, inline fix/exclude, transactional commit, summary, error XLSX download, import history) |
| **Stock Count Engine** | Sessions (Full, Cycle, Spot, Category, SKU-Specific), Blind vs Open mode, immutable stock snapshots, multi-round counting (First / Second / Final + ad-hoc), assignments with overlap detection |
| **Execution & Offline** | Camera/USB/Bluetooth barcode scanning, manual search, auto-save status machine (`Saving`, `Saved`, `Pending Sync`, `Sync Failed`), IndexedDB persistent queue, PWA service worker, conflict-safe sync |
| **Freeze & Reconciliation** | Application-level stock freeze (explicitly distinguished from external ERP freeze), auto variance calculation, recount workflows, configurable threshold & multi-step approval workflows, segregation of duties, exportable stock adjustments |
| **Observability & Governance** | In-app notifications, executive KPI dashboard, 14 structured reports (XLSX & PDF export), immutable append-only audit logs, centralized configurable settings |

### Non-Negotiable Constraints
1. No fake business persistence — every non-Phase-1 route clearly indicates its scheduled phase rather than pretending to execute CRUD.
2. Blind Counting MUST be enforced at the PostgreSQL/RLS/view layer so `stock_counter` clients cannot read `system_qty` via direct API requests.
3. Snapshots and prior counting rounds are immutable — adjustments and recounts append new records rather than mutating history.
4. No service-role keys or secrets in frontend bundles.

---

## 2. Technical Dependencies

| Layer | Technology | Phase Introduced | Purpose |
| :--- | :--- | :--- | :--- |
| **Core UI** | `react`, `react-dom`, `typescript`, `vite` | Phase 1 | SPA runtime, strict typing, fast build |
| **Routing** | `react-router-dom` | Phase 1 | Client-side routing for all 15 modules |
| **Styling & Design** | `tailwindcss` v3.4, `postcss`, `autoprefixer`, `tailwindcss-animate` | Phase 1 | Enterprise token system, light/dark themes |
| **Component Primitives** | `class-variance-authority`, `clsx`, `tailwind-merge`, `@radix-ui/*` (shadcn/ui pattern) | Phase 1 | Accessible, composable UI primitives |
| **Icons** | `lucide-react` | Phase 1 | Consistent crisp line iconography |
| **Charts** | `recharts` | Phase 1 | Executive analytics visualizations |
| **Backend & DB** | `@supabase/supabase-js`, PostgreSQL, Supabase Auth, Storage, RLS, Edge Functions | Phase 2 | Auth, relational DB, strict RLS, transactional RPCs |
| **Forms & Validation** | `react-hook-form`, `zod`, `@hookform/resolvers` | Phase 2–3 | Shared schema validation for forms & imports |
| **Excel Processing** | `exceljs` | Phase 4 | Multi-sheet import, validation error exports, report XLSX |
| **Barcode Scanning** | `@zxing/browser`, `@zxing/library` | Phase 6 | Camera barcode reading (EAN-13, UPC-A, Code 128) |
| **Offline & PWA** | `idb` (IndexedDB), `vite-plugin-pwa` (Workbox) | Phase 6 | Offline dataset cache, persistent mutation queue, SW fallback |
| **PDF Export** | `jspdf`, `jspdf-autotable` | Phase 8 | Structured downloadable PDF reports |
| **Testing** | `vitest`, `@testing-library/react`, `playwright` (optional E2E) | Phase 9 | Unit, integration, RLS & offline sync verification |

---

## 3. Proposed Application Architecture

Strict modular separation of concerns keeps React components focused on presentation and interaction while isolating business rules, database access, validation, and offline synchronization:

```mermaid
flowchart TD
    UI["1. UI Components (src/components/ui, common, layout)"]
    Pages["2. Application Pages (src/pages/* - 15 modules)"]
    Services["3. Business Logic & Services (src/services/*)"]
    Auth["5. Auth & RBAC (src/auth/*)"]
    Val["6. Validation Schemas (src/validation/*)"]
    DB["4. Database Services (src/lib/supabase, src/repositories/*)"]
    Excel["7. Excel Engine (src/modules/excel/*)"]
    Barcode["8. Barcode Engine (src/modules/barcode/*)"]
    Offline["9. Offline Sync & IndexedDB (src/modules/offline/*)"]
    Notify["10. Notifications (src/modules/notifications/*)"]
    Reports["11. Reporting & Analytics (src/modules/reports/*)"]
    Audit["12. Audit Logging (src/modules/audit/*)"]
    Supa["Supabase (PostgreSQL + RLS + RPC + Storage + Edge Functions)"]

    Pages --> UI
    Pages --> Services
    Pages --> Auth
    Pages --> Val
    Services --> DB
    Services --> Excel
    Services --> Barcode
    Services --> Offline
    Services --> Notify
    Services --> Reports
    Services --> Audit
    DB --> Supa
    Offline --> DB
```

### Target Project Folder Structure
```text
stock-control/
├── public/                     # Static assets, PWA manifest & icons (Phase 6)
├── docs/                       # Architecture, schema, business rules docs
├── src/
│   ├── app/                    # Router, providers (Theme, Query/Auth in Phase 2)
│   ├── assets/                 # Local bundled assets
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives (button, card, badge, input, etc.)
│   │   ├── common/             # Reusable domain-agnostic (KpiCard, StatusBadge, PageHeader, PhaseBanner)
│   │   └── layout/             # AppShell, Sidebar, TopBar, MobileBottomNav, ThemeToggle
│   ├── config/                 # Navigation registry, app metadata, phase definitions
│   ├── data/                   # TEMPORARY Phase 1 demo data (clearly isolated & labeled)
│   ├── hooks/                  # Reusable hooks (useTheme, useMediaQuery, etc.)
│   ├── lib/                    # Core utilities (cn, formatters, supabase client in Phase 2)
│   ├── pages/                  # 15 module pages (Dashboard live demo; 14 structured Phase 2-8 views)
│   ├── auth/                   # (Phase 2) Auth context, role guards, permission matrix
│   ├── repositories/           # (Phase 2+) Typed Supabase data access repositories
│   ├── services/               # (Phase 2+) Pure business logic & orchestration
│   ├── validation/             # (Phase 2+) Zod schemas shared by forms, Excel & sync
│   ├── modules/
│   │   ├── excel/              # (Phase 4) ExcelJS parser, mapper, validator, exporter
│   │   ├── barcode/            # (Phase 6) ZXing camera & HID keyboard scanner service
│   │   ├── offline/            # (Phase 6) IndexedDB store, op queue, conflict resolver
│   │   ├── notifications/      # (Phase 8) In-app notification dispatcher & preferences
│   │   ├── reports/            # (Phase 8) Report builders, XLSX/PDF exporters
│   │   └── audit/              # (Phase 2+) Audit event client & diff helpers
│   ├── types/                  # Shared TypeScript interfaces & DB types
│   ├── index.css               # Design tokens (Navy #0F2B46, Teal #0D9488), themes
│   └── main.tsx                # Application entry point
└── supabase/                   # (Phase 2) migrations, seeds, RLS policies, edge functions
```

---

## 4. Risk Analysis & Mitigations

| Risk | Impact | Likelihood | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| **Blind Count data leakage** | High (integrity breach) | High if naive | Never expose `stock_snapshot_items.system_qty` to `stock_counter` via direct table `SELECT`. Serve counter tasks through RLS-gated views/RPCs that omit `system_qty` when `count_mode = 'blind'`. |
| **Duplicate/conflicting offline count entries** | High (bad inventory) | High | Generate client UUIDv7/UUIDv4 idempotency keys per operation; enforce `UNIQUE(client_entry_id)` on `stock_count_entries`; detect concurrent edits by round/location/SKU and surface explicit conflict resolution UI rather than silent overwrite. |
| **Background Sync unsupported on iOS Safari** | Medium | High | Implement deterministic sync triggers on `window` `online`, `visibilitychange`, app startup, periodic foreground retry, and manual **Sync Now** button. |
| **Partial/corrupt Excel imports** | High | Medium | Validate entire staging payload client-side + server-side; commit through PostgreSQL transactional RPC (`rpc_commit_import_job`) so invalid rows never partially mutate master tables. |
| **External ERP freeze misconception** | Medium | High | UI explicitly distinguishes **Application-Side Snapshot Freeze** from **Physical/ERP Movement Freeze**, logs authorized movement exceptions, and exports approved adjustments for ERP entry. |
| **Concurrent assignment overlaps** | Medium | Medium | Enforce partial unique index on `(round_id, location_id, sku)` for active assignments unless an explicit `allow_overlap` supervisor override flag is recorded and audited. |
| **Large catalog offline storage limits** | Medium | Medium | Download only assigned sessions, active locations, and scoped SKUs/barcodes into IndexedDB rather than full enterprise catalog. |

---

## 5. Database Schema & Entity Relationships

Normalized PostgreSQL schema with UUID primary keys, `timestamptz` UTC timestamps, strict foreign keys, soft-deletes (`deleted_at`) on master data, and append-only protections on snapshots, entries, and audit logs.

### Core Entity Relationship Diagram
```mermaid
erDiagram
    warehouses ||--o{ warehouse_zones : contains
    warehouse_zones ||--o{ warehouse_locations : contains
    warehouses ||--o{ user_warehouse_access : grants
    profiles ||--o{ user_warehouse_access : has
    profiles ||--o{ user_roles : assigned
    roles ||--o{ user_roles : defines
    roles ||--o{ role_permissions : grants
    permissions ||--o{ role_permissions : defines

    product_categories ||--o{ products : classifies
    products ||--o{ product_variants : has
    product_variants ||--o{ product_barcodes : identified_by

    warehouses ||--o{ stock_snapshots : captures
    stock_snapshots ||--o{ stock_snapshot_items : lists
    product_variants ||--o{ stock_snapshot_items : snapshots
    warehouse_locations ||--o{ stock_snapshot_items : locates

    warehouses ||--o{ stock_count_sessions : hosts
    stock_snapshots ||--o{ stock_count_sessions : freezes_baseline
    stock_count_sessions ||--o{ counting_rounds : organizes
    counting_rounds ||--o{ stock_count_assignments : assigns
    counting_rounds ||--o{ stock_count_entries : records
    stock_count_sessions ||--o{ stock_variances : calculates
    stock_variances ||--o{ recount_requests : triggers
    stock_variances ||--o{ approval_records : reviews
    approval_records ||--o{ stock_adjustments : authorizes

    warehouses ||--o{ stock_freezes : enforces
    import_jobs ||--o{ import_errors : reports
```

### Complete Table Registry (32 Core Tables)
- **User & Security:** `profiles`, `roles`, `permissions`, `role_permissions`, `user_roles`, `user_warehouse_access`
- **Warehouse:** `warehouses`, `warehouse_zones`, `warehouse_locations` *(supports Zone → Rack → Shelf → Bin via `location_type` & self-referencing `parent_location_id`)*
- **Product:** `product_categories`, `products`, `product_variants`, `product_barcodes`
- **Inventory:** `stock_snapshots`, `stock_snapshot_items`, `stock_movements`, `stock_freezes`
- **Stock Counting:** `stock_count_sessions`, `counting_rounds`, `counting_round_assignments`, `stock_count_assignments`, `stock_count_items`, `stock_count_entries`
- **Variance & Approval:** `variance_reasons`, `stock_variances`, `recount_requests`, `approval_workflows`, `approval_records`, `stock_adjustments`
- **System:** `import_jobs`, `import_errors`, `notifications`, `audit_logs`

---

## 6. Phased Development Roadmap

| Phase | Scope | Exit Gate |
| :--- | :--- | :--- |
| **Phase 1** *(Current)* | Project foundation, Tailwind + shadcn/ui setup, modular folder architecture, responsive Desktop/Mobile shell, 15-item nav, Light/Dark theme, clearly labeled demo Dashboard | Clean `tsc` + `vite build`, verified responsive navigation & theme toggle, user approval |
| **Phase 2** | Supabase setup, SQL migrations (32 tables), indexes, RLS policies, Blind Count views, Auth flow, RBAC guards, Audit Log writer | Auth & RLS test matrix passing across all 7 roles |
| **Phase 3** | Warehouse hierarchy CRUD, Products, Variants, Barcodes, Category management | Real DB CRUD with Zod validation & warehouse scoping |
| **Phase 4** | ExcelJS 11-step Import Center, column mapping, transactional RPC commit, downloadable error XLSX, Import History | Import validation & rollback verified with malformed datasets |
| **Phase 5** | Stock Count Sessions, immutable Snapshots, Counting Rounds, Assignments w/ overlap prevention, Count Execution, Blind Count enforcement | End-to-end Blind vs Open session verified via DB & API |
| **Phase 6** | ZXing camera + HID USB/Bluetooth scanning, auto-save state machine, IndexedDB offline cache, SW fallback, idempotent sync & conflict UI | Offline disconnect/reload/reconnect test zero-loss verified |
| **Phase 7** | Stock Freeze & exceptions, auto Variance engine, Recount requests, Approval workflows w/ thresholds & SoD, exportable Stock Adjustments | Complete discrepancy-to-adjustment audit chain verified |
| **Phase 8** | Notification Center, live DB Dashboard analytics, 14 structured Reports with XLSX & PDF export, Settings module | All KPIs driven by live PostgreSQL queries |
| **Phase 9** | Functional, security, RLS, offline, barcode, responsive & performance QA; Vercel + Supabase production deployment | Production readiness checklist signed off |

---

## 7. External Services & Credentials Required (Starting Phase 2)

> [!NOTE]
> **Phase 1 requires zero external credentials.** All services below are needed starting Phase 2 and Phase 9.

| Service | Environment Variables | Where Stored |
| :--- | :--- | :--- |
| **Supabase Project** (Auth, Postgres, Storage, Edge Functions) | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | `.env.local` & Vercel Env (frontend-safe) |
| **Supabase Edge Functions / Migrations** | `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_DB_URL` | **Server-side / CI only — never exposed in frontend code** |
| **Vercel** (Production Hosting) | Git repository link + frontend env vars | Vercel Project Settings |
| **Optional Email/Alerts Provider** (e.g., Resend / SMTP) | `RESEND_API_KEY` | Supabase Edge Function Secrets (Phase 8 optional) |
