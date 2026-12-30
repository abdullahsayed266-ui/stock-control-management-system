import {
  BarChart3,
  Bell,
  ClipboardList,
  FileSpreadsheet,
  Layers,
  LayoutDashboard,
  Package,
  RefreshCw,
  Scale,
  ScanBarcode,
  Settings,
  ShieldCheck,
  UserCheck,
  Users,
  Warehouse,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  ClipboardList,
  ScanBarcode,
  Layers,
  UserCheck,
  Scale,
  RefreshCw,
  Package,
  Warehouse,
  FileSpreadsheet,
  BarChart3,
  Bell,
  Users,
  ShieldCheck,
  Settings,
}

export function NavIcon({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  const Icon = ICON_MAP[name] ?? LayoutDashboard
  return <Icon className={className} />
}
