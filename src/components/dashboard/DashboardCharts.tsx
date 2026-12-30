import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useTheme } from '@/hooks/useTheme'
import {
  DEMO_ACCURACY_TREND,
  DEMO_CATEGORY_VARIANCE,
  DEMO_MONTHLY_PERFORMANCE,
  type DemoWarehouseOption,
} from '@/data/demoDashboard'

interface DashboardChartsProps {
  warehouses: DemoWarehouseOption[]
  selectedWarehouse: string
}

export function DashboardCharts({
  warehouses,
  selectedWarehouse,
}: DashboardChartsProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const gridStroke = isDark ? '#1E2D3D' : '#E2E8F0'
  const axisTick = isDark ? '#94A3B8' : '#64748B'
  const navyColor = isDark ? '#60A5FA' : '#0F2B46'
  const tealColor = isDark ? '#2DD4BF' : '#0D9488'
  const shortageColor = isDark ? '#F87171' : '#DC2626'
  const surplusColor = isDark ? '#2DD4BF' : '#0D9488'
  const targetColor = isDark ? '#475569' : '#94A3B8'

  const tooltipStyle = {
    backgroundColor: isDark ? '#0F1A28' : '#FFFFFF',
    border: `1px solid ${isDark ? '#1E2D3D' : '#E2E8F0'}`,
    borderRadius: '8px',
    fontSize: '12px',
    color: isDark ? '#F1F5F9' : '#0F172A',
    boxShadow: '0 4px 12px rgba(15, 43, 70, 0.08)',
  }

  const warehouseChartData = warehouses
    .filter((wh) => selectedWarehouse === 'ALL' || wh.code === selectedWarehouse)
    .map((wh) => ({
      name: wh.code,
      shortage: wh.shortageUnits,
      surplus: wh.surplusUnits,
      accuracy: wh.accuracyRate,
    }))

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      {/* Stock Accuracy Trend */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Stock Accuracy Trend</CardTitle>
          <CardDescription>
            6-month accuracy rate vs. 98.0% operational target (demo data)
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[260px] pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={DEMO_ACCURACY_TREND} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: axisTick, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis
                domain={[95, 100]}
                tickFormatter={(v: number) => `${v}%`}
                tick={{ fill: axisTick, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value: unknown) => [`${String(value)}%`, '']}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line
                type="monotone"
                dataKey="accuracy"
                name="Accuracy Rate"
                stroke={tealColor}
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: tealColor }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="target"
                name="Target (98%)"
                stroke={targetColor}
                strokeWidth={1.5}
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Variance by Warehouse (Shortage vs Surplus) */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Variance by Warehouse</CardTitle>
          <CardDescription>
            Shortage vs. surplus units across active sites (demo data)
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[260px] pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={warehouseChartData} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis dataKey="name" tick={{ fill: axisTick, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisTick, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="shortage" name="Shortage Units" fill={shortageColor} radius={[4, 4, 0, 0]} maxBarSize={36} />
              <Bar dataKey="surplus" name="Surplus Units" fill={surplusColor} radius={[4, 4, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Variance by Product Category */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Variance by Product Category</CardTitle>
          <CardDescription>
            Discrepancy distribution across primary SKU categories (demo data)
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[260px] pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={DEMO_CATEGORY_VARIANCE}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 12, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} horizontal={false} />
              <XAxis type="number" tick={{ fill: axisTick, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis
                dataKey="category"
                type="category"
                width={82}
                tick={{ fill: axisTick, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="shortage" name="Shortage" stackId="a" fill={navyColor} maxBarSize={20} />
              <Bar dataKey="surplus" name="Surplus" stackId="a" fill={tealColor} radius={[0, 4, 4, 0]} maxBarSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Monthly Counting Performance */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Monthly Counting Performance</CardTitle>
          <CardDescription>
            Scheduled vs. completed stock count sessions by month (demo data)
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[260px] pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DEMO_MONTHLY_PERFORMANCE} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: axisTick, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisTick, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="sessions" name="Total Sessions" fill={navyColor} radius={[4, 4, 0, 0]} maxBarSize={28} />
              <Bar dataKey="completed" name="Completed" fill={tealColor} radius={[4, 4, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
