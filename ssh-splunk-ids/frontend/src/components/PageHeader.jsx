export default function PageHeader({ title, subtitle, moduleNumber, actions }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {moduleNumber && (
          <span className="mb-2 inline-block rounded-md bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-400">
            Module {moduleNumber}
          </span>
        )}
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: 'var(--text-color)' }}>{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-sm" style={{ color: 'var(--text-muted)' }}>{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}
