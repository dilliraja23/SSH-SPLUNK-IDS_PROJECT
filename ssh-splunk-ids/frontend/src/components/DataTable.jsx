import SeverityBadge from './SeverityBadge'

export default function DataTable({ columns, rows, keyField = 'id' }) {
  return (
    <div className="glass-panel overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border-color)' }}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--border-color)', background: 'var(--glass-bg-end)' }}>
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
            {rows.map((row) => (
              <tr key={row[keyField] ?? row.username ?? row.ip ?? row.name} className="transition-colors hover:bg-cyan-50 dark:hover:bg-slate-800/30">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3" style={{ color: 'var(--text-color)' }}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export { SeverityBadge }
