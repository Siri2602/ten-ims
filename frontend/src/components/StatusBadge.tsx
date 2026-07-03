import { TaskStatus } from '../lib/types'

const STATUS_CONFIG: Record<TaskStatus, { label: string; className: string }> = {
  not_started: { label: 'Not started', className: 'bg-text-muted/15 text-text-muted' },
  in_progress: { label: 'In progress', className: 'bg-info/15 text-info' },
  submitted: { label: 'Submitted', className: 'bg-accent/15 text-accent' },
  changes_requested: { label: 'Changes requested', className: 'bg-warning/15 text-warning' },
  approved: { label: 'Approved', className: 'bg-success/15 text-success' },
  completed: { label: 'Completed', className: 'bg-success/15 text-success' },
}

export function StatusBadge({ status }: { status: TaskStatus }) {
  const cfg = STATUS_CONFIG[status]
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${cfg.className}`}>
      {cfg.label}
    </span>
  )
}
