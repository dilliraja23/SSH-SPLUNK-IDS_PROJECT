import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import DataTable, { SeverityBadge } from '../components/DataTable'
import { dashboardStats, attackTimeline, triggeredAlerts } from '../data/mockData'
import { useTheme } from '../contexts/ThemeContext'

export default function Dashboard() {
  const { isDark } = useTheme()
  
  const chartColors = {
    grid: isDark ? '#1e293b' : '#e2e8f0',
    axis: isDark ? '#64748b' : '#64748b',
    tooltipBg: isDark ? '#1e293b' : '#ffffff',
    tooltipBorder: isDark ? '#334155' : '#e2e8f0',
  }

  const alertColumns = [
    { key: 'id', label: 'Alert ID' },
    { key: 'title', label: 'Title' },
    { key: 'severity', label: 'Severity', render: (r) => <SeverityBadge value={r.severity} /> },
    { key: 'host', label: 'Host' },
    { key: 'time', label: 'Time' },
    { key: 'status', label: 'Status', render: (r) => <SeverityBadge value={r.status} /> },
  ]

  return (
    <div>
      <PageHeader
        moduleNumber={1}
        title="Security Operations Dashboard"
        subtitle="Real-time overview of SSH intrusion detection, adaptive baselines, and deception credential activity across your Windows fleet."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {dashboardStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <ChartCard title="SSH Failures vs Adaptive Baseline" subtitle="Last 24 hours · 15-min buckets">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={attackTimeline}>
              <defs>
                <linearGradient id="failGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="time" stroke={chartColors.axis} fontSize={11} />
              <YAxis stroke={chartColors.axis} fontSize={11} />
              <Tooltip contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: 8, color: isDark ? '#f8fafc' : '#0f172a' }} />
              <Area type="monotone" dataKey="failures" stroke="#ef4444" fill="url(#failGrad)" name="Failures" />
              <Area type="monotone" dataKey="baseline" stroke="#06b6d4" fill="url(#baseGrad)" name="Baseline" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Alert Volume by Type" subtitle="Last 24 hours">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={[
              { type: 'Brute Force', count: 8 },
              { type: 'Baseline', count: 2 },
              { type: 'Deception', count: 2 },
              { type: 'Distributed', count: 1 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="type" stroke={chartColors.axis} fontSize={11} />
              <YAxis stroke={chartColors.axis} fontSize={11} />
              <Tooltip contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: 8, color: isDark ? '#f8fafc' : '#0f172a' }} />
              <Bar dataKey="count" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <PageHeader title="Recent Triggered Alerts" subtitle="" />
      <DataTable columns={alertColumns} rows={triggeredAlerts} />
    </div>
  )
}
