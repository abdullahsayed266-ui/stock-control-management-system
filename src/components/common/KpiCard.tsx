import type { LucideIcon } from 'lucide-react'
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface KpiCardProps {
  label: string
  value: string
  subtitle?: string
  icon: LucideIcon
  trend?: {
    label: string
    direction: 'up' | 'down' | 'flat'
    tone?: 'positive' | 'negative' | 'neutral'
  }
  tone?: 'navy' | 'teal' | 'warning' | 'danger'
}

const ICON_TONE_CLASSES: Record<NonNullable<KpiCardProps['tone']>, string> = {
  navy: 'bg-navy-50 text-navy-800 dark:bg-navy-900/70 dark:text-navy-200',
  teal: 'bg-teal-50 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
  warning: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  danger: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300',
}

export function KpiCard({
  label,
  value,
  subtitle,
  icon: Icon,
  trend,
  tone = 'navy',
}: KpiCardProps) {
  const TrendIcon =
    trend?.direction === 'up'
      ? ArrowUpRight
      : trend?.direction === 'down'
        ? ArrowDownRight
        : Minus

  const trendClass =
    trend?.tone === 'positive'
      ? 'text-emerald-700 dark:text-emerald-400'
      : trend?.tone === 'negative'
        ? 'text-red-600 dark:text-red-400'
        : 'text-muted-foreground'

  return (
    <Card className="transition-shadow hover:shadow-card-hover">
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="truncate text-2xl font-bold tracking-tight text-foreground tabular-nums">
              {value}
            </p>
          </div>
          <div
            className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
              ICON_TONE_CLASSES[tone],
            )}
          >
            <Icon className="h-[18px] w-[18px]" />
          </div>
        </div>
        {(subtitle || trend) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border/60 pt-2.5 text-xs">
            {trend && (
              <span className={cn('inline-flex items-center gap-0.5 font-medium tabular-nums', trendClass)}>
                <TrendIcon className="h-3.5 w-3.5" />
                {trend.label}
              </span>
            )}
            {subtitle && (
              <span className="truncate text-muted-foreground">{subtitle}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
