import type { MarkKind } from './marks'

export function StatusMark({ kind, className = '' }: { kind: MarkKind; className?: string }) {
  return <span aria-hidden="true" className={`mark mark-${kind} ${className}`} />
}

export function StatusBadge({ kind, label }: { kind: MarkKind; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/15 bg-ink/75 px-3 py-1 text-[0.78rem] font-semibold text-fg-2 backdrop-blur-sm">
      <StatusMark kind={kind} />
      {label}
    </span>
  )
}
