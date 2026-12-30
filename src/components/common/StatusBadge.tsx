import { Badge } from '@/components/ui/badge'
import type { CountMode, SessionStatus } from '@/types'

const SESSION_STATUS_META: Record<
  SessionStatus,
  { label: string; variant: 'muted' | 'navy' | 'teal' | 'warning' | 'success' | 'secondary' }
> = {
  draft: { label: 'Draft', variant: 'muted' },
  scheduled: { label: 'Scheduled', variant: 'navy' },
  in_progress: { label: 'In Progress', variant: 'teal' },
  pending_review: { label: 'Pending Review', variant: 'warning' },
  approved: { label: 'Approved', variant: 'success' },
  closed: { label: 'Closed', variant: 'secondary' },
}

export function SessionStatusBadge({ status }: { status: SessionStatus }) {
  const meta = SESSION_STATUS_META[status]
  return <Badge variant={meta.variant}>{meta.label}</Badge>
}

export function CountModeBadge({ mode }: { mode: CountMode }) {
  return mode === 'blind' ? (
    <Badge variant="navy">Blind Count</Badge>
  ) : (
    <Badge variant="outline">Open Count</Badge>
  )
}
