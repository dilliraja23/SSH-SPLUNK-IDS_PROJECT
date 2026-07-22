import { useState, useMemo } from 'react'
import { Pause, Play, Filter, X } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { sshLogs } from '../data/mockData'
import { useTheme } from '../contexts/ThemeContext'

export default function SSHLogMonitor() {
  const [streaming, setStreaming] = useState(true)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    host: '',
    user: '',
    srcIp: '',
    severity: '',
    event: ''
  })
  const { isDark } = useTheme()

  // Filter logs based on current filter values
  const filteredLogs = useMemo(() => {
    return sshLogs.filter(log => {
      const matchesHost = !filters.host || log.host.toLowerCase().includes(filters.host.toLowerCase())
      const matchesUser = !filters.user || log.user.toLowerCase().includes(filters.user.toLowerCase())
      const matchesIp = !filters.srcIp || log.srcIp.includes(filters.srcIp)
      const matchesSeverity = !filters.severity || log.severity === filters.severity
      const matchesEvent = !filters.event || log.event.toLowerCase().includes(filters.event.toLowerCase())
      return matchesHost && matchesUser && matchesIp && matchesSeverity && matchesEvent
    })
  }, [filters])

  const resetFilters = () => {
    setFilters({ host: '', user: '', srcIp: '', severity: '', event: '' })
  }

  const columns = [
    { key: 'time', label: 'Timestamp' },
    { key: 'host', label: 'Host' },
    { key: 'user', label: 'User' },
    { key: 'srcIp', label: 'Source IP' },
    { key: 'event', label: 'Event' },
    { key: 'severity', label: 'Severity', render: (r) => <SeverityBadge value={r.severity} /> },
  ]

  return (
    <div>
      <PageHeader
        moduleNumber={2}
        title="SSH Log Monitor"
        subtitle="Live stream from WinEventLog OpenSSH/Operational → index=ssh_security"
        actions={
          <>
            <button type="button" 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 rounded-lg border transition-all hover:border-cyan-500 px-3 py-2 text-xs font-medium"
              style={{
                borderColor: 'var(--border-color)',
                background: 'var(--glass-bg-end)',
                color: 'var(--text-muted)'
              }}>
              <Filter className="h-3.5 w-3.5" /> {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
            <button
              type="button"
              onClick={() => setStreaming(!streaming)}
              className="flex items-center gap-2 rounded-lg bg-cyan-600 px-3 py-2 text-xs font-medium text-white hover:bg-cyan-500 transition-all"
            >
              {streaming ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {streaming ? 'Pause Stream' : 'Resume Stream'}
            </button>
          </>
        }
      />

      <div className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-2"
        style={{
          borderColor: 'rgba(16, 185, 129, 0.2)',
          background: 'rgba(16, 185, 129, 0.05)'
        }}>
        <span className={`h-2 w-2 rounded-full ${streaming ? 'animate-pulse bg-emerald-500' : 'bg-slate-400'}`} />
        <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
          {streaming ? 'index=ssh_security sourcetype=WinEventLog:OpenSSH | head 100' : 'Stream paused'}
        </span>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="mb-6 rounded-xl border p-4" style={{borderColor: 'var(--border-color)', background: 'var(--glass-bg-start)'}}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold" style={{color: 'var(--text-color)'}}>Filter Logs</h3>
            <button onClick={resetFilters} className="text-xs flex items-center gap-1" style={{color: 'var(--text-muted)'}}>
              <X className="h-3 w-3" /> Reset
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Host</label>
              <input 
                type="text"
                placeholder="e.g. DC01"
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
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>User</label>
              <input 
                type="text"
                placeholder="e.g. admin"
                value={filters.user}
                onChange={(e) => setFilters({...filters, user: e.target.value})}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: 'var(--glass-bg-end)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)'
                }}
              />
            </div>
            <div>
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Source IP</label>
              <input 
                type="text"
                placeholder="e.g. 192.168"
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
                <option value="info">Info</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div>
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Event Contains</label>
              <input 
                type="text"
                placeholder="e.g. failed"
                value={filters.event}
                onChange={(e) => setFilters({...filters, event: e.target.value})}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: 'var(--glass-bg-end)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)'
                }}
              />
            </div>
          </div>
        </div>
      )}

      <DataTable columns={columns} rows={filteredLogs} />
    </div>
  )
}
