import { AlertTriangle, FlaskConical } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function DemoDataBanner() {
  return (
    <div
      role="status"
      className="flex flex-col gap-2 rounded-lg border border-amber-300/70 bg-amber-50/90 px-4 py-3 text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-200 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-2.5">
        <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
        <div className="text-xs leading-relaxed">
          <span className="font-semibold">Phase 1 Preview — Temporary Demo Data.</span>{' '}
          Charts and KPI metrics below illustrate the layout structure only. No database, authentication, or real inventory persistence is connected yet. Live Supabase integration begins in Phase 2.
        </div>
      </div>
      <Badge variant="warning" className="w-fit shrink-0">
        <AlertTriangle className="h-3 w-3" />
        Demo Data Only
      </Badge>
    </div>
  )
}
