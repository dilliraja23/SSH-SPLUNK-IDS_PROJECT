import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { api } from '../services/api'

export default function SystemSettings() {
  const [settings, setSettings] = useState({
    splunkHost: 'https://localhost:8089',
    splunkToken: '',
    index: 'ssh_security',
    appName: 'ssh_adaptive_ids',
    sigmaMultiplier: 3,
    bruteforceThreshold: 10,
  })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const response = await api.getSystemSettings()
        setSettings((current) => ({ ...current, ...response }))
      } catch (e) {
        setStatus(e.message || 'Failed to load system settings')
      } finally {
        setLoading(false)
      }
    }

    loadSettings()
  }, [])

  const update = (key, value) => setSettings((s) => ({ ...s, [key]: value }))

  const saveSettings = async () => {
    setStatus('Saving...')
    try {
      await api.saveSystemSettings(settings)
      setStatus('System settings saved successfully.')
    } catch (e) {
      setStatus(e.message || 'Failed to save system settings')
    }
  }

  const testConnection = async () => {
    setStatus('Testing connection...')
    try {
      const response = await api.testSystemSettings({
        splunkHost: settings.splunkHost,
        splunkToken: settings.splunkToken,
      })
      setStatus(response.message || 'Connection test completed.')
    } catch (e) {
      setStatus(e.message || 'Connection test failed')
    }
  }

  return (
    <div>
      <PageHeader
        moduleNumber={16}
        title="System Settings"
        subtitle="Splunk REST API connection, index configuration, and global detection parameters."
      />

      <div className="max-w-2xl space-y-6">
        <div className="glass-panel rounded-xl border border-slate-700/50 p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Splunk Connection</h3>
          <div className="space-y-4">
            {[
              { key: 'splunkHost', label: 'Splunk Management URI', type: 'url' },
              { key: 'splunkToken', label: 'Bearer Token / API Key', type: 'password' },
              { key: 'index', label: 'Index Name', type: 'text' },
              { key: 'appName', label: 'Splunk App Name', type: 'text' },
            ].map(({ key, label, type }) => (
              <div key={key}>
                <label className="mb-1 block text-xs text-slate-500">{label}</label>
                <input
                  type={type}
                  value={settings[key]}
                  onChange={(e) => update(key, e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/50"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-xl border border-slate-700/50 p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Detection Parameters</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-slate-500">Sigma Multiplier (Adaptive Baseline)</label>
              <input
                type="number"
                value={settings.sigmaMultiplier}
                onChange={(e) => update('sigmaMultiplier', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/50"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-500">Brute Force Threshold</label>
              <input
                type="number"
                value={settings.bruteforceThreshold}
                onChange={(e) => update('bruteforceThreshold', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/50"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={testConnection}
            className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-500"
          >
            Test Connection
          </button>
          <button
            type="button"
            onClick={saveSettings}
            className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-slate-300 hover:border-cyan-500/40"
          >
            {loading ? 'Loading...' : 'Save Settings'}
          </button>
        </div>
        {status ? <p className="text-sm text-slate-400">{status}</p> : null}
      </div>
    </div>
  )
}
