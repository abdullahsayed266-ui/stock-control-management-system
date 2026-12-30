import { Link } from 'react-router-dom'
import { ArrowRight, Snowflake } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { CountModeBadge, SessionStatusBadge } from '@/components/common/StatusBadge'
import { formatNumber } from '@/lib/formatters'
import type { DemoSession } from '@/types'

interface RecentSessionsTableProps {
  sessions: DemoSession[]
}

export function RecentSessionsTable({ sessions }: RecentSessionsTableProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between gap-2 border-b border-border/70 pb-4">
        <div className="space-y-1">
          <CardTitle>Stock Count Sessions</CardTitle>
          <CardDescription>
            Representative session lifecycle preview (demo data — live engine in Phase 5)
          </CardDescription>
        </div>
        <Link
          to="/sessions"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-teal-600 transition-colors hover:text-teal-700 dark:text-teal-400"
        >
          Module blueprint
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="p-0">
        {sessions.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-muted-foreground">
            No demo sessions match the selected warehouse filter.
          </p>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3">Session</th>
                  <th className="px-4 py-3">Warehouse</th>
                  <th className="px-4 py-3">Mode</th>
                  <th className="px-4 py-3">Round</th>
                  <th className="px-4 py-3">Progress</th>
                  <th className="px-4 py-3 text-right">Variances</th>
                  <th className="px-5 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {sessions.map((session) => (
                  <tr
                    key={session.id}
                    className="transition-colors hover:bg-muted/35"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="whitespace-nowrap font-semibold text-foreground tabular-nums">
                          {session.code}
                        </span>
                        {session.frozen && (
                          <Badge
                            variant="navy"
                            title="Application-side snapshot freeze active (demo)"
                          >
                            <Snowflake className="h-3 w-3" />
                            Snapshot Frozen
                          </Badge>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {session.name}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-foreground">{session.warehouseCode}</p>
                      <p className="text-xs text-muted-foreground">{session.warehouseName}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <CountModeBadge mode={session.countMode} />
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted-foreground">
                      <p className="font-medium text-foreground">{session.roundLabel}</p>
                      <p>Lead: {session.assignedLead}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="w-36 space-y-1.5">
                        <div className="flex items-center justify-between text-xs tabular-nums">
                          <span className="text-muted-foreground">
                            {formatNumber(session.countedSkus)} / {formatNumber(session.totalSkus)}
                          </span>
                          <span className="font-semibold text-foreground">
                            {session.progressPercent}%
                          </span>
                        </div>
                        <Progress value={session.progressPercent} />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right tabular-nums">
                      <span
                        className={
                          session.varianceItems > 20
                            ? 'font-semibold text-red-600 dark:text-red-400'
                            : 'font-medium text-foreground'
                        }
                      >
                        {session.varianceItems}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <SessionStatusBadge status={session.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
