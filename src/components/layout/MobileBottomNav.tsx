import { Menu } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { NavIcon } from '@/components/common/NavIcon'
import { MOBILE_PRIMARY_NAV_ITEMS } from '@/config/navigation'
import { cn } from '@/lib/utils'

interface MobileBottomNavProps {
  onOpenMore: () => void
}

export function MobileBottomNav({ onOpenMore }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/90 lg:hidden"
    >
      <div className="grid h-16 grid-cols-5 items-center px-1">
        {MOBILE_PRIMARY_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              cn(
                'flex h-full flex-col items-center justify-center gap-1 rounded-md text-[10px] font-medium transition-colors',
                isActive
                  ? 'text-teal-600 dark:text-teal-400'
                  : 'text-muted-foreground hover:text-foreground',
              )
            }
          >
            <NavIcon name={item.iconName} className="h-5 w-5" />
            <span className="truncate">{item.shortLabel ?? item.label}</span>
          </NavLink>
        ))}

        <button
          type="button"
          onClick={onOpenMore}
          className="flex h-full flex-col items-center justify-center gap-1 rounded-md text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Open all modules menu"
        >
          <Menu className="h-5 w-5" />
          <span>More</span>
        </button>
      </div>
    </nav>
  )
}
