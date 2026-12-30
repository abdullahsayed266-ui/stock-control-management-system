import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopBar } from '@/components/layout/TopBar'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { CommandSearchDialog } from '@/components/layout/CommandSearchDialog'
import { NAV_ITEMS } from '@/config/navigation'
import { cn } from '@/lib/utils'

export function AppShell({ children }: { children: ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  const activeNav = NAV_ITEMS.find((item) => item.path === location.pathname)
  const currentTitle = activeNav?.label ?? 'Stock Control'

  useEffect(() => {
    document.title = `${currentTitle} — Stock Control`
  }, [currentTitle])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div
        className={cn(
          'flex min-h-screen flex-col transition-[padding-left] duration-200',
          sidebarCollapsed ? 'lg:pl-[68px]' : 'lg:pl-[272px]',
        )}
      >
        <TopBar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          currentModuleTitle={currentTitle}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5 pb-24 sm:px-6 sm:py-6 lg:pb-8">
          {children}
        </main>
      </div>

      <MobileBottomNav onOpenMore={() => setMobileMenuOpen(true)} />
      <CommandSearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  )
}
