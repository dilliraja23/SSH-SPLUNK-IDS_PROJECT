import PageHeader from '../components/PageHeader'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { dataSources } from '../data/mockData'

export default function DataSources() {
  const columns = [
    { key: 'name', label: 'Input Name' },
    { key: 'type', label: 'Type' },
    { key: 'host', label: 'Host' },
    { key: 'index', label: 'Index', render: (r) => <span className="font-mono text-cyan-400">{r.index}</span> },
    { key: 'eventsPerHour', label: 'Events/hr' },
    { key: 'status', label: 'Status', render: (r) => <SeverityBadge value={r.status} /> },
  ]

  return (
    <div>
      <PageHeader
        moduleNumber={10}
        title="Data Sources"
        subtitle="Splunk Universal Forwarder inputs — WinEventLog://OpenSSH/Operational on Windows hosts."
      />

      <div className="mb-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4 font-mono text-xs text-cyan-300">
        [WinEventLog://OpenSSH/Operational] → index=ssh_security · sourcetype=WinEventLog:OpenSSH
      </div>

      <DataTable columns={columns} rows={dataSources} />
    </div>
  )
}
