/**
 * TEMPORARY PHASE 1 DEMO DATA
 * ---------------------------------------------------------------------------
 * This file contains static, illustrative sample data used solely to preview
 * the Phase 1 executive dashboard layout, charts, and responsive tables.
 *
 * Do NOT treat this data as live persistence. It will be replaced by typed
 * Supabase PostgreSQL queries and analytics views in Phases 2 and 8.
 */
import type { DemoActivityItem, DemoSession } from '@/types'

export interface DemoWarehouseOption {
  code: string
  name: string
  totalSkus: number
  systemQty: number
  countedQty: number
  stockValue: number
  varianceQty: number
  varianceValue: number
  accuracyRate: number
  shortageUnits: number
  surplusUnits: number
}

export const DEMO_WAREHOUSES: DemoWarehouseOption[] = [
  {
    code: 'WH-01',
    name: 'Cairo Central DC',
    totalSkus: 4820,
    systemQty: 142600,
    countedQty: 138440,
    stockValue: 1845000,
    varianceQty: -186,
    varianceValue: -6420,
    accuracyRate: 98.4,
    shortageUnits: 312,
    surplusUnits: 126,
  },
  {
    code: 'WH-02',
    name: 'Alexandria Port Hub',
    totalSkus: 3290,
    systemQty: 96400,
    countedQty: 91200,
    stockValue: 1120000,
    varianceQty: -94,
    varianceValue: -3180,
    accuracyRate: 97.6,
    shortageUnits: 178,
    surplusUnits: 84,
  },
  {
    code: 'WH-03',
    name: '6th October Fulfillment',
    totalSkus: 2640,
    systemQty: 71800,
    countedQty: 69950,
    stockValue: 865000,
    varianceQty: 42,
    varianceValue: 1490,
    accuracyRate: 99.1,
    shortageUnits: 64,
    surplusUnits: 106,
  },
  {
    code: 'WH-04',
    name: 'Mansoura Regional Depot',
    totalSkus: 1750,
    systemQty: 43200,
    countedQty: 39800,
    stockValue: 510000,
    varianceQty: -68,
    varianceValue: -2140,
    accuracyRate: 96.9,
    shortageUnits: 121,
    surplusUnits: 53,
  },
]

export const DEMO_ACCURACY_TREND = [
  { month: 'Jul', accuracy: 96.2, target: 98.0 },
  { month: 'Aug', accuracy: 96.8, target: 98.0 },
  { month: 'Sep', accuracy: 97.1, target: 98.0 },
  { month: 'Oct', accuracy: 97.9, target: 98.0 },
  { month: 'Nov', accuracy: 98.2, target: 98.0 },
  { month: 'Dec', accuracy: 98.1, target: 98.0 },
]

export const DEMO_CATEGORY_VARIANCE = [
  { category: 'Electronics', shortage: 185, surplus: 62 },
  { category: 'Fasteners', shortage: 142, surplus: 118 },
  { category: 'Packaging', shortage: 112, surplus: 74 },
  { category: 'Spare Parts', shortage: 138, surplus: 48 },
  { category: 'Apparel', shortage: 98, surplus: 67 },
]

export const DEMO_MONTHLY_PERFORMANCE = [
  { month: 'Jul', completed: 14, sessions: 16 },
  { month: 'Aug', completed: 18, sessions: 19 },
  { month: 'Sep', completed: 15, sessions: 15 },
  { month: 'Oct', completed: 21, sessions: 22 },
  { month: 'Nov', completed: 19, sessions: 20 },
  { month: 'Dec', completed: 24, sessions: 26 },
]

export const DEMO_SESSIONS: DemoSession[] = [
  {
    id: 'demo-1',
    code: 'SC-2026-0412',
    name: 'Q4 Full Annual Stock Count',
    warehouseCode: 'WH-01',
    warehouseName: 'Cairo Central DC',
    countType: 'full',
    countMode: 'blind',
    roundLabel: 'Round 2 — Verification',
    status: 'in_progress',
    progressPercent: 78,
    countedSkus: 3760,
    totalSkus: 4820,
    varianceItems: 64,
    assignedLead: 'Nadia Hassan',
    frozen: true,
    updatedAt: '12 min ago',
  },
  {
    id: 'demo-2',
    code: 'SC-2026-0415',
    name: 'High-Value Electronics Cycle Count',
    warehouseCode: 'WH-02',
    warehouseName: 'Alexandria Port Hub',
    countType: 'cycle',
    countMode: 'blind',
    roundLabel: 'Round 1 — Initial',
    status: 'pending_review',
    progressPercent: 100,
    countedSkus: 640,
    totalSkus: 640,
    varianceItems: 19,
    assignedLead: 'Karim El-Sayed',
    frozen: true,
    updatedAt: '48 min ago',
  },
  {
    id: 'demo-3',
    code: 'SC-2026-0418',
    name: 'Zone B Spot Check',
    warehouseCode: 'WH-03',
    warehouseName: '6th October Fulfillment',
    countType: 'spot',
    countMode: 'open',
    roundLabel: 'Final Count',
    status: 'approved',
    progressPercent: 100,
    countedSkus: 215,
    totalSkus: 215,
    varianceItems: 3,
    assignedLead: 'Omar Farouk',
    frozen: false,
    updatedAt: '2 hr ago',
  },
  {
    id: 'demo-4',
    code: 'SC-2026-0420',
    name: 'Spare Parts Category Count',
    warehouseCode: 'WH-04',
    warehouseName: 'Mansoura Regional Depot',
    countType: 'category',
    countMode: 'blind',
    roundLabel: 'Round 1 — Initial',
    status: 'scheduled',
    progressPercent: 0,
    countedSkus: 0,
    totalSkus: 510,
    varianceItems: 0,
    assignedLead: 'Salma Mahmoud',
    frozen: false,
    updatedAt: 'Yesterday',
  },
  {
    id: 'demo-5',
    code: 'SC-2026-0409',
    name: 'Fasteners Monthly Verification',
    warehouseCode: 'WH-01',
    warehouseName: 'Cairo Central DC',
    countType: 'cycle',
    countMode: 'blind',
    roundLabel: 'Final Count',
    status: 'closed',
    progressPercent: 100,
    countedSkus: 890,
    totalSkus: 890,
    varianceItems: 11,
    assignedLead: 'Tarek Mansour',
    frozen: false,
    updatedAt: '2 days ago',
  },
]

export const DEMO_RECENT_ACTIVITY: DemoActivityItem[] = [
  {
    id: 'act-1',
    type: 'freeze',
    title: 'Snapshot Freeze Enabled — WH-01',
    detail: 'SC-2026-0412 captured immutable baseline snapshot v2026.12.29.',
    timestamp: '14 min ago',
    statusLabel: 'Snapshot Frozen',
    tone: 'navy',
  },
  {
    id: 'act-2',
    type: 'recount',
    title: 'Recount Requested — 14 SKUs',
    detail: 'Variance exceeded 2.0% threshold in Zone A, Rack R-04.',
    timestamp: '41 min ago',
    statusLabel: 'Recount',
    tone: 'warning',
  },
  {
    id: 'act-3',
    type: 'approval',
    title: 'Adjustment Batch Approved',
    detail: 'SC-2026-0418 approved by Inventory Manager; ready for Excel export.',
    timestamp: '2 hr ago',
    statusLabel: 'Approved',
    tone: 'success',
  },
  {
    id: 'act-4',
    type: 'import',
    title: 'Stock Snapshot File Validated',
    detail: '12,500 rows verified across 4 warehouses with 0 blocking errors.',
    timestamp: '5 hr ago',
    statusLabel: 'Validated',
    tone: 'teal',
  },
]

export const DEMO_NOTIFICATIONS_PREVIEW = [
  {
    id: 'n-1',
    title: 'Recount required on SC-2026-0412',
    detail: '14 SKUs in WH-01 Zone A exceeded configured variance threshold.',
    time: '41 min ago',
  },
  {
    id: 'n-2',
    title: 'Session SC-2026-0415 awaiting review',
    detail: 'Round 1 completed by Alexandria team (19 variance items).',
    time: '48 min ago',
  },
  {
    id: 'n-3',
    title: 'Preview only — Phase 8 live alerts',
    detail: 'Database-driven real-time notifications will replace sample items.',
    time: 'System notice',
  },
]
