import PageHeader from '../components/PageHeader'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { hosts } from '../data/mockData'

export default function HostInventory() {
  const columns = [
    { key: 'name', label: 'Hostname' },
    { key: 'os', label: 'Operating System' },
    { key: 'ip', label: 'IP Address', render: (r) => <span className="font-mono text-slate-400">{r.ip}</span> },
    { key: 'forwarder', label: 'Forwarder' },
    { key: 'sshStatus', label: 'SSH', render: (r) => <SeverityBadge value={r.sshStatus} /> },
    { key: 'failures24h', label: 'Failures (24h)' },
    { key: 'decoys', label: 'Decoy Accounts' },
  ]

  return (
    <div>
      <PageHeader
        moduleNumber={11}
        title="Host Inventory"
        subtitle="Protected Windows SSH endpoints with OpenSSH Server and deception credential deployment status."
      />

      <DataTable columns={columns} rows={hosts} keyField="name" />
    </div>
  )
}
