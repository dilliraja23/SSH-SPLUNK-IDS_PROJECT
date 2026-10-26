import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { sourceIPs } from '../data/mockData'
import { useTheme } from '../contexts/ThemeContext'
import { CheckCircle2 } from 'lucide-react'

export default function SourceIPAnalysis() {
  const [ips, setIps] = useState(sourceIPs)
  const [selectedIps, setSelectedIps] = useState([])
  const [justBlocked, setJustBlocked] = useState(false)
  const { isDark } = useTheme()

  const toggleSelect = (ip) => {
    if (selectedIps.includes(ip)) {
      setSelectedIps(selectedIps.filter(i => i !== ip))
    } else {
      setSelectedIps([...selectedIps, ip])
    }
  }

  const blockSelected = () => {
    setIps(ips.map(ip => {
      if (selectedIps.includes(ip.ip)) {
        return { ...ip, blocked: true }
      }
      return ip
    }))
    setJustBlocked(true)
    setTimeout(() => setJustBlocked(false), 3000)
    setSelectedIps([])
  }

  const columns = [
    { 
      key: 'select', 
      label: '', 
      render: (r) => (
        <input 
          type="checkbox" 
          checked={selectedIps.includes(r.ip)} 
          onChange={() => toggleSelect(r.ip)}
          className="w-4 h-4"
        />
      )
    },
    { key: 'ip', label: 'Source IP', render: (r) => <span className="font-mono text-cyan-500">{r.ip}</span> },
    { key: 'country', label: 'Geo' },
    { key: 'attempts', label: 'Total Attempts' },
    { key: 'hosts', label: 'Hosts Targeted' },
    { key: 'firstSeen', label: 'First Seen' },
    { key: 'lastSeen', label: 'Last Seen' },
    { key: 'reputation', label: 'Reputation', render: (r) => <SeverityBadge value={r.reputation} /> },
    { key: 'blocked', label: 'Blocked', render: (r) => <SeverityBadge value={r.blocked ? 'mitigated' : 'active'} /> },
  ]

  return (
    <div>
      <PageHeader
        moduleNumber={8}
        title="Source IP Analysis"
        subtitle="Attacker IP intelligence enriched from SSH failure patterns and threat reputation."
        actions={
          <div className="flex gap-2">
            {justBlocked && (
              <div className="flex items-center gap-1 text-xs font-medium text-emerald-500">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Blocked!
              </div>
            )}
            <button 
              type="button" 
              onClick={blockSelected}
              disabled={selectedIps.length === 0}
              className="flex items-center gap-2 rounded-lg bg-amber-600 px-3 py-2 text-xs font-medium text-white hover:bg-amber-500 transition-all disabled:opacity-50"
            >
              Block Selected ({selectedIps.length})
            </button>
          </div>
        }
      />

      <DataTable columns={columns} rows={ips} keyField="ip" />
    </div>
  )
}
