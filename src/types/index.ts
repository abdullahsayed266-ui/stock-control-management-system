export type ThemeMode = 'light' | 'dark'

export type NavSectionId =
  | 'overview'
  | 'counting'
  | 'master-data'
  | 'analytics'
  | 'governance'

export type PhaseNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

export type SessionStatus =
  | 'draft'
  | 'scheduled'
  | 'in_progress'
  | 'pending_review'
  | 'approved'
  | 'closed'

export type CountMode = 'blind' | 'open'

export type CountType =
  | 'full'
  | 'cycle'
  | 'spot'
  | 'category'
  | 'sku_specific'

export type VarianceCategory = 'shortage' | 'surplus' | 'matched'

export type SyncStatus = 'saving' | 'saved' | 'pending_sync' | 'sync_failed'

export interface NavItem {
  id: string
  label: string
  shortLabel?: string
  path: string
  iconName: string
  section: NavSectionId
  phase: PhaseNumber
  description: string
  mobilePrimary?: boolean
  badge?: string
}

export interface ModuleBlueprint {
  path: string
  title: string
  subtitle: string
  phase: PhaseNumber
  phaseLabel: string
  dependencies: string[]
  plannedCapabilities: string[]
  databaseTables: string[]
  businessRules: string[]
}

export interface DemoSession {
  id: string
  code: string
  name: string
  warehouseCode: string
  warehouseName: string
  countType: CountType
  countMode: CountMode
  roundLabel: string
  status: SessionStatus
  progressPercent: number
  countedSkus: number
  totalSkus: number
  varianceItems: number
  assignedLead: string
  frozen: boolean
  updatedAt: string
}

export interface DemoActivityItem {
  id: string
  type: 'session' | 'variance' | 'recount' | 'import' | 'freeze' | 'approval'
  title: string
  detail: string
  timestamp: string
  statusLabel: string
  tone: 'navy' | 'teal' | 'warning' | 'danger' | 'success'
}
