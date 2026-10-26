import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { incidents } from '../data/mockData'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const playbooks = [
  { step: 1, action: 'Block source IP at firewall', auto: true },
  { step: 2, action: 'Run enrichment search (06_deception_enrichment.spl)', auto: false },
  { step: 3, action: 'Check lateral movement across all indexes', auto: false },
  { step: 4, action: 'Preserve auth logs and open P1 incident', auto: true },
]

export default function IncidentResponse() {
  const [executing, setExecuting] = useState(false)
  const [completedSteps, setCompletedSteps] = useState([])
  const { isDark } = useTheme()

  const executePlaybook = async () => {
    setExecuting(true)
    setCompletedSteps([])
    for (let i = 0; i < playbooks.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800))
      setCompletedSteps(prev => [...prev, playbooks[i].step])
    }
    setExecuting(false)
  }

  const columns = [
    { key: 'id', label: 'Incident' },
    { key: 'title', label: 'Title' },
    { key: 'priority', label: 'Priority', render: (r) => <SeverityBadge value={r.priority === 'P1' ? 'critical' : 'high'} /> },
    { key: 'assignee', label: 'Assignee' },
    { key: 'status', label: 'Status', render: (r) => <SeverityBadge value={r.status.toLowerCase()} /> },
    { key: 'created', label: 'Created' },
  ]

  return (
    <div>
      <PageHeader
        moduleNumber={7}
        title="Incident Response"
        subtitle="Automated playbooks for deception probes, baseline anomalies, and compromise chains."
      />

      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-xl border p-5" style={{borderColor: 'var(--border-color)'}}>
          <h3 className="mb-4 text-sm font-semibold" style={{color: 'var(--text-color)'}}>Deception Probe Playbook</h3>
          <ol className="space-y-3">
            {playbooks.map((p) => (
              <li key={p.step} className="flex items-center gap-3 rounded-lg px-4 py-3 transition-all"
                style={{
                  background: completedSteps.includes(p.step) 
                    ? 'rgba(16, 185, 129, 0.1)' 
                    : 'var(--glass-bg-end)'
                }}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                  style={{
                    background: completedSteps.includes(p.step)
                      ? 'rgba(16,185,129,0.2)'
                      : 'rgba(14, 165, 233,0.2)',
                    color: completedSteps.includes(p.step)
                      ? '#10b981'
                      : '#0ea5e9'
                  }}
                >
                  {completedSteps.includes(p.step) ? <CheckCircle2 className="h-4 w-4" /> : p.step}
                </span>
                <span className="flex-1 text-sm" style={{color: 'var(--text-color)'}}>{p.action}</span>
                {p.auto && <SeverityBadge value="active" className="!text-[10px]" />}
              </li>
            ))}
          </ol>
        </div>

        <div className="glass-panel rounded-xl border border-red-500/20 p-5">
          <h3 className="mb-2 text-sm font-semibold text-red-500">Active P1 Incident</h3>
          <p className="text-xs" style={{color: 'var(--text-muted)'}}>Deception credential probe detected 2 minutes ago</p>
          <div className="mt-4 space-y-2 font-mono text-xs" style={{color: 'var(--text-muted)'}}>
            <p>src_ip: 203.0.113.44</p>
            <p>decoy: svc_backup_restore</p>
            <p>host: WIN-SRV-01</p>
          </div>
          <button 
            type="button" 
            onClick={executePlaybook}
            disabled={executing}
            className="mt-4 w-full rounded-lg bg-red-600 py-2 text-sm font-medium text-white hover:bg-red-500 transition-all disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {executing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Executing Playbook...
              </>
            ) : completedSteps.length === playbooks.length ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Playbook Complete
              </>
            ) : (
              "Execute Full Playbook"
            )}
          </button>
        </div>
      </div>

      <DataTable columns={columns} rows={incidents} />
    </div>
  )
}
