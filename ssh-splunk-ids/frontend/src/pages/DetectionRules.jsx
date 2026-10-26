import PageHeader from '../components/PageHeader'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { detectionRules } from '../data/mockData'

export default function DetectionRules() {
  const columns = [
    { key: 'name', label: 'Rule Name' },
    { key: 'threshold', label: 'Threshold' },
    { key: 'schedule', label: 'Cron Schedule', render: (r) => <span className="font-mono text-xs text-slate-400">{r.schedule}</span> },
    { key: 'fires24h', label: 'Fires (24h)' },
    { key: 'enabled', label: 'Status', render: (r) => <SeverityBadge value={r.enabled ? 'active' : 'resolved'} /> },
  ]

  return (
    <div>
      <PageHeader
        moduleNumber={14}
        title="Detection Rules"
        subtitle="Tune Splunk saved search thresholds — maps to savedsearches.conf and SPL files."
      />

      <DataTable columns={columns} rows={detectionRules} keyField="name" />
    </div>
  )
}
