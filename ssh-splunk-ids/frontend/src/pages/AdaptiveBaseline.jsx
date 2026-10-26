import PageHeader from '../components/PageHeader'
import ChartCard from '../components/ChartCard'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { baselineAnomalies, attackTimeline } from '../data/mockData'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { useTheme } from '../contexts/ThemeContext'

export default function AdaptiveBaseline() {
  const { isDark } = useTheme()
  
  const chartColors = {
    grid: isDark ? '#1e293b' : '#e2e8f0',
    axis: isDark ? '#64748b' : '#64748b',
    tooltipBg: isDark ? '#1e293b' : '#ffffff',
    tooltipBorder: isDark ? '#334155' : '#e2e8f0',
  }

  const columns = [
    { key: 'host', label: 'Host' },
    { key: 'current', label: 'Current (15m)' },
    { key: 'baseline', label: 'Baseline μ' },
    { key: 'threshold', label: 'Threshold (μ+3σ)' },
    { key: 'deviation', label: 'Deviation' },
    { key: 'severity', label: 'Severity', render: (r) => <SeverityBadge value={r.severity} /> },
  ]

  return (
    <div>
      <PageHeader
        moduleNumber={4}
        title="Adaptive Baseline Intrusion Detection"
        subtitle="Compares 15-minute failure rates against a 14-day rolling mean + 3σ. Falls back to static threshold (15) until 96 samples."
      />

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        {[
          { label: 'Sigma Multiplier', value: '3σ' },
          { label: 'Baseline Window', value: '14 days' },
          { label: 'Anomalies (24h)', value: '2' },
          { label: 'Baseline Health', value: '94%' },
        ].map((item) => (
          <div key={item.label} className="glass-panel rounded-xl border border-cyan-500/20 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
            <p className="mt-1 text-xl font-bold text-cyan-400">{item.value}</p>
          </div>
        ))}
      </div>

      <ChartCard title="Failures vs Dynamic Threshold" subtitle="WIN-SRV-01 · 15-min buckets" className="mb-6">
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={attackTimeline}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
            <XAxis dataKey="time" stroke={chartColors.axis} fontSize={11} />
            <YAxis stroke={chartColors.axis} fontSize={11} />
            <Tooltip contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: 8, color: isDark ? '#f8fafc' : '#0f172a' }} />
            <ReferenceLine y={28} stroke="#06b6d4" strokeDasharray="5 5" label={{ value: 'μ+3σ', fill: '#06b6d4', fontSize: 11 }} />
            <Line type="monotone" dataKey="failures" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} name="Failures" />
            <Line type="monotone" dataKey="baseline" stroke="#06b6d4" strokeWidth={2} strokeDasharray="4 4" name="Baseline μ" />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <DataTable columns={columns} rows={baselineAnomalies} />
    </div>
  )
}
