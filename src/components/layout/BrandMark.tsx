import { cn } from '@/lib/utils'

interface BrandMarkProps {
  collapsed?: boolean
  className?: string
}

export function BrandMark({ collapsed = false, className }: BrandMarkProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-500 text-navy-950 shadow-sm">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2.5L20.5 7.25V16.75L12 21.5L3.5 16.75V7.25L12 2.5Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M3.5 7.25L12 12L20.5 7.25M12 12V21.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {!collapsed && (
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-bold tracking-tight text-white">
            Stock Control
          </p>
          <p className="truncate text-[10px] font-medium uppercase tracking-wider text-sidebar-muted">
            Enterprise Inventory
          </p>
        </div>
      )}
    </div>
  )
}
