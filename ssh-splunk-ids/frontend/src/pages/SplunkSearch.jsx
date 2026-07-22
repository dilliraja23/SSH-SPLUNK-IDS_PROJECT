import { useState } from 'react'
import { Play, Copy, Loader2 } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { splQueries } from '../data/mockData'
import { useTheme } from '../contexts/ThemeContext'
import { api } from '../services/api'

const defaultQuery = `index=ssh_security sourcetype=WinEventLog:OpenSSH
| rex field=_raw "(?:Failed password for (?:invalid user )?|Accepted (?:password|publickey) for |Invalid user )(?<ssh_user>\\S+)"
| rex field=_raw "from (?<src_ip>\\d{1,3}(?:\\.\\d{1,3}){3})"
| lookup deception_users_lookup username as ssh_user OUTPUT severity enabled
| where enabled=1 AND isnotnull(severity)
| table _time host src_ip ssh_user`

export default function SplunkSearch() {
  const [query, setQuery] = useState(defaultQuery)
  const [running, setRunning] = useState(false)
  const [results, setResults] = useState([])
  const [error, setError] = useState('')
  const { isDark } = useTheme()

  const copyQuery = async () => {
    try {
      await navigator.clipboard.writeText(query)
    } catch (e) {
      console.error('Copy failed:', e)
    }
  }

  const runSearch = async () => {
    setRunning(true)
    setError('')
    try {
      const response = await api.runSearch(query)
      const normalizedResults = (response.results || []).map((row) => ({
        time: row._time || row.time || 'N/A',
        host: row.host || 'N/A',
        src_ip: row.src_ip || 'N/A',
        ssh_user: row.ssh_user || 'N/A',
      }))
      setResults(normalizedResults)
    } catch (e) {
      setResults([])
      setError(e.message || 'Search failed')
    } finally {
      setRunning(false)
    }
  }

  const loadQuickQuery = (q) => {
    setQuery(q.spl || defaultQuery)
  }

  return (
    <div>
      <PageHeader
        moduleNumber={9}
        title="Splunk Search"
        subtitle="SPL query builder and runner — connect to Splunk REST API for live results."
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {splQueries.map((q) => (
          <button
            key={q.file}
            type="button"
            onClick={() => loadQuickQuery(q)}
            className="rounded-lg border px-3 py-1.5 text-xs transition-all hover:border-cyan-500"
            style={{
              borderColor: 'var(--border-color)',
              background: 'var(--glass-bg-end)',
              color: 'var(--text-muted)'
            }}
          >
            {q.name}
          </button>
        ))}
      </div>

      <div className="glass-panel mb-4 overflow-hidden rounded-xl border" style={{borderColor: 'var(--border-color)'}}>
        <div className="flex items-center justify-between border-b px-4 py-2" style={{borderColor: 'var(--border-color)', background: 'var(--glass-bg-end)'}}>
          <span className="text-xs font-medium" style={{color: 'var(--text-muted)'}}>Search Processing Language</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={copyQuery}
              className="flex items-center gap-1 rounded-md px-2 py-1 text-xs transition-all"
              style={{color: 'var(--text-muted)'}}
            >
              <Copy className="h-3 w-3" /> Copy
            </button>
            <button
              type="button"
              onClick={runSearch}
              disabled={running}
              className="flex items-center gap-1 rounded-md bg-cyan-600 px-3 py-1 text-xs font-medium text-white hover:bg-cyan-500 transition-all disabled:opacity-70"
            >
              {running ? (
                <>
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Running...
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" /> Run Search
                </>
              )}
            </button>
          </div>
        </div>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={8}
          className="w-full resize-none p-4 font-mono text-xs leading-relaxed outline-none"
          style={{
            background: isDark ? 'rgba(2,6,23,0.9)' : 'rgba(248,250,252,0.95)',
            color: isDark ? '#e0f2fe' : '#0f172a'
          }}
        />
      </div>

      <div className="glass-panel overflow-hidden rounded-xl border" style={{borderColor: 'var(--border-color)'}}>
        <div className="border-b px-4 py-2 text-xs" style={{borderColor: 'var(--border-color)', color: 'var(--text-muted)'}}>
          {results.length} results · {running ? 'Running...' : 'Completed'}
        </div>
        {error ? (
          <div className="px-4 py-3 text-sm text-red-400">{error}</div>
        ) : results.length === 0 ? (
          <div className="px-4 py-6 text-sm text-slate-400">Run a search to view live Splunk results.</div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b" style={{borderColor: 'var(--border-color)', background: 'var(--glass-bg-end)'}}>
                {['Time', 'Host', 'Source IP', 'User'].map((h) => (
                  <th key={h} className="px-4 py-2 text-xs font-semibold uppercase" style={{color: 'var(--text-muted)'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((r, index) => (
                <tr key={`${r.time}-${r.ssh_user}-${index}`} className="border-b hover:opacity-80 transition-opacity" style={{borderColor: 'var(--border-color)'}}>
                  <td className="px-4 py-2 font-mono text-xs" style={{color: 'var(--text-muted)'}}>{r.time}</td>
                  <td className="px-4 py-2" style={{color: 'var(--text-color)'}}>{r.host}</td>
                  <td className="px-4 py-2 font-mono text-cyan-500">{r.src_ip}</td>
                  <td className="px-4 py-2 text-red-500">{r.ssh_user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
