import { useState, useMemo } from 'react'
import PageHeader from '../components/PageHeader'
import ChartCard from '../components/ChartCard'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { bruteForceAlerts } from '../data/mockData'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Filter, X, ShieldAlert } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

export default function BruteForceDetection() {
  const { isDark } = useTheme()
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    srcIp: '',
    host: '',
    severity: '',
    status: '',
    minAttempts: ''
  })
  
  const chartColors = {
    grid: isDark ? '#1e293b' : '#e2e8f0',
    axis: isDark ? '#64748b' : '#64748b',
    tooltipBg: isDark ? '#1e293b' : '#ffffff',
    tooltipBorder: isDark ? '#334155' : '#e2e8f0',
  }

  const filteredAlerts = useMemo(() => {
    return bruteForceAlerts.filter(alert => {
      const matchesIp = !filters.srcIp || alert.srcIp.includes(filters.srcIp)
      const matchesHost = !filters.host || alert.host.toLowerCase().includes(filters.host.toLowerCase())
      const matchesSeverity = !filters.severity || alert.severity === filters.severity
      const matchesStatus = !filters.status || alert.status === filters.status
      const minAttemptsNum = filters.minAttempts ? parseInt(filters.minAttempts) : 0
      const matchesAttempts = !filters.minAttempts || alert.attempts >= minAttemptsNum
      return matchesIp && matchesHost && matchesSeverity && matchesStatus && matchesAttempts
    })
  }, [filters])

  const resetFilters = () => {
    setFilters({ srcIp: '', host: '', severity: '', status: '', minAttempts: '' })
  }

  const columns = [
    { key: 'id', label: 'Detection ID' },
    { key: 'srcIp', label: 'Source IP' },
    { key: 'host', label: 'Target Host' },
    { key: 'attempts', label: 'Attempts' },
    { key: 'users', label: 'Users Tried' },
    { key: 'window', label: 'Window' },
    { key: 'severity', label: 'Severity', render: (r) => <SeverityBadge value={r.severity} /> },
    { key: 'status', label: 'Status', render: (r) => <SeverityBadge value={r.status} /> },
  ]

  return (
    <div>
      <PageHeader
        moduleNumber={3}
        title="Brute Force Detection"
        subtitle="Static threshold: ≥10 failed SSH attempts from one IP within 5 minutes. Scheduled every 5 min in Splunk."
        actions={
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-all hover:border-orange-500"
            style={{
              borderColor: 'var(--border-color)',
              background: 'var(--glass-bg-end)',
              color: 'var(--text-muted)'
            }}
          >
            <Filter className="h-3.5 w-3.5" /> {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        }
      />

      {showFilters && (
        <div className="mb-6 rounded-xl border p-4" style={{borderColor: 'var(--border-color)', background: 'var(--glass-bg-start)'}}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2" style={{color: 'var(--text-color)'}}>
              <ShieldAlert className="h-4 w-4 text-orange-500" /> Filter Alerts
            </h3>
            <button onClick={resetFilters} className="text-xs flex items-center gap-1" style={{color: 'var(--text-muted)'}}>
              <X className="h-3 w-3" /> Reset
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Source IP</label>
              <input 
                type="text"
                value={filters.srcIp}
                onChange={(e) => setFilters({...filters, srcIp: e.target.value})}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: 'var(--glass-bg-end)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)'
                }}
              />
            </div>
            <div>
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Target Host</label>
              <input 
                type="text"
                value={filters.host}
                onChange={(e) => setFilters({...filters, host: e.target.value})}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: 'var(--glass-bg-end)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)'
                }}
              />
            </div>
            <div>
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Min Attempts</label>
              <input 
                type="number"
                value={filters.minAttempts}
                onChange={(e) => setFilters({...filters, minAttempts: e.target.value})}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: 'var(--glass-bg-end)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)'
                }}
              />
            </div>
            <div>
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Severity</label>
              <select 
                value={filters.severity}
                onChange={(e) => setFilters({...filters, severity: e.target.value})}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: 'var(--glass-bg-end)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)'
                }}
              >
                <option value="">All</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div>
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Status</label>
              <select 
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: 'var(--glass-bg-end)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)'
                }}
              >
                <option value="">All</option>
                <option value="open">Open</option>
                <option value="investigating">Investigating</option>
                <option value="mitigated">Mitigated</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {[
          { label: 'Threshold', value: '10 failures / 5 min' },
          { label: 'Active Attacks', value: filteredAlerts.filter(a => a.status === 'open').length },
          { label: 'Detections (24h)', value: filteredAlerts.length },
        ].map((item) => (
          <div key={item.label} className="glass-panel rounded-xl border border-orange-500/20 p-4">
            <p className="text-xs" style={{color: 'var(--text-muted)'}}>{item.label}</p>
            <p className="mt-1 text-xl font-bold text-orange-500">{item.value}</p>
          </div>
        ))}
      </div>

      <ChartCard title="Top Attacking IPs" subtitle="Failed attempts in last hour" className="mb-6">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={filteredAlerts.map((a) => ({ ip: a.srcIp.slice(-8), attempts: a.attempts }))} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
            <XAxis type="number" stroke={chartColors.axis} fontSize={11} />
            <YAxis type="category" dataKey="ip" stroke={chartColors.axis} fontSize={11} width={80} />
            <Tooltip contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: 8, color: isDark ? '#f8fafc' : '#0f172a' }} />
            <Bar dataKey="attempts" fill="#f97316" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <DataTable columns={columns} rows={filteredAlerts} />
    </div>
  )
}
