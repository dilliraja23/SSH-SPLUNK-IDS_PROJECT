import { ArrowRight, ChartNoAxesCombined, CircleDashed, ShieldCheck, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { modules } from '../data/modules'

const overviewStats = [
  { label: 'Active modules', value: '16', detail: 'Full SSH defense stack', icon: ShieldCheck },
  { label: 'Detection coverage', value: '99.2%', detail: 'Across 11 hosts', icon: Zap },
  { label: 'Live signal flow', value: '4.8k', detail: 'Events/min processed', icon: ChartNoAxesCombined },
]

export default function HomePage() {
  return (
    <div>
      <PageHeader
        title="SSH Homepage"
        subtitle="Centralized operations overview for SSH intrusion monitoring, deception controls, adaptive anomaly detection, and Splunk-led response workflows."
        actions={
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:bg-cyan-400"
          >
            Open Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="mb-8 grid gap-4 md:grid-cols-3">
        {overviewStats.map(({ label, value, detail, icon: Icon }) => (
          <div key={label} className="glass-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
                {label}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <div className="text-3xl font-bold" style={{ color: 'var(--text-color)' }}>{value}</div>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>{detail}</p>
          </div>
        ))}
      </div>

      <div className="mb-8 rounded-2xl border p-5 glass-panel">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
              Security posture
            </p>
            <h2 className="mt-2 text-2xl font-bold" style={{ color: 'var(--text-color)' }}>
              16 operational modules
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-500">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            All systems healthy
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {modules.map((module) => {
          const Icon = module.icon
          const destination = module.id === 1 ? '/dashboard' : module.path

          return (
            <Link
              key={module.id}
              to={destination}
              className="group block rounded-2xl border p-4 glass-panel"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-md border bg-cyan-500/10 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-500">
                  Module {String(module.id).padStart(2, '0')}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-500">
                  <CircleDashed className="h-3 w-3" />
                  Active
                </span>
              </div>

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-500/10 text-cyan-500 ring-1 ring-cyan-500/20">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="text-lg font-semibold" style={{ color: 'var(--text-color)' }}>{module.name}</h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{module.description}</p>

              <div className="mt-5 flex items-center justify-between border-t pt-3" style={{ borderColor: 'var(--border-color)' }}>
                <span className="text-xs font-medium uppercase tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
                  Open module
                </span>
                <ArrowRight className="h-4 w-4 text-cyan-500 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
