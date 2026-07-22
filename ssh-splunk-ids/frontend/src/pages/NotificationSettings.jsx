import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { api } from '../services/api'

export default function NotificationSettings() {
  const [email, setEmail] = useState('soc@example.com')
  const [webhook, setWebhook] = useState('https://hooks.example.com/splunk/ssh-alerts')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const response = await api.getNotificationSettings()
        setEmail(response.email || '')
        setWebhook(response.webhook || '')
      } catch (e) {
        setStatus(e.message || 'Failed to load notification settings')
      } finally {
        setLoading(false)
      }
    }

    loadSettings()
  }, [])

  const saveSettings = async () => {
    setStatus('Saving...')
    try {
      await api.saveNotificationSettings({ email, webhook })
      setStatus('Notification settings saved successfully.')
    } catch (e) {
      setStatus(e.message || 'Failed to save notification settings')
    }
  }

  return (
    <div>
      <PageHeader
        moduleNumber={13}
        title="Notification Settings"
        subtitle="Configure Splunk alert actions — email, webhook, Slack, Teams, PagerDuty."
      />

      <div className="max-w-2xl space-y-6">
        <div className="glass-panel rounded-xl border border-slate-700/50 p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Email Alerts</h3>
          <label className="mb-1 block text-xs text-slate-500">SOC Distribution List</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/50"
          />
          <p className="mt-2 text-xs text-slate-500">Deception alerts also send to incident@example.com (P1)</p>
        </div>

        <div className="glass-panel rounded-xl border border-slate-700/50 p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Webhook Integration</h3>
          <label className="mb-1 block text-xs text-slate-500">Webhook URL</label>
          <input
            type="url"
            value={webhook}
            onChange={(e) => setWebhook(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 font-mono text-xs text-cyan-300 outline-none focus:border-cyan-500/50"
          />
        </div>

        <div className="glass-panel rounded-xl border border-slate-700/50 p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Alert Routing</h3>
          <div className="space-y-3">
            {[
              { type: 'Deception Credentials', route: 'Email + Webhook (P1)', delay: '1 min' },
              { type: 'Adaptive Baseline', route: 'Email + Webhook', delay: '15 min' },
              { type: 'Brute Force', route: 'Email', delay: '5 min' },
            ].map((r) => (
              <div key={r.type} className="flex items-center justify-between rounded-lg bg-slate-800/40 px-4 py-3">
                <span className="text-sm text-slate-300">{r.type}</span>
                <span className="text-xs text-slate-500">{r.route} · every {r.delay}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={saveSettings}
            className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-500"
          >
            {loading ? 'Loading...' : 'Save Notification Config'}
          </button>
          {status ? <span className="text-sm text-slate-400">{status}</span> : null}
        </div>
      </div>
    </div>
  )
}
