import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { NavIcon } from '@/components/common/NavIcon'
import { NAV_ITEMS } from '@/config/navigation'

interface CommandSearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandSearchDialog({
  open,
  onOpenChange,
}: CommandSearchDialogProps) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return NAV_ITEMS
    return NAV_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        `phase ${item.phase}`.includes(trimmed),
    ).sort((a, b) => {
      const aLabel = a.label.toLowerCase().includes(trimmed) ? 0 : 1
      const bLabel = b.label.toLowerCase().includes(trimmed) ? 0 : 1
      return aLabel - bLabel
    })
  }, [query])

  const handleSelect = (path: string) => {
    navigate(path)
    onOpenChange(false)
    setQuery('')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl gap-0 overflow-hidden p-0">
        <DialogHeader className="border-b border-border px-4 py-3">
          <DialogTitle className="sr-only">Quick module search</DialogTitle>
          <DialogDescription className="sr-only">
            Search and navigate across all 15 Stock Control application modules.
          </DialogDescription>
          <div className="flex items-center gap-2 pr-6">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && filtered.length > 0) {
                  e.preventDefault()
                  handleSelect(filtered[0].path)
                }
              }}
              placeholder="Jump to module (e.g., Variance, Barcode, Import, Audit)..."
              className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
              aria-label="Search modules"
            />
          </div>
        </DialogHeader>

        <div className="max-h-[340px] overflow-y-auto p-2 scrollbar-thin">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No modules match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.path)}
                    className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-none"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-navy-50 text-navy-800 dark:bg-navy-900/70 dark:text-teal-300">
                      <NavIcon name={item.iconName} className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium text-foreground">
                          {item.label}
                        </span>
                        <Badge variant={item.phase === 1 ? 'teal' : 'muted'}>
                          Phase {item.phase}
                        </Badge>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-muted/40 px-4 py-2 text-[11px] text-muted-foreground">
          <span>Full SKU &amp; barcode search activates in Phase 3</span>
          <span>ESC to close</span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
