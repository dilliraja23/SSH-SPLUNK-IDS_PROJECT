export default function ChartCard({ title, subtitle, children, className = '' }) {
  return (
    <div className={`glass-panel rounded-xl border border-slate-700/50 p-5 ${className}`}>
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}
