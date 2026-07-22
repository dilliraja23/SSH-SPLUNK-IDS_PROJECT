import { useState } from 'react'
import { Plus, ShieldOff, X } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { deceptionAccounts } from '../data/mockData'
import { useTheme } from '../contexts/ThemeContext'

export default function DeceptionCredentials() {
  const [accounts, setAccounts] = useState(deceptionAccounts)
  const [showForm, setShowForm] = useState(false)
  const [newAccount, setNewAccount] = useState({
    username: '',
    description: '',
    severity: 'critical',
    enabled: true
  })
  const { isDark } = useTheme()

  const toggleAccount = (username) => {
    setAccounts((prev) =>
      prev.map((a) => (a.username === username ? { ...a, enabled: !a.enabled } : a))
    )
  }

  const handleAddAccount = (e) => {
    e.preventDefault()
    if (newAccount.username) {
      setAccounts([
        ...accounts,
        {
          ...newAccount,
          probes: 0,
          lastProbe: 'Never'
        }
      ])
      setNewAccount({ username: '', description: '', severity: 'critical', enabled: true })
      setShowForm(false)
    }
  }

  const columns = [
    { key: 'username', label: 'Honey Account' },
    { key: 'description', label: 'Description' },
    { key: 'enabled', label: 'Status', render: (r) => (
      <SeverityBadge value={r.enabled ? 'active' : 'resolved'} />
    )},
    { key: 'probes', label: 'Probes (7d)' },
    { key: 'lastProbe', label: 'Last Probe' },
    { key: 'severity', label: 'Alert Level', render: (r) => <SeverityBadge value={r.severity} /> },
    { key: 'actions', label: 'Actions', render: (r) => (
      <button
        type="button"
        onClick={() => toggleAccount(r.username)}
        className="rounded-md border px-2 py-1 text-xs transition-all hover:border-red-500"
        style={{borderColor: 'var(--border-color)', color: 'var(--text-muted)'}}
      >
        {r.enabled ? 'Disable' : 'Enable'}
      </button>
    )},
  ]

  return (
    <div>
      <PageHeader
        moduleNumber={5}
        title="Deception Credentials"
        subtitle="Honey accounts that must never be used legitimately. Any authentication attempt triggers a P1 Splunk alert with no suppression."
        actions={
          <button 
            type="button" 
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-500 transition-all"
          >
            <Plus className="h-3.5 w-3.5" /> {showForm ? 'Cancel' : 'Add Decoy Account'}
          </button>
        }
      />

      {showForm && (
        <div className="mb-6 rounded-xl border p-6" style={{borderColor: 'var(--border-color)', background: 'var(--glass-bg-start)'}}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold" style={{color: 'var(--text-color)'}}>Create New Decoy Account</h3>
            <button onClick={() => setShowForm(false)} style={{color: 'var(--text-muted)'}}><X className="h-4 w-4" /></button>
          </div>
          <form onSubmit={handleAddAccount} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Username</label>
              <input 
                required
                type="text"
                value={newAccount.username}
                onChange={(e) => setNewAccount({...newAccount, username: e.target.value})}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: 'var(--glass-bg-end)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)'
                }}
                placeholder="e.g. backup_admin"
              />
            </div>
            <div>
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Severity</label>
              <select 
                value={newAccount.severity}
                onChange={(e) => setNewAccount({...newAccount, severity: e.target.value})}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: 'var(--glass-bg-end)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)'
                }}
              >
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs mb-1" style={{color: 'var(--text-muted)'}}>Description</label>
              <input 
                type="text"
                value={newAccount.description}
                onChange={(e) => setNewAccount({...newAccount, description: e.target.value})}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: 'var(--glass-bg-end)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)'
                }}
                placeholder="Description of this decoy account's purpose"
              />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <button 
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-medium text-white hover:bg-red-500 transition-all"
              >
                <Plus className="h-3.5 w-3.5" /> Add Decoy
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/5 p-4">
        <div className="flex items-start gap-3">
          <ShieldOff className="mt-0.5 h-5 w-5 text-red-500" />
          <div>
            <p className="text-sm font-semibold" style={{color: isDark ? '#fca5a5' : '#dc2626'}}>P1 — No Suppression</p>
            <p className="mt-1 text-xs" style={{color: 'var(--text-muted)'}}>
              Deception alerts fire every minute via Splunk lookup on deception_users.csv. Deploy with Setup-DeceptionUsers.ps1 on Windows hosts.
            </p>
          </div>
        </div>
      </div>

      <DataTable columns={columns} rows={accounts} keyField="username" />
    </div>
  )
}
