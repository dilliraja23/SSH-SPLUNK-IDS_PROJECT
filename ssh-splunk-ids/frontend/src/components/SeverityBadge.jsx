const colors = {
  critical: 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30',
  high: 'bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30',
  medium: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
  low: 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30',
  info: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30',
  open: 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30',
  investigating: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
  resolved: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  mitigated: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  active: 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30',
  connected: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  lagging: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
  online: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  malicious: 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30',
  suspicious: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
}

export default function SeverityBadge({ value, className = '' }) {
  const key = (value || 'info').toLowerCase()
  const style = colors[key] || colors.info
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${style} ${className}`}>
      {value}
    </span>
  )
}
