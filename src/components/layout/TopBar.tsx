import { useNavigate } from 'react-router-dom'
import {
  Bell,
  ChevronDown,
  Lock,
  Menu,
  Moon,
  Search,
  Settings,
  Shield,
  Sun,
  Wifi,
  WifiOff,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useTheme } from '@/hooks/useTheme'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { DEMO_NOTIFICATIONS_PREVIEW } from '@/data/demoDashboard'

interface TopBarProps {
  onOpenMobileMenu: () => void
  onOpenSearch: () => void
  currentModuleTitle: string
}

export function TopBar({
  onOpenMobileMenu,
  onOpenSearch,
  currentModuleTitle,
}: TopBarProps) {
  const { theme, toggleTheme } = useTheme()
  const isOnline = useOnlineStatus()
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-card/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-card/85 sm:px-6">
      {/* Left: Mobile Menu + Current Context / Search Trigger */}
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          id="mobile-menu-trigger"
          onClick={onOpenMobileMenu}
          className="lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <span className="truncate text-sm font-semibold text-foreground lg:hidden">
          {currentModuleTitle}
        </span>

        <button
          type="button"
          id="global-search-trigger"
          onClick={onOpenSearch}
          className="hidden h-9 w-full max-w-md items-center gap-2.5 rounded-md border border-input bg-background/70 px-3 text-left text-xs text-muted-foreground transition-colors hover:border-teal-500/50 hover:text-foreground sm:flex"
          aria-label="Search modules and navigation"
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="flex-1 truncate">Search modules (Dashboard, Sessions, Variance, Audit...)</span>
          <kbd className="rounded border border-border bg-card px-1.5 py-0.5 font-sans text-[10px] font-medium text-muted-foreground">
            Ctrl+K
          </kbd>
        </button>
      </div>

      {/* Right: Operational Indicators + Actions */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        {/* Mobile Search Icon */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenSearch}
          className="sm:hidden"
          aria-label="Search modules"
        >
          <Search className="h-4 w-4" />
        </Button>

        {/* Online / Offline Indicator */}
        <Badge
          variant={isOnline ? 'success' : 'warning'}
          className="hidden h-7 gap-1.5 px-2.5 md:inline-flex"
          title="Browser connectivity status. IndexedDB offline queue activates in Phase 6."
        >
          {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
          {isOnline ? 'Online' : 'Offline'}
        </Badge>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          id="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? (
            <Moon className="h-[18px] w-[18px]" />
          ) : (
            <Sun className="h-[18px] w-[18px]" />
          )}
        </Button>

        {/* Notifications Preview Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              id="notifications-menu-trigger"
              className="relative"
              aria-label="Notifications preview"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 h-2 w-2 rounded-full bg-teal-600 ring-2 ring-card"
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notifications</span>
              <Badge variant="warning">Demo Preview</Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="space-y-1 py-1">
              {DEMO_NOTIFICATIONS_PREVIEW.map((note) => (
                <div
                  key={note.id}
                  className="rounded-md px-2.5 py-2 text-xs transition-colors hover:bg-secondary/60"
                >
                  <p className="font-medium text-foreground">{note.title}</p>
                  <p className="mt-0.5 text-muted-foreground">{note.detail}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground/80">{note.time}</p>
                </div>
              ))}
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => navigate('/notifications')}>
              Open Notifications module (Phase 8)
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile Menu (Phase 1 Unauthenticated Preview) */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              id="profile-menu-trigger"
              className="flex items-center gap-2 rounded-md border border-transparent p-1 pr-2 text-left transition-colors hover:border-border hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Account menu"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-navy-900 text-xs font-semibold text-white dark:bg-teal-600">
                P1
              </div>
              <div className="hidden leading-tight xl:block">
                <p className="text-xs font-semibold text-foreground">Phase 1 Preview</p>
                <p className="text-[10px] text-muted-foreground">Auth in Phase 2</p>
              </div>
              <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuLabel className="space-y-0.5">
              <p className="text-xs font-semibold text-foreground">Workspace Preview</p>
              <p className="text-[11px] font-normal text-muted-foreground">
                Supabase Auth &amp; 7-role RBAC activate in Phase 2.
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => navigate('/users')}>
              <Shield className="h-4 w-4" />
              User Management (Phase 2)
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => navigate('/audit-logs')}>
              <Lock className="h-4 w-4" />
              Audit Logs (Phase 2)
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => navigate('/settings')}>
              <Settings className="h-4 w-4" />
              Settings (Phase 8)
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
