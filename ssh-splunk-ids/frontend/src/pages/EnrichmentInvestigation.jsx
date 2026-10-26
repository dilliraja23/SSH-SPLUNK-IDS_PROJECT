import PageHeader from '../components/PageHeader'
import { sourceIPs } from '../data/mockData'

export default function EnrichmentInvestigation() {
  const ip = sourceIPs[0]

  return (
    <div>
      <PageHeader
        moduleNumber={15}
        title="Enrichment & Investigation"
        subtitle="Post-alert context from 06_deception_enrichment.spl — attacker timeline and cross-host activity."
      />

      <div className="mb-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-2 font-mono text-xs text-cyan-300">
        index=ssh_security src_ip=203.0.113.44 earliest=-7d
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="glass-panel rounded-xl border border-slate-700/50 p-5 lg:col-span-2">
          <h3 className="mb-4 text-sm font-semibold text-white">Attacker Profile — {ip.ip}</h3>
          <dl className="grid gap-4 sm:grid-cols-2">
            {[
              ['Total Failures', ip.attempts],
              ['Successful Logins', '0'],
              ['Unique Users Tried', '14'],
              ['Targeted Hosts', ip.hosts],
              ['First Seen', ip.firstSeen],
              ['Last Seen', ip.lastSeen],
              ['Attack Duration', '72 hours'],
              ['Reputation', ip.reputation],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg bg-slate-800/40 px-4 py-3">
                <dt className="text-xs text-slate-500">{label}</dt>
                <dd className="mt-1 text-sm font-medium text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="glass-panel rounded-xl border border-red-500/20 p-5">
          <h3 className="mb-4 text-sm font-semibold text-red-300">Recommended Actions</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>• Block 203.0.113.44 at perimeter firewall</li>
            <li>• Correlate with deception probe on svc_backup_restore</li>
            <li>• Search all indexes for same src_ip</li>
            <li>• Open P1 incident and preserve logs</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
