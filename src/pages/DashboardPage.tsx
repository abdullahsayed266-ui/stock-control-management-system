import { useMemo, useState } from 'react'
import {
  Activity,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  DollarSign,
  PackageCheck,
  Scale,
  Warehouse,
} from 'lucide-react'
import { DemoDataBanner } from '@/components/common/DemoDataBanner'
import { PageHeader } from '@/components/common/PageHeader'
import { KpiCard } from '@/components/common/KpiCard'
import { DashboardCharts } from '@/components/dashboard/DashboardCharts'
import { RecentSessionsTable } from '@/components/dashboard/RecentSessionsTable'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  DEMO_RECENT_ACTIVITY,
  DEMO_SESSIONS,
  DEMO_WAREHOUSES,
} from '@/data/demoDashboard'
import {
  formatCurrency,
  formatNumber,
  formatPercent,
  formatSignedNumber,
} from '@/lib/formatters'

export function DashboardPage() {
  const [selectedWarehouse, setSelectedWarehouse] = useState<string>('ALL')

  const summary = useMemo(() => {
    const scope =
      selectedWarehouse === 'ALL'
        ? DEMO_WAREHOUSES
        : DEMO_WAREHOUSES.filter((w) => w.code === selectedWarehouse)

    const totalWarehouses = scope.length
    const totalSkus = scope.reduce((acc, w) => acc + w.totalSkus, 0)
    const systemQty = scope.reduce((acc, w) => acc + w.systemQty, 0)
    const countedQty = scope.reduce((acc, w) => acc + w.countedQty, 0)
    const stockValue = scope.reduce((acc, w) => acc + w.stockValue, 0)
    const varianceQty = scope.reduce((acc, w) => acc + w.varianceQty, 0)
    const varianceValue = scope.reduce((acc, w) => acc + w.varianceValue, 0)
    const avgAccuracy =
      scope.length > 0
        ? scope.reduce((acc, w) => acc + w.accuracyRate, 0) / scope.length
        : 0

    const scopedSessions =
      selectedWarehouse === 'ALL'
        ? DEMO_SESSIONS
        : DEMO_SESSIONS.filter((s) => s.warehouseCode === selectedWarehouse)

    const activeSessions = scopedSessions.filter(
      (s) => s.status === 'in_progress' || s.status === 'pending_review',
    ).length

    return {
      totalWarehouses,
      totalSkus,
      systemQty,
      countedQty,
      stockValue,
      varianceQty,
      varianceValue,
      avgAccuracy,
      scopedSessions,
      activeSessions,
    }
  }, [selectedWarehouse])

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Executive Dashboard"
        description="Multi-warehouse inventory accuracy, counting progress, and variance overview."
        badge={<Badge variant="teal">Phase 1 Foundation</Badge>}
        actions={
          <div className="flex items-center gap-2">
            <label
              htmlFor="warehouse-filter"
              className="text-xs font-medium text-muted-foreground"
            >
              Warehouse:
            </label>
            <select
              id="warehouse-filter"
              value={selectedWarehouse}
              onChange={(e) => setSelectedWarehouse(e.target.value)}
              className="h-9 rounded-md border border-input bg-card px-3 text-xs font-medium text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="ALL">All Warehouses (4)</option>
              {DEMO_WAREHOUSES.map((wh) => (
                <option key={wh.code} value={wh.code}>
                  {wh.code} — {wh.name}
                </option>
              ))}
            </select>
          </div>
        }
      />

      <DemoDataBanner />

      {/* Primary KPI Grid */}
      <section aria-label="Key performance indicators" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Stock Accuracy Rate"
          value={formatPercent(summary.avgAccuracy)}
          icon={CheckCircle2}
          tone="teal"
          trend={{ label: '+0.4%', direction: 'up', tone: 'positive' }}
          subtitle="Target: 98.0%"
        />
        <KpiCard
          label="Total Warehouses / SKUs"
          value={`${summary.totalWarehouses} / ${formatNumber(summary.totalSkus)}`}
          icon={Warehouse}
          tone="navy"
          subtitle="Active sites & variants"
        />
        <KpiCard
          label="Counted vs. System Qty"
          value={formatNumber(summary.countedQty)}
          icon={Boxes}
          tone="navy"
          subtitle={`of ${formatNumber(summary.systemQty)} snapshot units`}
        />
        <KpiCard
          label="Net Variance Quantity"
          value={formatSignedNumber(summary.varianceQty)}
          icon={Scale}
          tone={summary.varianceQty < 0 ? 'danger' : 'teal'}
          trend={{
            label: formatCurrency(summary.varianceValue),
            direction: summary.varianceQty < 0 ? 'down' : 'up',
            tone: summary.varianceQty < 0 ? 'negative' : 'positive',
          }}
          subtitle="Est. variance value"
        />
      </section>

      {/* Secondary Operational KPI Strip */}
      <section aria-label="Operational summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <KpiCard
          label="Total Stock Value"
          value={formatCurrency(summary.stockValue)}
          icon={DollarSign}
          tone="navy"
          subtitle="Based on demo unit costs"
        />
        <KpiCard
          label="Active / Pending Review Sessions"
          value={String(summary.activeSessions)}
          icon={ClipboardCheck}
          tone="warning"
          subtitle={`${summary.scopedSessions.length} total shown below`}
        />
        <KpiCard
          label="Snapshot Coverage"
          value={formatPercent(
            summary.systemQty > 0 ? (summary.countedQty / summary.systemQty) * 100 : 0,
          )}
          icon={PackageCheck}
          tone="teal"
          subtitle="Counted against baseline"
        />
      </section>

      {/* Analytics Charts */}
      <section aria-label="Analytics charts">
        <DashboardCharts
          warehouses={DEMO_WAREHOUSES}
          selectedWarehouse={selectedWarehouse}
        />
      </section>

      {/* Sessions Table + Activity Feed */}
      <section className="grid grid-cols-1 gap-4 2xl:grid-cols-3">
        <div className="2xl:col-span-2">
          <RecentSessionsTable sessions={summary.scopedSessions} />
        </div>

        <Card>
          <CardHeader className="border-b border-border/70 pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                Operational Activity
              </CardTitle>
              <Badge variant="muted">Demo</Badge>
            </div>
            <CardDescription>
              Audit log preview — live append-only feed connects in Phase 2
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y divide-border/70">
              {DEMO_RECENT_ACTIVITY.map((item) => (
                <li key={item.id} className="px-5 py-3.5 transition-colors hover:bg-muted/35">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-foreground">{item.title}</p>
                    <Badge variant={item.tone}>{item.statusLabel}</Badge>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                  <p className="mt-1.5 text-[11px] text-muted-foreground/80">
                    {item.timestamp}
                  </p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
