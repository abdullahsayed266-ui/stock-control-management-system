import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { BrandMark } from '@/components/layout/BrandMark'
import { NavIcon } from '@/components/common/NavIcon'
import { NAV_ITEMS, NAV_SECTIONS } from '@/config/navigation'
import { cn } from '@/lib/utils'

interface SidebarProps {
  collapsed: boolean
  onToggleCollapse: () => void
  mobileOpen: boolean
  onCloseMobile: () => void
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const renderNavContent = (isMobileDrawer: boolean) => {
    const isCollapsed = isMobileDrawer ? false : collapsed

    return (
      <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
        {/* Brand Header */}
        <div
          className={cn(
            'flex h-16 shrink-0 items-center border-b border-sidebar-border px-4',
            isCollapsed ? 'justify-center px-2' : 'justify-between',
          )}
        >
          <NavLink
            to="/"
            onClick={isMobileDrawer ? onCloseMobile : undefined}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-md"
          >
            <BrandMark collapsed={isCollapsed} />
          </NavLink>
          {isMobileDrawer && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="rounded-md p-1.5 text-sidebar-muted hover:bg-sidebar-accent hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Navigation Sections */}
        <nav
          aria-label="Main navigation"
          className="flex-1 overflow-y-auto px-2.5 py-2.5 scrollbar-sidebar"
        >
          <div className="space-y-3.5">
            {NAV_SECTIONS.map((section) => {
              const items = NAV_ITEMS.filter((item) => item.section === section.id)
              return (
                <div key={section.id}>
                  {!isCollapsed ? (
                    <p className="mb-1 px-2.5 text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted">
                      {section.label}
                    </p>
                  ) : (
                    <div className="mx-auto mb-1.5 h-px w-6 bg-sidebar-border" />
                  )}
                  <ul className="space-y-0.5">
                    {items.map((item) => (
                      <li key={item.id}>
                        <NavLink
                          to={item.path}
                          end={item.path === '/'}
                          onClick={isMobileDrawer ? onCloseMobile : undefined}
                          title={isCollapsed ? item.label : undefined}
                          className={({ isActive }) =>
                            cn(
                              'group relative flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[12.5px] font-medium transition-colors',
                              isCollapsed && 'justify-center px-0',
                              isActive
                                ? 'bg-sidebar-accent text-white'
                                : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-white',
                            )
                          }
                        >
                          {({ isActive }) => (
                            <>
                              {isActive && (
                                <span
                                  aria-hidden="true"
                                  className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r-full bg-teal-400"
                                />
                              )}
                              <NavIcon
                                name={item.iconName}
                                className={cn(
                                  'h-4 w-4 shrink-0 transition-colors',
                                  isActive
                                    ? 'text-teal-400'
                                    : 'text-sidebar-muted group-hover:text-white',
                                )}
                              />
                              {!isCollapsed && (
                                <>
                                  <span className="truncate flex-1">{item.label}</span>
                                  {item.phase > 1 && (
                                    <span
                                      className={cn(
                                        'shrink-0 rounded px-1 py-0.5 text-[9px] font-semibold tracking-wide',
                                        isActive
                                          ? 'bg-teal-500/20 text-teal-200'
                                          : 'bg-white/5 text-sidebar-muted',
                                      )}
                                    >
                                      P{item.phase}
                                    </span>
                                  )}
                                </>
                              )}
                            </>
                          )}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </nav>

        {/* Footer / Collapse Control */}
        <div className="shrink-0 border-t border-sidebar-border p-2.5">
          {!isCollapsed && (
            <div className="mb-2 rounded-md bg-white/5 px-2.5 py-1.5 text-[10.5px] leading-snug text-sidebar-muted">
              <p className="font-semibold text-sidebar-foreground">Phase 1 Foundation</p>
              <p className="mt-0.5">P2–P8 open architectural blueprints.</p>
            </div>
          )}
          {!isMobileDrawer && (
            <button
              type="button"
              id="sidebar-collapse-toggle"
              onClick={onToggleCollapse}
              className={cn(
                'flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium text-sidebar-muted transition-colors hover:bg-sidebar-accent hover:text-white',
                isCollapsed && 'justify-center px-0',
              )}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <>
                  <ChevronLeft className="h-4 w-4" />
                  <span>Collapse sidebar</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-30 hidden border-r border-sidebar-border transition-[width] duration-200 lg:block',
          collapsed ? 'w-[68px]' : 'w-[272px]',
        )}
      >
        {renderNavContent(false)}
      </aside>

      {/* Mobile / Tablet Slide-over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="fixed inset-y-0 left-0 z-10 w-[280px] max-w-[85vw] shadow-2xl">
            {renderNavContent(true)}
          </aside>
        </div>
      )}
    </>
  )
}
