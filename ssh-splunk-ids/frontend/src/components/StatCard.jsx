export default function StatCard({ label, value, change, trend, color = 'cyan' }) {
  const accent = {
    cyan: 'from-cyan-500/20 to-cyan-600/5',
    red: 'from-red-500/20 to-red-600/5',
    amber: 'from-amber-500/20 to-amber-600/5',
    green: 'from-emerald-500/20 to-emerald-600/5',
  }[color] || 'from-cyan-500/20 to-cyan-600/5'

  const changeColor = trend === 'critical' || trend === 'up'
    ? 'text-red-600 dark:text-red-400'
    : trend === 'neutral'
      ? 'text-slate-500 dark:text-slate-400'
      : 'text-emerald-600 dark:text-emerald-400'

  return (
    <div className={`glass-panel rounded-xl border bg-gradient-to-br p-5 ${accent}`} style={{ borderColor: 'var(--border-color)' }}>
      <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight" style={{ color: 'var(--text-color)' }}>{value}</p>
      <p className={`mt-1 text-xs font-medium ${changeColor}`}>{change}</p>
    </div>
  )
}
