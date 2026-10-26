import PageHeader from '../components/PageHeader'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { triggeredAlerts } from '../data/mockData'
import { useTheme } from '../contexts/ThemeContext'

export default function AlertCenter() {
  const { isDark } = useTheme()
  
  const columns = [
    { key: 'id', label: 'Alert ID' },
    { key: 'type', label: 'Type', render: (r) => <span className="font-mono text-xs text-cyan-600 dark:text-cyan-400">{r.type}</span> },
    { key: 'title', label: 'Title' },
    { key: 'severity', label: 'Severity', render: (r) => <SeverityBadge value={r.severity} /> },
    { key: 'srcIp', label: 'Source IP' },
    { key: 'host', label: 'Host' },
    { key: 'time', label: 'Triggered' },
    { key: 'status', label: 'Status', render: (r) => <SeverityBadge value={r.status} /> },
  ]

  const openCount = triggeredAlerts.filter((a) => a.status === 'open').length

  return (
    <div>
      <PageHeader
        moduleNumber={6}
        title="Alert Center"
        subtitle="Splunk scheduled search triggers — email, webhook, and SOC triage queue."
      />

      <div className="mb-6 flex gap-4">
        {[
          { label: 'Open', value: openCount, color: 'text-red-600 dark:text-red-400' },
          { label: 'Investigating', value: 1, color: 'text-amber-600 dark:text-amber-400' },
          { label: 'Resolved (24h)', value: 1, color: 'text-emerald-600 dark:text-emerald-400' },
        ].map((s) => (
          <div key={s.label} className="glass-panel flex-1 rounded-xl border p-4 text-center"
               style={{ borderColor: 'var(--border-color)' }}>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <DataTable columns={columns} rows={triggeredAlerts} />
    </div>
  )
}
